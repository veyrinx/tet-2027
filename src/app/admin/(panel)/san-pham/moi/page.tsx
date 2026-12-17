import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProductForm } from "@/components/admin/ProductForm";
import { adminHref } from "@/lib/admin-path";

export const instant = false;

export const metadata: Metadata = {
  title: "Thêm sản phẩm",
};

export default function AdminNewProductPage() {
  return (
    <div>
      <Link
        href={adminHref("/san-pham")}
        className="inline-flex items-center gap-2 text-xs font-medium text-ink/55 transition-colors hover:text-burgundy"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        Danh sách sản phẩm
      </Link>
      <header className="mt-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-gold-deep">
          Sản phẩm
        </p>
        <h1 className="mt-2 font-display text-[clamp(2rem,3.4vw,2.6rem)] leading-tight text-burgundy">
          Thêm sản phẩm
        </h1>
        <p className="mt-2 max-w-lg text-sm leading-relaxed text-ink/60">
          Sản phẩm mới sẽ xuất hiện ngay trên trang chủ và trong biểu mẫu đặt
          hàng sau khi lưu.
        </p>
      </header>
      <ProductForm mode="create" />
    </div>
  );
}
