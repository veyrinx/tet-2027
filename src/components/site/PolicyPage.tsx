import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/data/site";

type PolicySection = {
  heading: string;
  body: ReactNode;
};

export function PolicyPage({
  title,
  eyebrow,
  intro,
  updatedAt,
  sections,
}: {
  title: string;
  eyebrow: string;
  intro: string;
  updatedAt: string;
  sections: PolicySection[];
}) {
  return (
    <main className="bg-ivory pb-24 pt-28 sm:pt-32">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-wine transition-colors hover:text-burgundy"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          Về trang chủ
        </Link>
        <p className="mt-8 text-[10px] font-semibold uppercase tracking-[0.28em] text-gold-deep">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-display text-4xl leading-tight text-burgundy sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink/60">{intro}</p>
        <p className="mt-2 text-xs text-ink/45">Cập nhật lần cuối: {updatedAt}</p>

        <div className="mt-10 space-y-8 rounded-3xl border border-burgundy/10 bg-white/60 p-6 sm:p-9">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-display text-2xl text-burgundy">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3 text-[15px] leading-[1.85] text-ink/70">
                {section.body}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-8 rounded-2xl border border-gold/30 bg-gold/10 p-5 text-sm leading-relaxed text-ink/70">
          Mọi câu hỏi về chính sách này, vui lòng liên hệ hotline{" "}
          <a
            href={siteConfig.contact.hotlineHref}
            className="font-semibold text-burgundy underline-offset-4 hover:underline"
          >
            {siteConfig.contact.hotlineLabel}
          </a>{" "}
          hoặc email{" "}
          <a
            href={`mailto:${siteConfig.contact.email}`}
            className="font-semibold text-burgundy underline-offset-4 hover:underline"
          >
            {siteConfig.contact.email}
          </a>
          .
        </div>
      </div>
    </main>
  );
}
