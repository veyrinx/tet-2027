import type { Coupon } from "@/lib/store/types";

export const SHIPPING_FEE = 30_000;
export const FREE_SHIPPING_THRESHOLD = 2_000_000;

export function normalizeCouponCode(code: string): string {
  return code.trim().toUpperCase();
}

export type PricingSummary = {
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
};

export function calculatePricing({
  unitPrice,
  quantity,
  coupon,
}: {
  unitPrice: number;
  quantity: number;
  coupon?: Pick<Coupon, "discountType" | "discountValue" | "minSubtotal"> | null;
}): PricingSummary {
  const subtotal = Math.max(0, Math.round(unitPrice) * Math.max(0, quantity));
  let discount = 0;

  if (coupon && subtotal >= coupon.minSubtotal) {
    if (coupon.discountType === "percent") {
      discount = Math.round((subtotal * coupon.discountValue) / 100);
    } else {
      discount = Math.round(coupon.discountValue);
    }
    discount = Math.max(0, Math.min(discount, subtotal));
  }

  const payable = subtotal - discount;
  const shippingFee =
    payable === 0 || payable >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;

  return {
    subtotal,
    discount,
    shippingFee,
    total: payable + shippingFee,
  };
}

export type CouponValidation =
  | { ok: true; coupon?: Coupon }
  | { ok: false; message: string };

export function resolveCoupon(
  coupons: Coupon[],
  rawCode: string | undefined,
  subtotal: number,
): CouponValidation {
  const code = normalizeCouponCode(rawCode ?? "");
  if (!code) {
    return { ok: true, coupon: undefined };
  }

  const coupon = coupons.find(
    (item) => normalizeCouponCode(item.code) === code,
  );

  if (!coupon || !coupon.active) {
    return { ok: false, message: "Mã giảm giá không tồn tại hoặc đã hết hiệu lực." };
  }

  if (subtotal < coupon.minSubtotal) {
    return {
      ok: false,
      message: `Mã ${coupon.code} áp dụng cho đơn từ ${coupon.minSubtotal.toLocaleString("vi-VN")} ₫.`,
    };
  }

  return { ok: true, coupon };
}
