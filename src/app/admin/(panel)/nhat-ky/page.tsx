import { ScrollText } from "lucide-react";
import { formatDateTime } from "@/lib/format";
import { listAuditLogs } from "@/lib/store/audit";

export const instant = false;

export default async function AdminAuditPage() {
  const logs = await listAuditLogs(200);

  return (
    <div>
      <header>
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-deep">Hệ thống</p>
        <h1 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.6rem)] leading-tight text-burgundy">Nhật ký thao tác</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink/60">
          {logs.length} bản ghi gần nhất.
        </p>
      </header>

      {logs.length === 0 ? (
        <div className="mt-7 rounded-2xl border border-dashed border-burgundy/20 bg-ivory/60 px-6 py-14 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold-deep">
            <ScrollText className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-2xl text-burgundy">Chưa có nhật ký</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-ink/55">
            Các thao tác quản trị sẽ được ghi lại tại đây.
          </p>
        </div>
      ) : (
        <div className="mt-7 overflow-x-auto rounded-2xl border border-burgundy/10 bg-ivory shadow-[0_10px_30px_rgba(74,13,20,0.04)]">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-beige bg-cream/50 text-[10px] uppercase tracking-[0.14em] text-ink/45">
              <tr>
                <th className="px-4 py-3 font-semibold">Thời gian</th>
                <th className="px-4 py-3 font-semibold">Người thực hiện</th>
                <th className="px-4 py-3 font-semibold">Hành động</th>
                <th className="px-4 py-3 font-semibold">Đối tượng</th>
                <th className="px-4 py-3 font-semibold">Chi tiết</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-beige/70">
              {logs.map((log) => (
                <tr key={log.id}>
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-ink/55">{formatDateTime(log.createdAt)}</td>
                  <td className="px-4 py-3 text-xs font-medium text-ink/80">{log.actor}</td>
                  <td className="px-4 py-3 font-mono text-xs text-burgundy">{log.action}</td>
                  <td className="px-4 py-3 text-xs text-ink/70">{log.target || "—"}</td>
                  <td className="px-4 py-3 text-xs text-ink/55">{log.detail || "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
