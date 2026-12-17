import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { io } from "next/cache";
import { mockSeedOrders } from "@/data/mock-orders";
import { products as seedProducts } from "@/data/site";
import { getAdminPassword, getAdminUsername } from "@/lib/admin-session";
import { hashPassword } from "@/lib/password";

type NeonSql = NeonQueryFunction<false, false>;

type NeonGlobal = typeof globalThis & {
  __vietureNeonSql?: NeonSql;
  __vietureNeonReady?: Promise<void>;
};

const neonGlobal = globalThis as NeonGlobal;

export function getDatabaseUrl(): string | null {
  const url = process.env.DATABASE_URL?.trim();
  return url ? url : null;
}

export function isNeonConfigured(): boolean {
  return getDatabaseUrl() !== null;
}

export type DataMode = "neon" | "mock";

export function getDataMode(): DataMode {
  return isNeonConfigured() ? "neon" : "mock";
}

function getSql(): NeonSql {
  const url = getDatabaseUrl();
  if (!url) {
    throw new Error("DATABASE_URL chưa được cấu hình.");
  }
  if (!neonGlobal.__vietureNeonSql) {
    neonGlobal.__vietureNeonSql = neon(url);
  }
  return neonGlobal.__vietureNeonSql;
}

async function initialize(sql: NeonSql): Promise<void> {
  await sql`
    CREATE TABLE IF NOT EXISTS products (
      id text PRIMARY KEY,
      name text NOT NULL,
      description text NOT NULL DEFAULT '',
      price integer NOT NULL CHECK (price >= 0),
      original_price integer,
      image text NOT NULL,
      image_alt text NOT NULL DEFAULT '',
      tag text,
      in_stock boolean NOT NULL DEFAULT true,
      sort_order integer NOT NULL DEFAULT 0,
      created_at timestamptz NOT NULL DEFAULT now(),
      updated_at timestamptz NOT NULL DEFAULT now()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS orders (
      id text PRIMARY KEY,
      created_at timestamptz NOT NULL DEFAULT now(),
      status text NOT NULL DEFAULT 'new'
        CHECK (status IN ('new', 'confirmed', 'shipping', 'completed', 'cancelled')),
      customer_name text NOT NULL,
      customer_phone text NOT NULL,
      product_id text NOT NULL,
      product_name text NOT NULL,
      unit_price integer NOT NULL,
      quantity integer NOT NULL CHECK (quantity > 0),
      subtotal integer NOT NULL DEFAULT 0,
      discount integer NOT NULL DEFAULT 0,
      shipping_fee integer NOT NULL DEFAULT 0,
      coupon_code text NOT NULL DEFAULT '',
      payment_method text NOT NULL DEFAULT 'cod',
      total integer NOT NULL,
      address text NOT NULL,
      note text NOT NULL DEFAULT ''
    )
  `;

  await sql`
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS subtotal integer NOT NULL DEFAULT 0
  `;
  await sql`
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS discount integer NOT NULL DEFAULT 0
  `;
  await sql`
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS shipping_fee integer NOT NULL DEFAULT 0
  `;
  await sql`
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS coupon_code text NOT NULL DEFAULT ''
  `;
  await sql`
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS payment_method text NOT NULL DEFAULT 'cod'
  `;
  await sql`
    UPDATE orders SET subtotal = total WHERE subtotal = 0 AND total > 0
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS coupons (
      code text PRIMARY KEY,
      description text NOT NULL DEFAULT '',
      discount_type text NOT NULL CHECK (discount_type IN ('percent', 'fixed')),
      discount_value integer NOT NULL CHECK (discount_value > 0),
      min_subtotal integer NOT NULL DEFAULT 0 CHECK (min_subtotal >= 0),
      active boolean NOT NULL DEFAULT true,
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS admins (
      username text PRIMARY KEY,
      name text NOT NULL,
      password_hash text NOT NULL,
      role text NOT NULL DEFAULT 'staff' CHECK (role IN ('owner', 'staff')),
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `;

  const adminCountRows = await sql`
    SELECT count(*)::int AS count FROM admins
  `;
  const adminCount = Number(
    (adminCountRows[0] as { count?: number } | undefined)?.count ?? 0,
  );
  if (adminCount === 0) {
    const adminPassword = getAdminPassword();
    if (adminPassword) {
      await sql`
        INSERT INTO admins (username, name, password_hash, role)
        VALUES (
          ${getAdminUsername()}, 'Quản trị viên',
          ${hashPassword(adminPassword)}, 'owner'
        )
        ON CONFLICT (username) DO NOTHING
      `;
    }
  }

  await sql`
    CREATE TABLE IF NOT EXISTS audit_logs (
      id text PRIMARY KEY,
      created_at timestamptz NOT NULL DEFAULT now(),
      actor text NOT NULL,
      action text NOT NULL,
      target text NOT NULL DEFAULT '',
      detail text NOT NULL DEFAULT ''
    )
  `;
  await sql`
    CREATE INDEX IF NOT EXISTS audit_logs_created_at_idx
    ON audit_logs (created_at DESC)
  `;

  await sql`
    CREATE TABLE IF NOT EXISTS admin_login_attempts (
      id bigserial PRIMARY KEY,
      ip text NOT NULL,
      username text NOT NULL DEFAULT '',
      created_at timestamptz NOT NULL DEFAULT now()
    )
  `;
  await sql`
    CREATE INDEX IF NOT EXISTS admin_login_attempts_ip_idx
    ON admin_login_attempts (ip, created_at DESC)
  `;
  await sql`
    CREATE INDEX IF NOT EXISTS admin_login_attempts_username_idx
    ON admin_login_attempts (username, created_at DESC)
  `;
  await sql`
    CREATE INDEX IF NOT EXISTS admin_login_attempts_created_idx
    ON admin_login_attempts (created_at DESC)
  `;

  await sql`
    CREATE INDEX IF NOT EXISTS orders_created_at_idx
    ON orders (created_at DESC)
  `;

  await sql`
    ALTER TABLE orders ADD COLUMN IF NOT EXISTS customer_name text
  `;

  const orderNameColumns = (await sql`
    SELECT column_name FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'orders'
      AND column_name IN ('customer_name', 'customer_full_name')
  `) as unknown as Array<{ column_name: string }>;

  if (
    orderNameColumns.some((column) => column.column_name === "customer_full_name")
  ) {
    await sql`
      ALTER TABLE orders ALTER COLUMN customer_full_name DROP NOT NULL
    `;
    await sql`
      UPDATE orders
      SET customer_name = customer_full_name
      WHERE (customer_name IS NULL OR customer_name = '')
        AND customer_full_name IS NOT NULL
    `;
  }

  await sql`
    UPDATE orders SET customer_name = '' WHERE customer_name IS NULL
  `;
  await sql`
    ALTER TABLE orders ALTER COLUMN customer_name SET NOT NULL
  `;

  const productCountRows = await sql`
    SELECT count(*)::int AS count FROM products
  `;
  const productCount = Number(
    (productCountRows[0] as { count?: number } | undefined)?.count ?? 0,
  );

  if (productCount === 0) {
    for (const product of seedProducts) {
      await sql`
        INSERT INTO products (
          id, name, description, price, original_price, image, image_alt,
          tag, in_stock, sort_order
        )
        VALUES (
          ${product.id}, ${product.name}, ${product.description},
          ${product.price}, ${product.originalPrice ?? null}, ${product.image},
          ${product.imageAlt}, ${product.tag ?? null}, ${product.inStock},
          ${product.sortOrder}
        )
        ON CONFLICT (id) DO NOTHING
      `;
    }
  }

  const couponCountRows = await sql`
    SELECT count(*)::int AS count FROM coupons
  `;
  const couponCount = Number(
    (couponCountRows[0] as { count?: number } | undefined)?.count ?? 0,
  );
  if (couponCount === 0) {
    await sql`
      INSERT INTO coupons (
        code, description, discount_type, discount_value, min_subtotal, active
      )
      VALUES (
        'TET2027', 'Giảm 10% cho đơn hàng từ 2.000.000₫',
        'percent', 10, 2000000, true
      )
      ON CONFLICT (code) DO NOTHING
    `;
  }

  if (process.env.SEED_FAKE_ORDERS !== "false") {
    const orderCountRows = await sql`
      SELECT count(*)::int AS count FROM orders
    `;
    const orderCount = Number(
      (orderCountRows[0] as { count?: number } | undefined)?.count ?? 0,
    );

    if (orderCount === 0) {
      for (const order of mockSeedOrders) {
        await sql`
          INSERT INTO orders (
            id, created_at, status, customer_name, customer_phone,
            product_id, product_name, unit_price, quantity, subtotal,
            discount, shipping_fee, coupon_code, payment_method,
            total, address, note
          )
          VALUES (
            ${order.id}, ${order.createdAt}, ${order.status},
            ${order.customer.fullName}, ${order.customer.phone},
            ${order.product.id}, ${order.product.name},
            ${order.product.unitPrice}, ${order.quantity}, ${order.total},
            0, 0, '', 'cod',
            ${order.total}, ${order.address}, ${order.note}
          )
          ON CONFLICT (id) DO NOTHING
        `;
      }
    }
  }
}

export async function ensureNeonReady(): Promise<NeonSql> {
  const sql = getSql();
  await io();

  if (!neonGlobal.__vietureNeonReady) {
    neonGlobal.__vietureNeonReady = initialize(sql).catch((error) => {
      neonGlobal.__vietureNeonReady = undefined;
      throw error;
    });
  }

  await neonGlobal.__vietureNeonReady;
  return sql;
}

export function toIsoString(value: unknown): string {
  if (value instanceof Date) {
    return value.toISOString();
  }
  const date = new Date(String(value));
  return Number.isNaN(date.getTime()) ? String(value) : date.toISOString();
}
