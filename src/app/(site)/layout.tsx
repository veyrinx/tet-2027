import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileCta } from "@/components/order/MobileCta";
import { OrderProvider } from "@/components/order/OrderProvider";
import { FallingPetals } from "@/components/ui/FallingPetals";
import { getProducts } from "@/lib/store/products";
import { getActiveCoupons } from "@/lib/store/coupons";
import type { BankInfo } from "@/lib/store/types";

export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const [products, coupons] = await Promise.all([
    getProducts(),
    getActiveCoupons(),
  ]);
  const bank: BankInfo = {
    name: process.env.BANK_NAME?.trim() ?? "",
    accountNo: process.env.BANK_ACCOUNT_NO?.trim() ?? "",
    accountName: process.env.BANK_ACCOUNT_NAME?.trim() ?? "",
    bin: process.env.BANK_BIN?.trim() ?? "",
  };

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-burgundy focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ivory"
      >
        Bỏ qua nội dung
      </a>
      <div className="grain" aria-hidden="true" />
      <FallingPetals />
      <noscript>
        <style>{`[data-reveal]{opacity:1!important;transform:none!important;filter:none!important}`}</style>
      </noscript>
      <OrderProvider products={products} coupons={coupons} bank={bank}>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCta />
      </OrderProvider>
    </>
  );
}
