import Link from "next/link";
import { ChevronDown, Mail, Phone } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/data/site";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M13.6 21v-7.6h2.6l.4-3h-3V8.7c0-.9.3-1.5 1.6-1.5h1.5V4.5c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2h-2.6v3h2.6V21h3.1Z" />
    </svg>
  );
}

export function Footer() {
  const { contact, shippingPolicy, footerBlurb, sampleNotice, copyrightHolder, nav } =
    siteConfig;

  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-burgundy-deep text-ivory/70">
      <div className="mx-auto max-w-[1320px] px-5 pt-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-4">
            <Link
              href="/#top"
              aria-label="VieTure — về đầu trang"
              className="inline-block rounded-full"
            >
              <Logo />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-[1.8] text-ivory/55">
              {footerBlurb}
            </p>
            <a
              href={contact.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-3 text-sm text-ivory/70 transition-colors hover:text-gold-light"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/25">
                <FacebookIcon className="h-4 w-4" />
              </span>
              Facebook VieTure
            </a>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">
              Khám phá
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href.startsWith("#") ? `/${item.href}` : item.href}
                    className="text-ivory/70 transition-colors hover:text-gold-light"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">
              Liên hệ
            </h2>
            <ul className="mt-5 space-y-4 text-sm">
              <li>
                <a
                  href={contact.hotlineHref}
                  className="group flex items-start gap-3 transition-colors"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-ivory/40">
                      Hotline
                    </span>
                    <span className="text-ivory/85 transition-colors group-hover:text-gold-light">
                      {contact.hotlineLabel}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contact.email}`}
                  className="group flex items-start gap-3 transition-colors"
                >
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="block text-[10px] uppercase tracking-[0.18em] text-ivory/40">
                      Email
                    </span>
                    <span className="text-ivory/85 transition-colors group-hover:text-gold-light">
                      {contact.email}
                    </span>
                  </span>
                </a>
              </li>
              <li className="text-[13px] leading-relaxed text-ivory/45">
                {contact.serviceArea}
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-light">
              Hỗ trợ khách hàng
            </h2>
            <details className="group mt-5 border-b border-gold/12 pb-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm text-ivory/85 transition-colors hover:text-gold-light [&::-webkit-details-marker]:hidden">
                {shippingPolicy.title}
                <ChevronDown
                  className="h-4 w-4 shrink-0 text-gold transition-transform duration-300 group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <ul className="mt-4 space-y-2.5 text-[13px] leading-relaxed text-ivory/55">
                {shippingPolicy.items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      className="mt-[9px] h-1 w-1 shrink-0 rotate-45 bg-gold/70"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[12px] text-ivory/55">
          <Link href="/tra-cuu-don" className="transition-colors hover:text-gold-light">
            Tra cứu đơn hàng
          </Link>
          <Link href="/chinh-sach-giao-hang" className="transition-colors hover:text-gold-light">
            Chính sách giao hàng
          </Link>
          <Link href="/chinh-sach-bao-mat" className="transition-colors hover:text-gold-light">
            Chính sách bảo mật
          </Link>
          <Link href="/dieu-khoan" className="transition-colors hover:text-gold-light">
            Điều khoản sử dụng
          </Link>
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-gold/10 pt-6 text-xs text-ivory/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2027 {copyrightHolder}. Bảo lưu mọi quyền.</p>
          <p className="max-w-xl text-[11px] leading-relaxed sm:text-right">
            {sampleNotice}
          </p>
        </div>
      </div>
    </footer>
  );
}
