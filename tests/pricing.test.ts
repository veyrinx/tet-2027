import { describe, expect, it } from "vitest";
import {
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_FEE,
  calculatePricing,
  resolveCoupon,
} from "../src/lib/pricing";
import type { Coupon } from "../src/lib/store/types";

const percentCoupon: Coupon = {
  code: "TET2027",
  description: "Giảm 10%",
  discountType: "percent",
  discountValue: 10,
  minSubtotal: 2_000_000,
  active: true,
};

const fixedCoupon: Coupon = {
  code: "GIAM50K",
  description: "Giảm 50k",
  discountType: "fixed",
  discountValue: 50_000,
  minSubtotal: 0,
  active: true,
};

describe("calculatePricing", () => {
  it("adds shipping fee below free threshold", () => {
    expect(calculatePricing({ unitPrice: 320_000, quantity: 1 })).toEqual({
      subtotal: 320_000,
      discount: 0,
      shippingFee: SHIPPING_FEE,
      total: 350_000,
    });
  });

  it("free shipping at threshold", () => {
    expect(
      calculatePricing({ unitPrice: FREE_SHIPPING_THRESHOLD, quantity: 1 }),
    ).toMatchObject({ shippingFee: 0, total: FREE_SHIPPING_THRESHOLD });
  });

  it("applies percent coupon and free shipping based on payable amount", () => {
    const result = calculatePricing({
      unitPrice: 1_850_000,
      quantity: 1,
      coupon: percentCoupon,
    });
    expect(result.subtotal).toBe(1_850_000);
    expect(result.discount).toBe(0);
    expect(result.shippingFee).toBe(SHIPPING_FEE);

    const result2 = calculatePricing({
      unitPrice: 1_850_000,
      quantity: 2,
      coupon: percentCoupon,
    });
    expect(result2.subtotal).toBe(3_700_000);
    expect(result2.discount).toBe(370_000);
    expect(result2.shippingFee).toBe(0);
    expect(result2.total).toBe(3_330_000);
  });

  it("applies fixed coupon without exceeding subtotal", () => {
    const result = calculatePricing({
      unitPrice: 20_000,
      quantity: 1,
      coupon: { ...fixedCoupon, discountValue: 999_999 },
    });
    expect(result.discount).toBe(20_000);
    expect(result.shippingFee).toBe(0);
    expect(result.total).toBe(0);
  });
});

describe("resolveCoupon", () => {
  it("accepts empty code", () => {
    expect(resolveCoupon([percentCoupon], "  ", 100_000)).toEqual({
      ok: true,
      coupon: undefined,
    });
  });

  it("normalizes lowercase and matches active coupon", () => {
    const result = resolveCoupon([percentCoupon], " tet2027 ", 2_500_000);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.coupon?.code).toBe("TET2027");
    }
  });

  it("rejects unknown or inactive coupon", () => {
    expect(resolveCoupon([percentCoupon], "KHONGCO", 2_500_000).ok).toBe(false);
    expect(
      resolveCoupon([{ ...percentCoupon, active: false }], "TET2027", 2_500_000)
        .ok,
    ).toBe(false);
  });

  it("rejects coupon when subtotal is below minimum", () => {
    const result = resolveCoupon([percentCoupon], "TET2027", 1_000_000);
    expect(result.ok).toBe(false);
  });
});
