import { Suspense } from "react";
import type { Metadata } from "next";
import { OrderLookupForm } from "@/components/order/OrderLookupForm";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: `Tra cứu đơn hàng — ${siteConfig.brand} Quà Tết 2027`,
  description:
    "Tra cứu trạng thái đơn hàng quà Tết VieTure bằng mã đơn hàng và số điện thoại đặt hàng.",
  alternates: { canonical: "/tra-cuu-don" },
};

export default function OrderTrackingPage() {
  return (
    <main className="bg-ivory pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-deep">
          Hỗ trợ khách hàng
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-burgundy sm:text-5xl">
          Tra cứu đơn hàng
        </h1>
        <p className="mt-4 max-w-xl text-[15px] leading-[1.8] text-ink/60">
          Nhập mã đơn hàng bạn nhận được sau khi đặt quà và số điện thoại đã
          dùng để đặt hàng. VieTure sẽ hiển thị trạng thái xử lý và thông tin
          đơn hàng của bạn.
        </p>

        <div className="mt-8">
          <Suspense
            fallback={
              <div className="h-64 animate-pulse rounded-3xl border border-burgundy/10 bg-white/40" />
            }
          >
            <OrderLookupForm />
          </Suspense>
        </div>
      </div>
    </main>
  );
}
