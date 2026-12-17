import { describe, expect, it } from "vitest";
import { orderSchema } from "../src/lib/order-schema";

const valid = {
  fullName: "Nguyễn Văn A",
  phone: "0912 345 678",
  productId: "hop-qua-an-khang",
  quantity: 2,
  address: "12 phố Huế, phường Phan Chu Trinh, Hà Nội",
  note: "Giao giờ hành chính",
  couponCode: " tet2027 ",
  paymentMethod: "transfer",
};

describe("orderSchema", () => {
  it("parses valid payload and normalizes fields", () => {
    const result = orderSchema.safeParse(valid);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.phone).toBe("0912345678");
      expect(result.data.couponCode).toBe("TET2027");
      expect(result.data.paymentMethod).toBe("transfer");
      expect(result.data.quantity).toBe(2);
    }
  });

  it("defaults payment method to cod and coupon to empty", () => {
    const rest: Record<string, unknown> = { ...valid };
    delete rest.couponCode;
    delete rest.paymentMethod;
    const result = orderSchema.safeParse(rest);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.couponCode).toBe("");
      expect(result.data.paymentMethod).toBe("cod");
    }
  });

  it("rejects invalid phone, quantity, address and payment method", () => {
    expect(orderSchema.safeParse({ ...valid, phone: "12345" }).success).toBe(false);
    expect(orderSchema.safeParse({ ...valid, quantity: 0 }).success).toBe(false);
    expect(orderSchema.safeParse({ ...valid, address: "ngắn" }).success).toBe(false);
    expect(
      orderSchema.safeParse({ ...valid, paymentMethod: "crypto" }).success,
    ).toBe(false);
  });
});
