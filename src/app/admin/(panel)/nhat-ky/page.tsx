import { ScrollText } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { formatDateTime } from "@/lib/format";
import { listAuditLogs } from "@/lib/store/audit";

export const instant = false;

export default async function AdminAuditPage() {
  const logs = await listAuditLogs(200);

  return (
    <div>
      <AdminPageHeader
        eyebrow="Hệ thống"
        title="Nhật ký thao tác"
        description={`${logs.length} bản ghi gần nhất.`}
      />

      {logs.length === 0 ? (
        <div className="admin-card mt-7 border-dashed px-6 py-14 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold-deep">
            <ScrollText className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-2xl text-burgundy">Chưa có nhật ký</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-ink/55">
            Các thao tác quản trị sẽ được ghi lại tại đây.
          </p>
        </div>
      ) : (
        <div className="admin-card mt-7 overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-beige bg-cream/55 text-[10px] uppercase tracking-[0.16em] text-ink/45">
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
                <tr key={log.id} className="transition-colors hover:bg-cream/25">
                  <td className="whitespace-nowrap px-4 py-3 text-xs text-ink/55">{formatDateTime(log.createdAt)}</td>
                  <td className="px-4 py-3 text-xs font-medium text-ink/80">{log.actor}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex rounded-full border border-burgundy/10 bg-cream/60 px-2.5 py-1 font-mono text-[11px] text-burgundy">
                      {log.action}
                    </span>
                  </td>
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
