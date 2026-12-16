"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { OrderButton } from "@/components/order/OrderButton";

export function MobileCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >
        document.documentElement.scrollHeight - 720;
      setVisible(window.scrollY > 520 && !nearBottom);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div
      className={`fixed inset-x-3 bottom-3 z-30 transition-all duration-500 lg:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-6 opacity-0"
      }`}
      aria-hidden={!visible}
      inert={!visible}
    >
      <div className="flex items-center justify-between gap-3 rounded-full border border-gold/35 bg-ivory/95 py-2 pl-5 pr-2 shadow-[0_18px_45px_rgba(36,23,20,0.24)] backdrop-blur-md">
        <div className="min-w-0">
          <p className="text-[8.5px] font-semibold uppercase tracking-[0.22em] text-wine/70">
            Quà Tết 2027
          </p>
          <p className="font-display text-lg leading-tight text-burgundy">
            Từ 320.000₫
          </p>
        </div>
        <OrderButton className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-burgundy px-5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-ivory transition-colors duration-300 hover:bg-wine">
          Đặt quà ngay
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </OrderButton>
      </div>
    </div>
  );
}
