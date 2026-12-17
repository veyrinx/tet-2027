import { ensureNeonReady, isNeonConfigured, toIsoString } from "@/lib/store/neon";
import { mutateMockData, readMockData } from "@/lib/store/mock-db";
import { hashPassword, verifyPassword } from "@/lib/password";
import type { AdminAccount, AdminRole } from "@/lib/store/types";

type AdminRow = {
  username: string;
  name: string;
  password_hash: string;
  role: string;
  created_at: unknown;
};

export class DuplicateAdminError extends Error {
  constructor(username: string) {
    super(`Tài khoản "${username}" đã tồn tại.`);
    this.name = "DuplicateAdminError";
  }
}

function mapAdminRow(row: AdminRow): AdminAccount {
  return {
    username: row.username,
    name: row.name,
    role: row.role as AdminRole,
    createdAt: toIsoString(row.created_at),
  };
}

export type AdminInput = {
  username: string;
  name: string;
  password: string;
  role: AdminRole;
};

export async function listAdmins(): Promise<AdminAccount[]> {
  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = (await sql`
      SELECT username, name, password_hash, role, created_at
      FROM admins
      ORDER BY created_at ASC
    `) as unknown as AdminRow[];
    return rows.map(mapAdminRow);
  }

  const db = await readMockData();
  return db.admins.map((admin) => ({
    username: admin.username,
    name: admin.name,
    role: admin.role,
    createdAt: admin.createdAt,
  }));
}

export async function verifyAdminAccount(
  username: string,
  password: string,
): Promise<AdminAccount | null> {
  const normalized = username.trim().toLowerCase();
  if (!normalized) {
    return null;
  }

  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = (await sql`
      SELECT username, name, password_hash, role, created_at
      FROM admins
      WHERE username = ${normalized}
      LIMIT 1
    `) as unknown as AdminRow[];
    const row = rows[0];
    if (!row || !verifyPassword(password, row.password_hash)) {
      return null;
    }
    return mapAdminRow(row);
  }

  const db = await readMockData();
  const admin = db.admins.find((item) => item.username === normalized);
  if (!admin) {
    return null;
  }
  const stored = (admin as AdminAccount & { passwordHash?: string }).passwordHash;
  if (!stored || !verifyPassword(password, stored)) {
    return null;
  }
  return {
    username: admin.username,
    name: admin.name,
    role: admin.role,
    createdAt: admin.createdAt,
  };
}

export async function createAdmin(input: AdminInput): Promise<AdminAccount> {
  const username = input.username.trim().toLowerCase();
  const account: AdminAccount = {
    username,
    name: input.name.trim(),
    role: input.role,
    createdAt: new Date().toISOString(),
  };
  const passwordHash = hashPassword(input.password);

  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const existing = (await sql`
      SELECT username FROM admins WHERE username = ${username} LIMIT 1
    `) as unknown as Array<{ username: string }>;
    if (existing[0]) {
      throw new DuplicateAdminError(username);
    }
    await sql`
      INSERT INTO admins (username, name, password_hash, role)
      VALUES (${username}, ${account.name}, ${passwordHash}, ${account.role})
    `;
    return account;
  }

  return mutateMockData((db) => {
    if (db.admins.some((item) => item.username === username)) {
      throw new DuplicateAdminError(username);
    }
    db.admins.push({ ...account, passwordHash } as AdminAccount);
    return account;
  });
}

export async function deleteAdmin(username: string): Promise<boolean> {
  const normalized = username.trim().toLowerCase();
  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = (await sql`
      DELETE FROM admins WHERE username = ${normalized} RETURNING username
    `) as unknown as Array<{ username: string }>;
    return rows.length > 0;
  }

  return mutateMockData((db) => {
    const before = db.admins.length;
    db.admins = db.admins.filter((item) => item.username !== normalized);
    return db.admins.length !== before;
  });
}
