import { promises as fs } from "node:fs";
import path from "node:path";
import { mockSeedOrders } from "@/data/mock-orders";
import { products as seedProducts } from "@/data/site";
import { getAdminPassword, getAdminUsername } from "@/lib/admin-session";
import { hashPassword } from "@/lib/password";
import type {
  AdminAccount,
  AuditLogEntry,
  Coupon,
  LoginAttempt,
  Product,
  StoredOrder,
} from "@/lib/store/types";

const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "mock-db.json");

export type MockDatabase = {
  products: Product[];
  orders: StoredOrder[];
  coupons: Coupon[];
  admins: AdminAccount[];
  auditLogs: AuditLogEntry[];
  loginAttempts: LoginAttempt[];
};

type MockGlobal = typeof globalThis & {
  __vietureMockQueue?: Promise<unknown>;
};

const mockGlobal = globalThis as MockGlobal;

function createSeedDatabase(): MockDatabase {
  const adminPassword = getAdminPassword();
  const admins: Array<AdminAccount & { passwordHash?: string }> = adminPassword
    ? [
        {
          username: getAdminUsername(),
          name: "Quản trị viên",
          role: "owner",
          createdAt: new Date(0).toISOString(),
          passwordHash: hashPassword(adminPassword),
        },
      ]
    : [];
  return {
    products: seedProducts.map((product) => ({ ...product })),
    orders: mockSeedOrders.map((order) => ({
      ...order,
      customer: { ...order.customer },
      product: { ...order.product },
    })),
    coupons: [
      {
        code: "TET2027",
        description: "Giảm 10% cho đơn hàng từ 2.000.000₫",
        discountType: "percent",
        discountValue: 10,
        minSubtotal: 2_000_000,
        active: true,
      },
    ],
    admins,
    auditLogs: [],
    loginAttempts: [],
  };
}

function isNotFoundError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "code" in error &&
    (error as NodeJS.ErrnoException).code === "ENOENT"
  );
}

function parseDatabase(raw: string): MockDatabase {
  const parsed: unknown = JSON.parse(raw);
  if (
    typeof parsed !== "object" ||
    parsed === null ||
    !Array.isArray((parsed as MockDatabase).products) ||
    !Array.isArray((parsed as MockDatabase).orders)
  ) {
    throw new Error("Tệp dữ liệu ảo không đúng định dạng.");
  }
  const db = parsed as Partial<MockDatabase> & Pick<MockDatabase, "products" | "orders">;
  return {
    products: db.products,
    orders: db.orders.map((order) => {
      const subtotal =
        typeof order.subtotal === "number"
          ? order.subtotal
          : order.product.unitPrice * order.quantity;
      const discount = typeof order.discount === "number" ? order.discount : 0;
      const shippingFee =
        typeof order.shippingFee === "number" ? order.shippingFee : 0;
      return {
        ...order,
        subtotal,
        discount,
        shippingFee,
        couponCode: order.couponCode ?? "",
        paymentMethod: order.paymentMethod ?? "cod",
      };
    }),
    coupons: Array.isArray(db.coupons) ? db.coupons : createSeedDatabase().coupons,
    admins: Array.isArray(db.admins) ? db.admins : [],
    auditLogs: Array.isArray(db.auditLogs) ? db.auditLogs : [],
    loginAttempts: Array.isArray(db.loginAttempts) ? db.loginAttempts : [],
  };
}

async function writeDatabase(db: MockDatabase): Promise<void> {
  await fs.mkdir(DATA_DIR, { recursive: true });
  const tempFile = `${DB_FILE}.${process.pid}.tmp`;
  await fs.writeFile(tempFile, JSON.stringify(db, null, 2), "utf8");
  await fs.rename(tempFile, DB_FILE);
}

async function readDatabaseFile(): Promise<MockDatabase> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    return parseDatabase(raw);
  } catch (error) {
    if (isNotFoundError(error)) {
      const seeded = createSeedDatabase();
      await writeDatabase(seeded);
      return seeded;
    }
    throw error;
  }
}

function enqueue<T>(task: () => Promise<T>): Promise<T> {
  const previous = mockGlobal.__vietureMockQueue ?? Promise.resolve();
  const next = previous.then(task, task);
  mockGlobal.__vietureMockQueue = next.catch(() => undefined);
  return next;
}

export function readMockData(): Promise<MockDatabase> {
  return enqueue(() => readDatabaseFile());
}

export function mutateMockData<T>(
  mutate: (db: MockDatabase) => T | Promise<T>,
): Promise<T> {
  return enqueue(async () => {
    const db = await readDatabaseFile();
    const result = await mutate(db);
    await writeDatabase(db);
    return result;
  });
}
