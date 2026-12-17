import { cacheLife, cacheTag } from "next/cache";
import { ensureNeonReady, isNeonConfigured } from "@/lib/store/neon";
import { mutateMockData, readMockData } from "@/lib/store/mock-db";
import { normalizeCouponCode } from "@/lib/pricing";
import type { Coupon, CouponDiscountType } from "@/lib/store/types";

type CouponRow = {
  code: string;
  description: string;
  discount_type: string;
  discount_value: number | string;
  min_subtotal: number | string;
  active: boolean;
};

export class DuplicateCouponError extends Error {
  constructor(code: string) {
    super(`Mã giảm giá "${code}" đã tồn tại.`);
    this.name = "DuplicateCouponError";
  }
}

function mapCouponRow(row: CouponRow): Coupon {
  return {
    code: row.code,
    description: row.description,
    discountType: row.discount_type as CouponDiscountType,
    discountValue: Number(row.discount_value),
    minSubtotal: Number(row.min_subtotal),
    active: Boolean(row.active),
  };
}

export type CouponInput = Omit<Coupon, "code"> & { code: string };

export async function listCoupons(): Promise<Coupon[]> {
  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = (await sql`
      SELECT code, description, discount_type, discount_value, min_subtotal, active
      FROM coupons
      ORDER BY created_at DESC
    `) as unknown as CouponRow[];
    return rows.map(mapCouponRow);
  }

  const db = await readMockData();
  return [...db.coupons].sort((a, b) => a.code.localeCompare(b.code));
}

export async function getActiveCoupons(): Promise<Coupon[]> {
  "use cache";
  cacheTag("coupons");
  cacheLife("hours");
  const coupons = await listCoupons();
  return coupons.filter((coupon) => coupon.active);
}

export async function findCouponByCode(code: string): Promise<Coupon | null> {
  const normalized = normalizeCouponCode(code);
  if (!normalized) {
    return null;
  }

  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = (await sql`
      SELECT code, description, discount_type, discount_value, min_subtotal, active
      FROM coupons
      WHERE upper(code) = ${normalized}
      LIMIT 1
    `) as unknown as CouponRow[];
    return rows[0] ? mapCouponRow(rows[0]) : null;
  }

  const db = await readMockData();
  return (
    db.coupons.find((coupon) => normalizeCouponCode(coupon.code) === normalized) ??
    null
  );
}

export async function createCoupon(input: CouponInput): Promise<Coupon> {
  const coupon: Coupon = {
    ...input,
    code: normalizeCouponCode(input.code),
  };

  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const existing = (await sql`
      SELECT code FROM coupons WHERE upper(code) = ${coupon.code} LIMIT 1
    `) as unknown as Array<{ code: string }>;
    if (existing[0]) {
      throw new DuplicateCouponError(coupon.code);
    }
    await sql`
      INSERT INTO coupons (
        code, description, discount_type, discount_value, min_subtotal, active
      )
      VALUES (
        ${coupon.code}, ${coupon.description}, ${coupon.discountType},
        ${coupon.discountValue}, ${coupon.minSubtotal}, ${coupon.active}
      )
    `;
    return coupon;
  }

  return mutateMockData((db) => {
    if (
      db.coupons.some(
        (item) => normalizeCouponCode(item.code) === coupon.code,
      )
    ) {
      throw new DuplicateCouponError(coupon.code);
    }
    db.coupons.push(coupon);
    return coupon;
  });
}

export async function setCouponActive(
  code: string,
  active: boolean,
): Promise<boolean> {
  const normalized = normalizeCouponCode(code);
  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = (await sql`
      UPDATE coupons SET active = ${active}
      WHERE upper(code) = ${normalized}
      RETURNING code
    `) as unknown as Array<{ code: string }>;
    return rows.length > 0;
  }

  return mutateMockData((db) => {
    const coupon = db.coupons.find(
      (item) => normalizeCouponCode(item.code) === normalized,
    );
    if (!coupon) {
      return false;
    }
    coupon.active = active;
    return true;
  });
}

export async function deleteCoupon(code: string): Promise<boolean> {
  const normalized = normalizeCouponCode(code);
  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = (await sql`
      DELETE FROM coupons WHERE upper(code) = ${normalized} RETURNING code
    `) as unknown as Array<{ code: string }>;
    return rows.length > 0;
  }

  return mutateMockData((db) => {
    const before = db.coupons.length;
    db.coupons = db.coupons.filter(
      (item) => normalizeCouponCode(item.code) !== normalized,
    );
    return db.coupons.length !== before;
  });
}
