"use client";

import { useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { LoaderCircle, PackageSearch, Search } from "lucide-react";
import { formatDateTime, formatVnd } from "@/lib/format";
import { PAYMENT_METHOD_LABELS, type OrderStatus, type PaymentMethod } from "@/lib/store/types";

type TrackedOrder = {
  id: string;
  createdAt: string;
  status: OrderStatus;
  statusLabel: string;
  customerName: string;
  productName: string;
  quantity: number;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  address: string;
  note: string;
};

const STATUS_STYLES: Record<OrderStatus, string> = {
  new: "bg-gold/20 text-burgundy",
  confirmed: "bg-[#e3ecdc] text-[#3f5a30]",
  shipping: "bg-[#dde8f0] text-[#2f536b]",
  completed: "bg-[#dcefe2] text-[#215c37]",
  cancelled: "bg-wine/10 text-wine",
};

const inputClass =
  "h-[46px] w-full rounded-xl border border-beige bg-white/80 px-3.5 text-[15px] text-ink outline-none transition-colors placeholder:text-ink/35 focus:border-gold focus:ring-2 focus:ring-gold/25";

export function OrderLookupForm() {
  const searchParams = useSearchParams();
  const [orderId, setOrderId] = useState(
    () => searchParams.get("id")?.trim() ?? "",
  );
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [order, setOrder] = useState<TrackedOrder | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setOrder(null);

    if (!orderId.trim() || !phone.trim()) {
      setError("Vui lòng nhập mã đơn hàng và số điện thoại.");
      return;
    }

    setLoading(true);
    try {
      const params = new URLSearchParams({
        id: orderId.trim(),
        phone: phone.trim(),
      });
      const response = await fetch(`/api/orders/lookup?${params.toString()}`, {
        cache: "no-store",
      });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; order?: TrackedOrder; error?: string }
        | null;
      if (!response.ok || !data?.ok || !data.order) {
        setError(data?.error ?? "Không thể tra cứu đơn hàng lúc này.");
        return;
      }
      setOrder(data.order);
    } catch {
      setError("Không thể kết nối đến máy chủ. Vui lòng thử lại.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl border border-burgundy/10 bg-white/65 p-6 shadow-[0_18px_50px_rgba(74,13,20,0.06)] sm:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="lookup-id"
              className="mb-1.5 block text-[12.5px] font-medium text-ink/80"
            >
              Mã đơn hàng
            </label>
            <input
              id="lookup-id"
              name="id"
              value={orderId}
              onChange={(event) => setOrderId(event.target.value)}
              placeholder="VD: TET-123456"
              autoCapitalize="characters"
              maxLength={40}
              className={inputClass}
            />
          </div>
          <div>
            <label
              htmlFor="lookup-phone"
              className="mb-1.5 block text-[12.5px] font-medium text-ink/80"
            >
              Số điện thoại đặt hàng
            </label>
            <input
              id="lookup-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="0912 345 678"
              maxLength={20}
              className={inputClass}
            />
          </div>
        </div>

        {error ? (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-wine/25 bg-wine/8 px-4 py-3 text-sm leading-relaxed text-wine"
          >
            {error}
          </div>
        ) : null}

        <button
          type="submit"
          disabled={loading}
          className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-full bg-burgundy px-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-wine disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {loading ? (
            <>
              <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
              Đang tra cứu...
            </>
          ) : (
            <>
              <Search className="h-4 w-4" aria-hidden="true" />
              Tra cứu đơn hàng
            </>
          )}
        </button>
      </form>

      {order ? (
        <article className="rounded-3xl border border-gold/35 bg-white/75 p-6 shadow-[0_18px_50px_rgba(74,13,20,0.06)] sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-deep">
                <PackageSearch className="h-4 w-4" aria-hidden="true" />
                Đơn hàng của bạn
              </p>
              <h2 className="mt-2 font-display text-3xl text-burgundy">
                {order.id}
              </h2>
              <p className="mt-1 text-xs text-ink/50">
                Đặt lúc {formatDateTime(order.createdAt)}
              </p>
            </div>
            <span
              className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${STATUS_STYLES[order.status]}`}
            >
              {order.statusLabel}
            </span>
          </div>

          <dl className="mt-6 space-y-2 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-ink/55">Người nhận</dt>
              <dd className="text-right text-ink">{order.customerName}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink/55">Sản phẩm</dt>
              <dd className="text-right text-ink">
                {order.quantity} × {order.productName}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink/55">Địa chỉ</dt>
              <dd className="max-w-[65%] text-right text-ink">{order.address}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-ink/55">Thanh toán</dt>
              <dd className="text-right text-ink">
                {PAYMENT_METHOD_LABELS[order.paymentMethod]}
              </dd>
            </div>
          </dl>

          <div className="mt-5 space-y-2 border-t border-beige pt-4 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-ink/55">Tạm tính</span>
              <span className="text-ink">{formatVnd(order.subtotal)}</span>
            </div>
            {order.discount > 0 ? (
              <div className="flex justify-between gap-4 text-[#4d6a3a]">
                <span>Giảm giá</span>
                <span>-{formatVnd(order.discount)}</span>
              </div>
            ) : null}
            <div className="flex justify-between gap-4">
              <span className="text-ink/55">Phí giao hàng</span>
              <span className="text-ink">
                {order.shippingFee === 0 ? "Miễn phí" : formatVnd(order.shippingFee)}
              </span>
            </div>
            <div className="flex justify-between gap-4 border-t border-beige pt-3">
              <span className="font-medium text-burgundy">Tổng thanh toán</span>
              <span className="font-display text-xl text-burgundy">
                {formatVnd(order.total)}
              </span>
            </div>
          </div>

          {order.note ? (
            <p className="mt-4 rounded-xl bg-cream/70 px-4 py-3 text-xs leading-relaxed text-ink/60">
              Ghi chú: {order.note}
            </p>
          ) : null}
        </article>
      ) : null}
    </div>
  );
}
