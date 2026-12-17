import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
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
      <div className="mt-4">
        <AdminPageHeader
          eyebrow="Sản phẩm"
          title="Thêm sản phẩm"
          description="Sản phẩm mới sẽ xuất hiện ngay trên trang chủ và trong biểu mẫu đặt hàng sau khi lưu."
        />
      </div>
      <ProductForm mode="create" />
    </div>
  );
}
