import type { ReactNode } from "react";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileCta } from "@/components/order/MobileCta";
import { OrderProvider } from "@/components/order/OrderProvider";
import { FallingPetals } from "@/components/ui/FallingPetals";
import { getProducts } from "@/lib/store/products";

export default async function SiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  const products = await getProducts();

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
        <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      <OrderProvider products={products}>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileCta />
      </OrderProvider>
    </>
  );
}
