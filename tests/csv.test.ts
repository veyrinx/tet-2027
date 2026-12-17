import { describe, expect, it } from "vitest";
import { csvCell, ordersToCsv } from "../src/lib/csv";
import type { StoredOrder } from "../src/lib/store/types";

const order: StoredOrder = {
  id: "TET-1",
  createdAt: "2026-12-17T03:00:00.000Z",
  status: "new",
  customer: { fullName: "Nguyễn, \"A\"", phone: "0912345678" },
  product: { id: "p1", name: "Hộp Quà", unitPrice: 1_280_000 },
  quantity: 2,
  subtotal: 2_560_000,
  discount: 256_000,
  shippingFee: 0,
  couponCode: "TET2027",
  total: 2_304_000,
  paymentMethod: "transfer",
  address: "Hà Nội",
  note: "dòng 1\ndòng 2",
};

describe("csvCell", () => {
  it("escapes quotes, commas and newlines", () => {
    expect(csvCell('a,b')).toBe('"a,b"');
    expect(csvCell('he said "hi"')).toBe('"he said ""hi"""');
    expect(csvCell("a\nb")).toBe('"a\nb"');
    expect(csvCell(1200)).toBe("1200");
    expect(csvCell(undefined)).toBe("");
  });
});

describe("ordersToCsv", () => {
  it("includes header and one row per order", () => {
    const csv = ordersToCsv([order]);
    const lines = csv.split("\r\n");
    expect(lines).toHaveLength(2);
    expect(lines[0]).toContain("Mã đơn");
    expect(lines[0]).toContain("Mã giảm giá");
    expect(lines[1]).toContain("TET-1");
    expect(lines[1]).toContain("TET2027");
    expect(lines[1]).toContain('"Nguyễn, ""A"""');
    expect(lines[1]).toContain("Chuyển khoản ngân hàng");
  });
});
