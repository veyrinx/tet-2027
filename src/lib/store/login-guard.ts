import { ensureNeonReady, isNeonConfigured } from "@/lib/store/neon";
import { mutateMockData, readMockData } from "@/lib/store/mock-db";
import type { LoginAttempt } from "@/lib/store/types";

export const LOGIN_WINDOW_MINUTES = 15;
export const LOGIN_MAX_ATTEMPTS_PER_IP = 10;
export const LOGIN_MAX_ATTEMPTS_PER_USER = 5;
const WINDOW_MS = LOGIN_WINDOW_MINUTES * 60 * 1000;

export type LoginLockStatus = {
  locked: boolean;
  scope?: "ip" | "account";
  retryAfterSeconds: number;
};

export function computeLockStatus({
  ipAttempts,
  userAttempts,
}: {
  ipAttempts: number[];
  userAttempts: number[];
}): LoginLockStatus {
  const now = Date.now();
  const windowStart = now - WINDOW_MS;
  const recentIp = ipAttempts.filter((time) => time > windowStart).sort((a, b) => a - b);
  const recentUser = userAttempts
    .filter((time) => time > windowStart)
    .sort((a, b) => a - b);

  const retrySeconds = (oldest: number) =>
    Math.max(1, Math.ceil((oldest + WINDOW_MS - now) / 1000));

  if (recentUser.length >= LOGIN_MAX_ATTEMPTS_PER_USER) {
    return {
      locked: true,
      scope: "account",
      retryAfterSeconds: retrySeconds(recentUser[0]),
    };
  }
  if (recentIp.length >= LOGIN_MAX_ATTEMPTS_PER_IP) {
    return {
      locked: true,
      scope: "ip",
      retryAfterSeconds: retrySeconds(recentIp[0]),
    };
  }
  return { locked: false, retryAfterSeconds: 0 };
}

export async function getLoginLockStatus(
  ip: string,
  username: string,
): Promise<LoginLockStatus> {
  try {
    if (isNeonConfigured()) {
      const sql = await ensureNeonReady();
      const rows = (await sql`
        SELECT
          COALESCE(
            array_agg(EXTRACT(EPOCH FROM created_at) * 1000 ORDER BY created_at)
              FILTER (WHERE ip = ${ip}),
            ARRAY[]::numeric[]
          ) AS ip_times,
          COALESCE(
            array_agg(EXTRACT(EPOCH FROM created_at) * 1000 ORDER BY created_at)
              FILTER (WHERE username = ${username}),
            ARRAY[]::numeric[]
          ) AS user_times
        FROM admin_login_attempts
        WHERE created_at > now() - (${LOGIN_WINDOW_MINUTES} * interval '1 minute')
          AND (ip = ${ip} OR username = ${username})
      `) as unknown as Array<{ ip_times: unknown[]; user_times: unknown[] }>;
      const row = rows[0];
      return computeLockStatus({
        ipAttempts: (row?.ip_times ?? []).map(Number),
        userAttempts: (row?.user_times ?? []).map(Number),
      });
    }

    const db = await readMockData();
    const attempts: LoginAttempt[] = db.loginAttempts ?? [];
    return computeLockStatus({
      ipAttempts: attempts
        .filter((item) => item.ip === ip)
        .map((item) => new Date(item.createdAt).getTime())
        .filter(Number.isFinite),
      userAttempts: attempts
        .filter((item) => item.username === username)
        .map((item) => new Date(item.createdAt).getTime())
        .filter(Number.isFinite),
    });
  } catch (error) {
    console.error("[login-guard] failed to check lock status", error);
    return { locked: false, retryAfterSeconds: 0 };
  }
}

export async function recordLoginFailure(
  ip: string,
  username: string,
): Promise<void> {
  const normalizedIp = ip.slice(0, 64);
  const normalizedUsername = username.slice(0, 80);
  try {
    if (isNeonConfigured()) {
      const sql = await ensureNeonReady();
      await sql`
        INSERT INTO admin_login_attempts (ip, username)
        VALUES (${normalizedIp}, ${normalizedUsername})
      `;
      await sql`
        DELETE FROM admin_login_attempts
        WHERE created_at < now() - interval '1 day'
      `;
      return;
    }

    await mutateMockData((db) => {
      const since = Date.now() - 24 * 60 * 60 * 1000;
      db.loginAttempts = (db.loginAttempts ?? []).filter(
        (item) => new Date(item.createdAt).getTime() > since,
      );
      db.loginAttempts.push({
        ip: normalizedIp,
        username: normalizedUsername,
        createdAt: new Date().toISOString(),
      });
    });
  } catch (error) {
    console.error("[login-guard] failed to record login failure", error);
  }
}

export async function clearLoginFailures(
  ip: string,
  username: string,
): Promise<void> {
  try {
    if (isNeonConfigured()) {
      const sql = await ensureNeonReady();
      await sql`
        DELETE FROM admin_login_attempts
        WHERE ip = ${ip} OR username = ${username}
      `;
      return;
    }
    await mutateMockData((db) => {
      db.loginAttempts = (db.loginAttempts ?? []).filter(
        (item) => item.ip !== ip && item.username !== username,
      );
    });
  } catch (error) {
    console.error("[login-guard] failed to clear login failures", error);
  }
}
