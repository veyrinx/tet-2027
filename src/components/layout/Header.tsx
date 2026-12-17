"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Mail, Menu, Phone, X } from "lucide-react";
import { OrderButton } from "@/components/order/OrderButton";
import { Blossom } from "@/components/ui/Blossom";
import { Logo } from "@/components/ui/Logo";
import { btnGold } from "@/components/ui/button-styles";
import { siteConfig } from "@/data/site";

export function Header() {
  const pathname = usePathname();
  const homeHref = (href: string) =>
    href.startsWith("#") && pathname !== "/" ? `/${href}` : href;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const { scrollY, innerHeight } = window;
      setScrolled(scrollY > 24);
      if (progressRef.current) {
        const max = document.documentElement.scrollHeight - innerHeight;
        const progress = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
        progressRef.current.style.transform = `scaleX(${progress})`;
      }
    };
    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) {
        cancelAnimationFrame(frame);
      }
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const onBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);
    mediaQuery.addEventListener("change", onBreakpointChange);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      mediaQuery.removeEventListener("change", onBreakpointChange);
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const isSolid = scrolled || menuOpen;
  const showAnnouncement = !scrolled && !menuOpen;

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-50">
        <div
          className={`overflow-hidden bg-burgundy-deep transition-[height] duration-500 ${
            showAnnouncement ? "h-9" : "h-0"
          }`}
        >
          <div className="mx-auto flex h-9 max-w-[1320px] items-center justify-between gap-6 px-5 text-[9.5px] font-medium uppercase tracking-[0.26em] text-gold-light/90 sm:px-8">
            <p className="hidden items-center gap-2.5 sm:flex">
              <span className="h-1 w-1 rotate-45 bg-gold" aria-hidden="true" />
              Tết Đinh Mùi 2027
            </p>
            <p className="flex flex-1 items-center justify-center gap-2.5 sm:flex-none">
              <span
                className="hidden h-1 w-1 rotate-45 bg-gold/70 sm:block"
                aria-hidden="true"
              />
              Tặng thiệp thư pháp cho mọi đơn quà Tết
              <span
                className="hidden h-1 w-1 rotate-45 bg-gold/70 sm:block"
                aria-hidden="true"
              />
            </p>
            <a
              href={siteConfig.contact.hotlineHref}
              className="hidden items-center gap-2 transition-colors hover:text-ivory sm:flex"
            >
              <Phone className="h-3 w-3 text-gold" aria-hidden="true" />
              {siteConfig.contact.hotlineLabel}
            </a>
          </div>
        </div>

        <header
          className={`relative border-b transition-[background-color,border-color,backdrop-filter,box-shadow] duration-500 ${
            isSolid
              ? "border-gold/20 bg-ivory/92 shadow-[0_10px_30px_rgba(36,23,20,0.07)] backdrop-blur-md"
              : "border-transparent bg-transparent"
          }`}
        >
          <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-8">
            <a
              href={pathname === "/" ? "#top" : "/"}
              aria-label="VieTure — về đầu trang"
              className="rounded-full"
            >
              <Logo tone="dark" size="sm" />
            </a>

            <nav aria-label="Điều hướng chính" className="hidden lg:block">
              <ul className="flex items-center gap-7">
                {siteConfig.nav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={homeHref(item.href)}
                      className="group relative inline-block py-2 text-[10.5px] font-semibold uppercase tracking-[0.24em] text-ink/70 transition-colors hover:text-burgundy"
                    >
                      {item.label}
                      <span
                        className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="hidden items-center gap-5 lg:flex">
              <a
                href={siteConfig.contact.hotlineHref}
                className="hidden items-center gap-2 text-[11px] font-medium tracking-[0.08em] text-ink/60 transition-colors hover:text-burgundy xl:flex"
              >
                <Phone className="h-3.5 w-3.5 text-wine" aria-hidden="true" />
                {siteConfig.contact.hotlineLabel}
              </a>
              <OrderButton className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-burgundy px-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory transition-colors duration-300 hover:bg-wine">
                Đặt quà Tết
              </OrderButton>
            </div>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-wine hover:text-wine lg:hidden"
              aria-label={menuOpen ? "Đóng menu" : "Mở menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>

          <span
            ref={progressRef}
            aria-hidden="true"
            style={{ transform: "scaleX(0)" }}
            className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-gradient-to-r from-gold-deep via-gold to-wine"
          />
        </header>
      </div>

      {menuOpen ? (
          <div
            id="mobile-menu"
            className="animate-menu-in fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto overscroll-contain bg-burgundy-deep px-6 pb-12 pt-10 sm:px-8 lg:hidden"
          >
            <p className="flex items-center gap-3 text-[9.5px] font-semibold uppercase tracking-[0.3em] text-gold/80">
              <span className="h-px w-7 bg-gold/50" aria-hidden="true" />
              Menu
            </p>

            <nav aria-label="Điều hướng di động" className="mt-5">
              <ul className="divide-y divide-ivory/10 border-y border-ivory/10">
                {siteConfig.nav.map((item, index) => (
                  <li key={item.href}>
                    <a
                      href={homeHref(item.href)}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-baseline justify-between gap-4 py-5"
                    >
                      <span className="font-sans text-lg font-medium text-ivory transition-colors group-hover:text-gold-light">
                        {item.label}
                      </span>
                      <span
                        className="font-editorial text-sm italic text-gold/60"
                        aria-hidden="true"
                      >
                        0{index + 1}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-9">
              <OrderButton
                onClick={() => setMenuOpen(false)}
                className={`${btnGold} h-13 w-full`}
              >
                Đặt quà Tết ngay
              </OrderButton>

              <div className="mt-8 flex flex-col gap-4 border-t border-ivory/10 pt-6 text-sm text-ivory/65">
                <a
                  href={siteConfig.contact.hotlineHref}
                  className="inline-flex items-center gap-3 transition-colors hover:text-gold-light"
                >
                  <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                  Hotline: {siteConfig.contact.hotlineLabel}
                </a>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="inline-flex items-center gap-3 transition-colors hover:text-gold-light"
                >
                  <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                  {siteConfig.contact.email}
                </a>
                <p className="flex items-center gap-3 pt-2 text-[11px] uppercase tracking-[0.2em] text-ivory/35">
                  <Blossom className="h-4 w-4 text-gold-light/70" />
                  Tết Đinh Mùi — VieTure 2027
                </p>
              </div>
            </div>
          </div>
        ) : null}
    </>
  );
}
