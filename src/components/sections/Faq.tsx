import { Phone, Plus } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { faqs, siteConfig } from "@/data/site";

export function Faq() {
  return (
    <section
      id="hoi-dap"
      className="scroll-mt-24 border-t border-burgundy/10 bg-ivory py-20 text-ink sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal direction="down" y={18}>
            <Eyebrow>Hỏi đáp</Eyebrow>
          </Reveal>
          <Reveal delay={0.08} blur>
            <h2 className="mt-7 pb-[0.06em] pt-[0.06em] font-script text-[clamp(2.15rem,3.5vw,3rem)] leading-[1.45] text-burgundy">
              Những điều bạn cần biết{" "}
              <em className="block not-italic text-wine">trước khi đặt quà</em>
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 max-w-md text-[15px] leading-[1.85] text-ink/60">
              Giải đáp nhanh những câu hỏi thường gặp về giao nhận, thiệp thư
              pháp và đặt quà số lượng lớn cho doanh nghiệp.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 rounded-[1.5rem] border border-burgundy/10 bg-cream/70 p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-wine">
                Vẫn còn thắc mắc?
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-ink/60">
                Đội ngũ VieTure luôn sẵn sàng tư vấn để bạn chọn được món quà
                phù hợp nhất.
              </p>
              <a
                href={siteConfig.contact.hotlineHref}
                className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-burgundy/25 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-burgundy transition-colors duration-300 hover:bg-burgundy hover:text-ivory"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {siteConfig.contact.hotlineLabel}
              </a>
            </div>
          </Reveal>
        </div>

        <div className="space-y-3.5 lg:col-span-7">
          {faqs.map((faq, index) => (
            <Reveal
              key={faq.question}
              delay={index * 0.06}
              direction="right"
              x={28}
              y={0}
              blur
            >
              <details
                open={index === 0}
                className="group rounded-2xl border border-burgundy/10 bg-white/55 px-5 transition-colors duration-300 open:border-gold/45 open:bg-white/85 sm:px-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left font-display text-[1.22rem] leading-snug text-burgundy [&::-webkit-details-marker]:hidden sm:text-[1.32rem]">
                  {faq.question}
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-burgundy/15 text-burgundy transition-colors duration-300 group-open:border-gold group-open:bg-gold/15">
                    <Plus
                      className="h-4 w-4 transition-transform duration-300 group-open:rotate-45"
                      aria-hidden="true"
                    />
                  </span>
                </summary>
                <p className="max-w-2xl pb-5 pr-8 text-[14.5px] leading-[1.8] text-ink/65">
                  {faq.answer}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
