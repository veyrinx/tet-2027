import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { ProductForm } from "@/components/admin/ProductForm";
import { findProductById } from "@/lib/store/products";
import { adminHref } from "@/lib/admin-path";

export const instant = false;

export const metadata: Metadata = {
  title: "Sửa sản phẩm",
};

type EditProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function AdminEditProductPage({
  params,
}: EditProductPageProps) {
  const { id } = await params;
  const product = await findProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href={adminHref("/san-pham")}
          className="inline-flex items-center gap-2 text-xs font-medium text-ink/55 transition-colors hover:text-burgundy"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Danh sách sản phẩm
        </Link>
        <a
          href="/#bo-suu-tap"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink/55 transition-colors hover:text-burgundy"
        >
          Xem trên trang chủ
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
      <header className="mt-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
          Sản phẩm
        </p>
        <h1 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.6rem)] leading-tight text-burgundy">
          Sửa sản phẩm
        </h1>
        <p className="mt-2 break-all text-sm leading-relaxed text-ink/60">
          Mã sản phẩm: {product.id}
        </p>
      </header>
      <ProductForm mode="edit" product={product} />
    </div>
  );
}
