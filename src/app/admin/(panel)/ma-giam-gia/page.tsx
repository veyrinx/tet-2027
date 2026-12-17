import { redirect } from "next/navigation";
import { TicketPercent } from "lucide-react";
import {
  deleteCouponAction,
  toggleCouponAction,
} from "@/app/admin/actions";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { CouponForm } from "@/components/admin/CouponForm";
import { getAdminSession } from "@/lib/admin-auth";
import { adminHref } from "@/lib/admin-path";
import { formatVnd } from "@/lib/format";
import { listCoupons } from "@/lib/store/coupons";

export const instant = false;

type Props = {
  searchParams: Promise<{ created?: string; deleted?: string; error?: string }>;
};

export default async function AdminCouponsPage({ searchParams }: Props) {
  const session = await getAdminSession();
  if (!session || session.role !== "owner") {
    redirect(adminHref());
  }
  const [coupons, query] = await Promise.all([listCoupons(), searchParams]);

  return (
    <div>
      <header>
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-deep">Bán hàng</p>
        <h1 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.6rem)] leading-tight text-burgundy">Mã giảm giá</h1>
        <p className="mt-2 text-sm leading-relaxed text-ink/60">
          {coupons.length} mã · mã giảm giá được kiểm tra phía server khi đặt hàng.
        </p>
      </header>

      {query.created ? (
        <div role="status" className="mt-6 rounded-xl border border-[#6d8b57]/35 bg-[#6d8b57]/10 px-4 py-3 text-sm text-[#4d6a3a]">
          Đã tạo mã giảm giá.
        </div>
      ) : null}
      {query.deleted ? (
        <div role="status" className="mt-6 rounded-xl border border-[#6d8b57]/35 bg-[#6d8b57]/10 px-4 py-3 text-sm text-[#4d6a3a]">
          Đã xoá mã giảm giá.
        </div>
      ) : null}
      {query.error ? (
        <div role="alert" className="mt-6 rounded-xl border border-wine/25 bg-wine/8 px-4 py-3 text-sm text-wine">
          Thao tác không thành công hoặc bạn không có quyền.
        </div>
      ) : null}

      <div className="mt-7">
        <CouponForm />
      </div>

      {coupons.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-burgundy/20 bg-ivory/60 px-6 py-14 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold-deep">
            <TicketPercent className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-2xl text-burgundy">Chưa có mã giảm giá</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-ink/55">
            Thêm mã giảm giá đầu tiên bằng biểu mẫu phía trên.
          </p>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {coupons.map((coupon) => (
            <article key={coupon.code} className="rounded-2xl border border-burgundy/10 bg-ivory p-5 shadow-[0_10px_30px_rgba(74,13,20,0.04)]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h2 className="text-sm font-semibold tracking-wider text-burgundy">{coupon.code}</h2>
                    <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${coupon.active ? "bg-[#6d8b57]/15 text-[#4d6a3a]" : "bg-ink/10 text-ink/50"}`}>
                      {coupon.active ? "Đang bật" : "Đã tắt"}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm text-ink/70">{coupon.description || "Không có mô tả"}</p>
                  <p className="mt-1 text-xs text-ink/50">
                    {coupon.discountType === "percent"
                      ? `Giảm ${coupon.discountValue}%`
                      : `Giảm ${formatVnd(coupon.discountValue)}`}
                    {coupon.minSubtotal > 0 ? ` · đơn từ ${formatVnd(coupon.minSubtotal)}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <ConfirmSubmit
                    action={toggleCouponAction}
                    fields={{ code: coupon.code, next: String(!coupon.active) }}
                    pendingLabel="Đang lưu..."
                    className="inline-flex h-9 items-center rounded-full border border-burgundy/15 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-burgundy transition-colors hover:bg-burgundy hover:text-ivory"
                  >
                    {coupon.active ? "Tắt" : "Bật"}
                  </ConfirmSubmit>
                  <ConfirmSubmit
                    action={deleteCouponAction}
                    fields={{ code: coupon.code }}
                    confirmMessage={`Xoá mã ${coupon.code}?`}
                    pendingLabel="Đang xoá..."
                    className="inline-flex h-9 items-center rounded-full border border-wine/20 px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-wine transition-colors hover:bg-wine hover:text-ivory"
                  >
                    Xoá
                  </ConfirmSubmit>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
