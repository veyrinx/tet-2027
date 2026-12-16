import { cacheLife, cacheTag } from "next/cache";
import { ensureNeonReady, isNeonConfigured } from "@/lib/store/neon";
import { mutateMockData, readMockData } from "@/lib/store/mock-db";
import type { Product } from "@/lib/store/types";

export type ProductDraft = Omit<Product, "sortOrder"> & {
  sortOrder?: number;
};

type ProductRow = {
  id: string;
  name: string;
  description: string;
  price: number | string;
  original_price: number | string | null;
  image: string;
  image_alt: string;
  tag: string | null;
  in_stock: boolean;
  sort_order: number | string;
};

export class DuplicateProductError extends Error {
  constructor(id: string) {
    super(`Sản phẩm "${id}" đã tồn tại.`);
    this.name = "DuplicateProductError";
  }
}

function mapProductRow(row: ProductRow): Product {
  return {
    id: row.id,
    name: row.name,
    description: row.description,
    price: Number(row.price),
    originalPrice:
      row.original_price === null || row.original_price === undefined
        ? undefined
        : Number(row.original_price),
    image: row.image,
    imageAlt: row.image_alt,
    tag: row.tag ?? undefined,
    inStock: Boolean(row.in_stock),
    sortOrder: Number(row.sort_order),
  };
}

function sortProducts(list: Product[]): Product[] {
  return [...list].sort(
    (a, b) =>
      a.sortOrder - b.sortOrder || a.name.localeCompare(b.name, "vi"),
  );
}

function toProductRecord(draft: ProductDraft, sortOrder: number): Product {
  return {
    id: draft.id,
    name: draft.name,
    description: draft.description,
    price: draft.price,
    originalPrice: draft.originalPrice,
    image: draft.image,
    imageAlt: draft.imageAlt,
    tag: draft.tag,
    inStock: draft.inStock,
    sortOrder,
  };
}

async function loadProducts(): Promise<Product[]> {
  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = (await sql`
      SELECT id, name, description, price, original_price, image, image_alt,
             tag, in_stock, sort_order
      FROM products
      ORDER BY sort_order ASC, name ASC
    `) as unknown as ProductRow[];
    return rows.map(mapProductRow);
  }

  const db = await readMockData();
  return sortProducts(db.products);
}

export async function getProducts(): Promise<Product[]> {
  "use cache";
  cacheTag("products");
  cacheLife("hours");
  return loadProducts();
}

export async function listProducts(): Promise<Product[]> {
  return loadProducts();
}

export async function findProductById(id: string): Promise<Product | null> {
  if (!id) {
    return null;
  }

  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = (await sql`
      SELECT id, name, description, price, original_price, image, image_alt,
             tag, in_stock, sort_order
      FROM products
      WHERE id = ${id}
      LIMIT 1
    `) as unknown as ProductRow[];
    return rows[0] ? mapProductRow(rows[0]) : null;
  }

  const db = await readMockData();
  return db.products.find((product) => product.id === id) ?? null;
}

export async function createProduct(draft: ProductDraft): Promise<Product> {
  let sortOrder = draft.sortOrder;
  if (sortOrder === undefined) {
    const existing = await loadProducts();
    sortOrder =
      existing.reduce((max, product) => Math.max(max, product.sortOrder), 0) +
      1;
  }

  const product = toProductRecord(draft, sortOrder);

  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = await sql`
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
      RETURNING id
    `;
    if (rows.length === 0) {
      throw new DuplicateProductError(product.id);
    }
    return product;
  }

  return mutateMockData((db) => {
    if (db.products.some((item) => item.id === product.id)) {
      throw new DuplicateProductError(product.id);
    }
    db.products.push(product);
    return product;
  });
}

export async function updateProduct(draft: ProductDraft): Promise<boolean> {
  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const existingRows = (await sql`
      SELECT sort_order FROM products WHERE id = ${draft.id} LIMIT 1
    `) as unknown as Array<{ sort_order: number | string }>;
    if (!existingRows[0]) {
      return false;
    }
    const sortOrder = draft.sortOrder ?? Number(existingRows[0].sort_order);

    const rows = await sql`
      UPDATE products
      SET name = ${draft.name},
          description = ${draft.description},
          price = ${draft.price},
          original_price = ${draft.originalPrice ?? null},
          image = ${draft.image},
          image_alt = ${draft.imageAlt},
          tag = ${draft.tag ?? null},
          in_stock = ${draft.inStock},
          sort_order = ${sortOrder},
          updated_at = now()
      WHERE id = ${draft.id}
      RETURNING id
    `;
    return rows.length > 0;
  }

  return mutateMockData((db) => {
    const index = db.products.findIndex((item) => item.id === draft.id);
    if (index === -1) {
      return false;
    }
    const previous = db.products[index];
    db.products[index] = toProductRecord(
      draft,
      draft.sortOrder ?? previous.sortOrder,
    );
    return true;
  });
}

export async function deleteProduct(id: string): Promise<boolean> {
  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = await sql`
      DELETE FROM products WHERE id = ${id} RETURNING id
    `;
    return rows.length > 0;
  }

  return mutateMockData((db) => {
    const before = db.products.length;
    db.products = db.products.filter((product) => product.id !== id);
    return db.products.length !== before;
  });
}

export async function setProductStock(
  id: string,
  inStock: boolean,
): Promise<boolean> {
  if (isNeonConfigured()) {
    const sql = await ensureNeonReady();
    const rows = await sql`
      UPDATE products
      SET in_stock = ${inStock}, updated_at = now()
      WHERE id = ${id}
      RETURNING id
    `;
    return rows.length > 0;
  }

  return mutateMockData((db) => {
    const product = db.products.find((item) => item.id === id);
    if (!product) {
      return false;
    }
    product.inStock = inStock;
    return true;
  });
}
