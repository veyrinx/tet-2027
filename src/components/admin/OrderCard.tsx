import {
  Clock3,
  MapPin,
  Package,
  Phone,
  ReceiptText,
  RefreshCw,
  StickyNote,
  Trash2,
  UserRound,
  Wallet,
} from "lucide-react";
import { deleteOrderAction } from "@/app/admin/actions";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { OrderStatusBadge } from "@/components/admin/OrderStatusBadge";
import { OrderStatusControl } from "@/components/admin/OrderStatusControl";
import { formatDateTime, formatVnd } from "@/lib/format";
import { PAYMENT_METHOD_LABELS, type StoredOrder } from "@/lib/store/types";

export function OrderCard({ order }: { order: StoredOrder }) {
  return (
    <article className="admin-card overflow-hidden transition-shadow duration-300 hover:shadow-[0_26px_50px_-28px_rgba(74,13,20,0.42)]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-burgundy/10 bg-cream/35 px-5 py-3.5">
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-gold/35 bg-gold/10 text-gold-deep">
            <ReceiptText className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="text-[13px] font-semibold tracking-[0.08em] text-burgundy">
              {order.id}
            </h2>
            <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-ink/45">
              <Clock3 className="h-3 w-3" aria-hidden="true" />
              {formatDateTime(order.createdAt)}
            </p>
          </div>
          <OrderStatusBadge status={order.status} />
        </div>

        <ConfirmSubmit
          action={deleteOrderAction}
          fields={{ id: order.id }}
          confirmMessage={`Xoá đơn hàng ${order.id}? Hành động này không thể hoàn tác.`}
          pendingLabel="Đang xoá..."
          aria-label={`Xoá đơn hàng ${order.id}`}
          title="Xoá đơn hàng"
          className="admin-btn admin-btn-danger h-8 px-3 text-[9.5px] tracking-[0.12em]"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          Xoá
        </ConfirmSubmit>
      </div>

      <div className="grid gap-4 p-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <div className="admin-inset p-4">
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">
            <UserRound className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
            Khách hàng
          </p>
          <p className="mt-2.5 text-[15px] font-semibold text-ink">
            {order.customer.fullName}
          </p>
          <p className="mt-1 text-sm text-ink/70">
            <a
              href={`tel:${order.customer.phone}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-burgundy"
            >
              <Phone className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
              {order.customer.phone}
            </a>
          </p>
          <p className="mt-2.5 flex items-start gap-2 text-[13px] leading-relaxed text-ink/65">
            <MapPin
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-deep"
              aria-hidden="true"
            />
            <span>{order.address}</span>
          </p>
          {order.note ? (
            <p className="mt-3 rounded-xl border border-gold/25 bg-gradient-to-br from-gold/12 to-gold/5 px-3 py-2.5 text-xs leading-relaxed text-ink/70">
              <span className="inline-flex items-center gap-1.5 font-semibold text-burgundy">
                <StickyNote className="h-3 w-3" aria-hidden="true" />
                Ghi chú:
              </span>{" "}
              {order.note}
            </p>
          ) : null}
        </div>

        <div className="admin-inset p-4">
          <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">
            <Package className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
            Sản phẩm
          </p>
          <p className="mt-2.5 text-[15px] font-semibold text-ink">
            {order.product.name}
          </p>
          <p className="mt-0.5 text-[13px] text-ink/60">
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
            <div className="flex items-baseline justify-between gap-3 border-t border-beige pt-2.5">
              <dt className="text-xs text-ink/55">Tổng tiền</dt>
              <dd className="font-display text-2xl leading-none text-burgundy">
                {formatVnd(order.total)}
              </dd>
            </div>
          </dl>
          <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-beige bg-white/60 px-2.5 py-1 text-[10px] font-medium text-ink/55">
            <Wallet className="h-3 w-3 text-gold-deep" aria-hidden="true" />
            {PAYMENT_METHOD_LABELS[order.paymentMethod]}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-burgundy/10 bg-cream/25 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <span className="flex items-center gap-2 text-xs text-ink/50">
          <RefreshCw className="h-3.5 w-3.5 text-gold-deep" aria-hidden="true" />
          Cập nhật trạng thái xử lý đơn hàng
        </span>
        <OrderStatusControl orderId={order.id} status={order.status} />
      </div>
    </article>
  );
}
