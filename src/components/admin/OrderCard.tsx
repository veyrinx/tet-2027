import { MapPin } from "lucide-react";
import { deleteOrderAction } from "@/app/admin/actions";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { OrderStatusBadge } from "@/components/admin/OrderStatusBadge";
import { OrderStatusControl } from "@/components/admin/OrderStatusControl";
import { formatDateTime, formatVnd } from "@/lib/format";
import { PAYMENT_METHOD_LABELS, type StoredOrder } from "@/lib/store/types";

export function OrderCard({ order }: { order: StoredOrder }) {
  return (
    <article className="rounded-2xl border border-burgundy/10 bg-ivory p-5 shadow-[0_10px_30px_rgba(74,13,20,0.04)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h2 className="text-sm font-semibold tracking-wider text-burgundy">
              {order.id}
            </h2>
            <OrderStatusBadge status={order.status} />
          </div>
          <p className="mt-1.5 text-xs text-ink/50">
            Đặt lúc {formatDateTime(order.createdAt)}
          </p>
        </div>

        <ConfirmSubmit
          action={deleteOrderAction}
          fields={{ id: order.id }}
          confirmMessage={`Xoá đơn hàng ${order.id}? Hành động này không thể hoàn tác.`}
          pendingLabel="Đang xoá..."
          aria-label={`Xoá đơn hàng ${order.id}`}
          title="Xoá đơn hàng"
          className="inline-flex h-9 items-center gap-1.5 rounded-full border border-wine/20 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-wine transition-colors hover:bg-wine hover:text-ivory"
        >
          Xoá
        </ConfirmSubmit>
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl bg-cream/45 p-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40">
            Khách hàng
          </p>
          <p className="mt-2 text-sm font-semibold text-ink">
            {order.customer.fullName}
          </p>
          <p className="mt-0.5 text-sm text-ink/70">
            <a
              href={`tel:${order.customer.phone}`}
              className="transition-colors hover:text-burgundy"
            >
              {order.customer.phone}
            </a>
          </p>
          <p className="mt-2 flex items-start gap-2 text-[13px] leading-relaxed text-ink/65">
            <MapPin
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-deep"
              aria-hidden="true"
            />
            <span>{order.address}</span>
          </p>
          {order.note ? (
            <p className="mt-2.5 rounded-lg border border-gold/30 bg-gold/10 px-3 py-2 text-xs leading-relaxed text-ink/70">
              <span className="font-semibold text-burgundy">Ghi chú: </span>
              {order.note}
            </p>
          ) : null}
        </div>

        <div className="rounded-xl border border-beige bg-white/50 p-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/40">
            Sản phẩm
          </p>
          <p className="mt-2 text-sm font-semibold text-ink">
            {order.product.name}
          </p>
          <p className="mt-1 text-[13px] text-ink/60">
            {order.quantity} × {formatVnd(order.product.unitPrice)}
          </p>
          <dl className="mt-3 space-y-1.5 border-t border-beige pt-3 text-xs text-ink/60">
            <div className="flex justify-between gap-3">
              <dt>Tạm tính</dt>
              <dd>{formatVnd(order.subtotal)}</dd>
            </div>
            {order.discount > 0 ? (
              <div className="flex justify-between gap-3 text-[#4d6a3a]">
                <dt>Giảm giá{order.couponCode ? ` (${order.couponCode})` : ""}</dt>
                <dd>-{formatVnd(order.discount)}</dd>
              </div>
            ) : null}
            {order.shippingFee > 0 ? (
              <div className="flex justify-between gap-3">
                <dt>Phí giao hàng</dt>
                <dd>{formatVnd(order.shippingFee)}</dd>
              </div>
            ) : null}
            <div className="flex items-baseline justify-between gap-3 border-t border-beige pt-2">
              <dt className="text-xs text-ink/55">Tổng tiền</dt>
              <dd className="font-display text-xl text-burgundy">
                {formatVnd(order.total)}
              </dd>
            </div>
          </dl>
          <p className="mt-2 text-[11px] text-ink/45">
            {PAYMENT_METHOD_LABELS[order.paymentMethod]}
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 border-t border-beige pt-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-xs text-ink/50">
          Cập nhật trạng thái xử lý đơn hàng
        </span>
        <OrderStatusControl orderId={order.id} status={order.status} />
      </div>
    </article>
  );
}
