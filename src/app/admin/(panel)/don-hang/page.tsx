import {
  CheckCircle2,
  Download,
  ReceiptText,
  TriangleAlert,
} from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { OrderCard } from "@/components/admin/OrderCard";
import { ORDER_STATUS_DOTS } from "@/components/admin/status-styles";
import { ORDER_STATUS_LABELS, ORDER_STATUSES } from "@/lib/store/types";
import { listOrders } from "@/lib/store/orders";

export const instant = false;

type OrdersPageProps = {
  searchParams: Promise<{ deleted?: string; error?: string }>;
};

export default async function AdminOrdersPage({ searchParams }: OrdersPageProps) {
  const [orders, query] = await Promise.all([listOrders(), searchParams]);

  const counts = ORDER_STATUSES.reduce<Record<string, number>>(
    (accumulator, status) => {
      accumulator[status] = 0;
      return accumulator;
    },
    {},
  );
  for (const order of orders) {
    counts[order.status] = (counts[order.status] ?? 0) + 1;
  }

  return (
    <div>
      <AdminPageHeader
        eyebrow="Bán hàng"
        title="Đơn hàng"
        description={`${orders.length} đơn hàng · cập nhật trạng thái xử lý và xoá đơn khi cần.`}
        actions={
          <a
            href="/api/admin/orders/export"
            className="admin-btn admin-btn-ghost"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Xuất CSV
          </a>
        }
      />

      {query.deleted ? (
        <div
          role="status"
          className="mt-6 flex items-center gap-2.5 rounded-xl border border-[#6d8b57]/35 bg-[#6d8b57]/10 px-4 py-3 text-sm text-[#4d6a3a]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          Đã xoá đơn hàng.
        </div>
      ) : null}

      {query.error ? (
        <div
          role="alert"
          className="mt-6 flex items-center gap-2.5 rounded-xl border border-wine/25 bg-wine/8 px-4 py-3 text-sm text-wine"
        >
          <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          Không tìm thấy đơn hàng hoặc không thể xoá. Vui lòng thử lại.
        </div>
      ) : null}

      {orders.length > 0 ? (
        <ul className="mt-6 flex flex-wrap gap-2">
          {ORDER_STATUSES.map((status) => (
            <li
              key={status}
              className="inline-flex items-center gap-2 rounded-full border border-burgundy/10 bg-ivory/85 px-3 py-1.5 text-[11px] font-medium text-ink/65 shadow-[0_6px_16px_-12px_rgba(74,13,20,0.4)]"
            >
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${ORDER_STATUS_DOTS[status]}`}
              />
              {ORDER_STATUS_LABELS[status]}
              <span className="rounded-full bg-cream px-1.5 py-0.5 text-[10px] font-semibold text-burgundy">
                {counts[status] ?? 0}
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      {orders.length === 0 ? (
        <div className="admin-card mt-7 border-dashed px-6 py-14 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold-deep">
            <ReceiptText className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-2xl text-burgundy">
            Chưa có đơn hàng nào
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink/55">
            Khi khách gửi đơn từ trang chủ, đơn hàng sẽ xuất hiện tại đây để
            bạn xác nhận và theo dõi giao hàng.
          </p>
        </div>
      ) : (
        <div className="mt-5 space-y-4">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      )}
    </div>
  );
}
