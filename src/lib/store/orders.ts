import { randomUUID } from "node:crypto";
import { ensureNeonReady, isNeonConfigured, toIsoString } from "@/lib/store/neon";
import { mutateMockData, readMockData } from "@/lib/store/mock-db";
import type {
  NewOrderInput,
  OrderStatus,
  StoredOrder,
} from "@/lib/store/types";

type OrderRow = {
  id: string;
  created_at: unknown;
  status: string;
  customer_name: string;
  customer_phone: string;
  product_id: string;
  product_name: string;
  unit_price: number | string;
  quantity: number | string;
  subtotal: number | string;
  discount: number | string;
  shipping_fee: number | string;
  coupon_code: string | null;
  payment_method: string | null;
  total: number | string;
  address: string;
  note: string;
};

function createOrderId(): string {
  const now = new Date();
  const datePart = [
    String(now.getFullYear()).slice(2),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("");
  const randomPart = randomUUID().replace(/-/g, "").slice(0, 6).toUpperCase();
  return `VT-${datePart}-${randomPart}`;
}

function mapOrderRow(row: OrderRow): StoredOrder {
  return {
    id: row.id,
    createdAt: toIsoString(row.created_at),
    status: row.status as OrderStatus,
    customer: {
      fullName: row.customer_name,
      phone: row.customer_phone,
    },
    product: {
      id: row.product_id,
      name: row.product_name,
      unitPrice: Number(row.unit_price),
    },
    quantity: Number(row.quantity),
    subtotal: Number(row.subtotal),
    discount: Number(row.discount),
    shippingFee: Number(row.shipping_fee),
    couponCode: row.coupon_code || undefined,
    total: Number(row.total),
    paymentMethod: row.payment_method === "transfer" ? "transfer" : "cod",
    address: row.address,
    note: row.note,
  };
}

function sortOrders(orders: StoredOrder[]): StoredOrder[] {
  return [...orders].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function saveOrder(input: NewOrderInput): Promise<StoredOrder> {
  const order: StoredOrder = {
    id: createOrderId(),
    createdAt: new Date().toISOString(),
    status: "new",
    ...input,
  };

  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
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
        ${order.product.unitPrice}, ${order.quantity}, ${order.subtotal},
        ${order.discount}, ${order.shippingFee}, ${order.couponCode ?? ""},
        ${order.paymentMethod}, ${order.total}, ${order.address}, ${order.note}
      )
    `;
    return order;
  }

  await mutateMockData((db) => {
    db.orders.push(order);
  });
  return order;
}

export async function listOrders(): Promise<StoredOrder[]> {
  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = (await sql`
      SELECT id, created_at, status, customer_name, customer_phone,
             product_id, product_name, unit_price, quantity, subtotal,
             discount, shipping_fee, coupon_code, payment_method, total,
             address, note
      FROM orders
      ORDER BY created_at DESC
    `) as unknown as OrderRow[];
    return rows.map(mapOrderRow);
  }

  const db = await readMockData();
  return sortOrders(db.orders);
}

function normalizePhone(value: string): string {
  return value.replace(/[^0-9]/g, "").replace(/^84/, "0");
}

export async function findOrderForTracking(
  id: string,
  phone: string,
): Promise<StoredOrder | null> {
  const orderId = id.trim().toUpperCase();
  const phoneDigits = normalizePhone(phone);
  if (!orderId || phoneDigits.length < 9) {
    return null;
  }

  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = (await sql`
      SELECT id, created_at, status, customer_name, customer_phone,
             product_id, product_name, unit_price, quantity, subtotal,
             discount, shipping_fee, coupon_code, payment_method, total,
             address, note
      FROM orders
      WHERE upper(id) = ${orderId}
      LIMIT 1
    `) as unknown as OrderRow[];
    if (!rows[0]) {
      return null;
    }
    const order = mapOrderRow(rows[0]);
    return normalizePhone(order.customer.phone) === phoneDigits ? order : null;
  }

  const db = await readMockData();
  const order = db.orders.find((item) => item.id.toUpperCase() === orderId);
  if (!order) {
    return null;
  }
  return normalizePhone(order.customer.phone) === phoneDigits ? order : null;
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus,
): Promise<boolean> {
  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = await sql`
      UPDATE orders SET status = ${status} WHERE id = ${id} RETURNING id
    `;
    return rows.length > 0;
  }

  return mutateMockData((db) => {
    const order = db.orders.find((item) => item.id === id);
    if (!order) {
      return false;
    }
    order.status = status;
    return true;
  });
}

export async function deleteOrder(id: string): Promise<boolean> {
  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = await sql`
      DELETE FROM orders WHERE id = ${id} RETURNING id
    `;
    return rows.length > 0;
  }

  return mutateMockData((db) => {
    const before = db.orders.length;
    db.orders = db.orders.filter((order) => order.id !== id);
    return db.orders.length !== before;
  });
}
