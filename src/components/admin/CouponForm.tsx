"use client";

import { useActionState } from "react";
import { LoaderCircle, Plus } from "lucide-react";
import { createCouponAction } from "@/app/admin/actions";
import { initialCouponFormState } from "@/lib/admin-action-state";

const inputBase =
  "w-full rounded-xl border bg-white/80 px-3.5 py-2.5 text-sm text-ink transition-colors placeholder:text-ink/35 focus:border-gold focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold/25";

function fieldClass(hasError: boolean): string {
  return `${inputBase} ${hasError ? "border-wine/70" : "border-beige"}`;
}

export function CouponForm() {
  const [state, formAction, pending] = useActionState(
    createCouponAction,
    initialCouponFormState,
  );
  const errors = state.fieldErrors ?? {};

  return (
    <form
      action={formAction}
      className="rounded-2xl border border-burgundy/10 bg-ivory p-5 shadow-[0_10px_30px_rgba(74,13,20,0.04)]"
    >
      {state.error ? (
        <p role="alert" className="mb-4 rounded-xl border border-wine/25 bg-wine/8 px-4 py-3 text-sm text-wine">
          {state.error}
        </p>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="coupon-code" className="mb-1.5 block text-xs font-medium text-ink/75">
            Mã giảm giá *
          </label>
          <input id="coupon-code" name="code" required placeholder="TET2027" className={fieldClass(Boolean(errors.code))} />
          {errors.code ? <p className="mt-1.5 text-xs text-wine">{errors.code}</p> : null}
        </div>
        <div>
          <label htmlFor="coupon-description" className="mb-1.5 block text-xs font-medium text-ink/75">
            Mô tả
          </label>
          <input id="coupon-description" name="description" placeholder="Giảm 10% đơn từ 2 triệu" className={fieldClass(Boolean(errors.description))} />
          {errors.description ? <p className="mt-1.5 text-xs text-wine">{errors.description}</p> : null}
        </div>
        <div>
          <label htmlFor="coupon-type" className="mb-1.5 block text-xs font-medium text-ink/75">
            Loại giảm *
          </label>
          <select id="coupon-type" name="discountType" defaultValue="percent" className={fieldClass(Boolean(errors.discountType))}>
            <option value="percent">Phần trăm (%)</option>
            <option value="fixed">Số tiền cố định (₫)</option>
          </select>
          {errors.discountType ? <p className="mt-1.5 text-xs text-wine">{errors.discountType}</p> : null}
        </div>
        <div>
          <label htmlFor="coupon-value" className="mb-1.5 block text-xs font-medium text-ink/75">
            Giá trị giảm *
          </label>
          <input id="coupon-value" name="discountValue" type="number" min={1} required placeholder="10" className={fieldClass(Boolean(errors.discountValue))} />
          {errors.discountValue ? <p className="mt-1.5 text-xs text-wine">{errors.discountValue}</p> : null}
        </div>
        <div>
          <label htmlFor="coupon-min" className="mb-1.5 block text-xs font-medium text-ink/75">
            Đơn tối thiểu (₫)
          </label>
          <input id="coupon-min" name="minSubtotal" type="number" min={0} defaultValue={0} className={fieldClass(Boolean(errors.minSubtotal))} />
          {errors.minSubtotal ? <p className="mt-1.5 text-xs text-wine">{errors.minSubtotal}</p> : null}
        </div>
        <label className="flex items-center gap-2.5 self-end pb-2 text-sm text-ink/75">
          <input type="checkbox" name="active" defaultChecked className="h-4 w-4 accent-burgundy" />
          Kích hoạt ngay
        </label>
      </div>
      <button
        type="submit"
        disabled={pending}
        className="mt-5 inline-flex h-11 items-center gap-2 rounded-full bg-burgundy px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-ivory transition-colors hover:bg-wine disabled:opacity-60"
      >
        {pending ? <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
        {pending ? "Đang lưu..." : "Thêm mã giảm giá"}
      </button>
    </form>
  );
}
