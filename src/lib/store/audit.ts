import { randomUUID } from "node:crypto";
import { ensureNeonReady, isNeonConfigured, toIsoString } from "@/lib/store/neon";
import { mutateMockData, readMockData } from "@/lib/store/mock-db";
import type { AuditLogEntry } from "@/lib/store/types";

type AuditRow = {
  id: string;
  created_at: unknown;
  actor: string;
  action: string;
  target: string;
  detail: string;
};

function mapAuditRow(row: AuditRow): AuditLogEntry {
  return {
    id: row.id,
    createdAt: toIsoString(row.created_at),
    actor: row.actor,
    action: row.action,
    target: row.target,
    detail: row.detail,
  };
}

export async function addAuditLog(entry: {
  actor: string;
  action: string;
  target?: string;
  detail?: string;
}): Promise<void> {
  const record: AuditLogEntry = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    actor: entry.actor.slice(0, 80),
    action: entry.action.slice(0, 120),
    target: (entry.target ?? "").slice(0, 200),
    detail: (entry.detail ?? "").slice(0, 500),
  };

  try {
    if (isNeonConfigured()) {
      const sql = await ensureNeonReady();
      await sql`
        INSERT INTO audit_logs (id, actor, action, target, detail)
        VALUES (${record.id}, ${record.actor}, ${record.action}, ${record.target}, ${record.detail})
      `;
      return;
    }
    await mutateMockData((db) => {
      db.auditLogs.push(record);
      if (db.auditLogs.length > 500) {
        db.auditLogs = db.auditLogs.slice(-500);
      }
    });
  } catch (error) {
    console.error("[audit] failed to write log", error);
  }
}

export async function listAuditLogs(limit = 100): Promise<AuditLogEntry[]> {
  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = (await sql`
      SELECT id, created_at, actor, action, target, detail
      FROM audit_logs
      ORDER BY created_at DESC
      LIMIT ${limit}
    `) as unknown as AuditRow[];
    return rows.map(mapAuditRow);
  }

  const db = await readMockData();
  return [...db.auditLogs]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .slice(0, limit);
}
