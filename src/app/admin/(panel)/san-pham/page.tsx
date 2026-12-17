import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Package,
  Pencil,
  Plus,
  Trash2,
  TriangleAlert,
} from "lucide-react";
import {
  deleteProductAction,
  toggleProductStockAction,
} from "@/app/admin/actions";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { ConfirmSubmit } from "@/components/admin/ConfirmSubmit";
import { formatVnd } from "@/lib/format";
import { listProducts } from "@/lib/store/products";
import { adminHref } from "@/lib/admin-path";

export const instant = false;

type ProductsPageProps = {
  searchParams: Promise<{
    created?: string;
    updated?: string;
    deleted?: string;
    error?: string;
  }>;
};

export default async function AdminProductsPage({
  searchParams,
}: ProductsPageProps) {
  const [products, query] = await Promise.all([listProducts(), searchParams]);

  const inStockCount = products.filter((product) => product.inStock).length;
  const notice = query.created
    ? "Đã tạo sản phẩm mới."
    : query.updated
      ? "Đã lưu thay đổi sản phẩm."
      : query.deleted
        ? "Đã xoá sản phẩm."
        : null;

  return (
    <div>
      <AdminPageHeader
        eyebrow="Danh mục"
        title="Sản phẩm"
        description={`${products.length} sản phẩm · ${inStockCount} đang bán`}
        actions={
          <Link
            href={adminHref("/san-pham/moi")}
            className="admin-btn admin-btn-primary"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Thêm sản phẩm
          </Link>
        }
      />

      {notice ? (
        <div
          role="status"
          className="mt-6 flex items-center gap-2.5 rounded-xl border border-[#6d8b57]/35 bg-[#6d8b57]/10 px-4 py-3 text-sm text-[#4d6a3a]"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          {notice}
        </div>
      ) : null}

      {query.error ? (
        <div
          role="alert"
          className="mt-6 flex items-center gap-2.5 rounded-xl border border-wine/25 bg-wine/8 px-4 py-3 text-sm text-wine"
        >
          <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
          Không thể thực hiện thao tác. Sản phẩm có thể đã bị xoá hoặc có lỗi
          xảy ra.
        </div>
      ) : null}

      {products.length === 0 ? (
        <div className="admin-card mt-7 border-dashed px-6 py-14 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-gold/40 bg-gold/10 text-gold-deep">
            <Package className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="mt-4 font-display text-2xl text-burgundy">
            Chưa có sản phẩm nào
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-ink/55">
            Thêm sản phẩm đầu tiên để bộ sưu tập trên trang chủ và biểu mẫu đặt
            hàng được cập nhật.
          </p>
          <Link
            href={adminHref("/san-pham/moi")}
            className="admin-btn admin-btn-primary mt-5"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Thêm sản phẩm
          </Link>
        </div>
      ) : (
        <ul className="mt-7 space-y-4">
          {products.map((product) => (
            <li key={product.id}>
              <article className="admin-card flex flex-col gap-4 p-4 transition-shadow duration-300 hover:shadow-[0_26px_50px_-28px_rgba(74,13,20,0.42)] sm:flex-row sm:items-center sm:gap-5 sm:p-5">
                <div className="relative h-40 w-full shrink-0 overflow-hidden rounded-xl bg-cream sm:h-24 sm:w-28">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    unoptimized
                    sizes="112px"
                    className="object-cover"
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-display text-[1.35rem] leading-tight text-ink">
                      {product.name}
                    </h2>
                    {product.tag ? (
                      <span className="rounded-full border border-wine/20 bg-wine/8 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-wine">
                        {product.tag}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 break-all text-xs text-ink/45">
                    {product.id} · Thứ tự {product.sortOrder}
                  </p>
                  <p className="mt-2 line-clamp-2 max-w-xl text-[13px] leading-relaxed text-ink/60">
                    {product.description || "Chưa có mô tả."}
                  </p>
                  <div className="mt-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <span className="font-display text-lg leading-none text-burgundy">
                      {formatVnd(product.price)}
                    </span>
                    {product.originalPrice ? (
                      <span className="text-xs text-ink/35 line-through">
                        {formatVnd(product.originalPrice)}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2 sm:w-36 sm:flex-col sm:items-stretch sm:gap-2">
                  <ConfirmSubmit
                    action={toggleProductStockAction}
                    fields={{
                      id: product.id,
                      next: product.inStock ? "false" : "true",
                    }}
                    pendingLabel="Đang lưu..."
                    aria-label={
                      product.inStock
                        ? `Đánh dấu ${product.name} tạm hết hàng`
                        : `Mở bán lại ${product.name}`
                    }
                    className={`admin-btn h-10 px-4 text-[10px] tracking-[0.14em] ${
                      product.inStock
                        ? "border border-[#6d8b57]/35 bg-[#6d8b57]/10 text-[#4d6a3a] hover:border-[#6d8b57]"
                        : "admin-btn-danger"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        product.inStock ? "bg-[#6d8b57]" : "bg-wine"
                      }`}
                      aria-hidden="true"
                    />
                    {product.inStock ? "Đang bán" : "Tạm hết hàng"}
                  </ConfirmSubmit>

                  <Link
                    href={adminHref(`/san-pham/${product.id}`)}
                    className="admin-btn admin-btn-ghost h-10 px-4 text-[10px] tracking-[0.14em]"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    Sửa
                  </Link>

                  <ConfirmSubmit
                    action={deleteProductAction}
                    fields={{ id: product.id }}
                    confirmMessage={`Xoá sản phẩm "${product.name}"? Hành động này không thể hoàn tác.`}
                    pendingLabel="Đang xoá..."
                    className="admin-btn admin-btn-danger h-10 px-4 text-[10px] tracking-[0.14em]"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Xoá
                  </ConfirmSubmit>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
