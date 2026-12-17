import {
  CheckCircle2,
  Download,
  ReceiptText,
  TriangleAlert,
} from "lucide-react";
import { OrderCard } from "@/components/admin/OrderCard";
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
      <header>
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
          Bán hàng
        </p>
        <h1 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.6rem)] leading-tight text-burgundy">
          Đơn hàng
        </h1>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <p className="text-sm leading-relaxed text-ink/60">
            {orders.length} đơn hàng · cập nhật trạng thái xử lý và xoá đơn khi
            cần.
          </p>
          <a
            href="/api/admin/orders/export"
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full border border-burgundy/15 bg-ivory px-4 text-[10px] font-semibold uppercase tracking-[0.14em] text-burgundy transition-colors hover:bg-burgundy hover:text-ivory"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Xuất CSV
          </a>
        </div>
      </header>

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
              className="inline-flex items-center gap-2 rounded-full border border-burgundy/10 bg-ivory px-3 py-1.5 text-[11px] font-medium text-ink/65"
            >
              {ORDER_STATUS_LABELS[status]}
              <span className="rounded-full bg-cream px-1.5 py-0.5 text-[10px] font-semibold text-burgundy">
                {counts[status] ?? 0}
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      {orders.length === 0 ? (
        <div className="mt-7 rounded-2xl border border-dashed border-burgundy/20 bg-ivory/60 px-6 py-14 text-center">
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
