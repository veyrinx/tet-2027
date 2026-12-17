import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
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
      <div className="mt-4">
        <AdminPageHeader
          eyebrow="Sản phẩm"
          title="Sửa sản phẩm"
          description={<span className="break-all">Mã sản phẩm: {product.id}</span>}
        />
      </div>
      <ProductForm mode="edit" product={product} />
    </div>
  );
}
