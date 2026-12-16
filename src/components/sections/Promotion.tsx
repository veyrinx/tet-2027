import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { OrderButton } from "@/components/order/OrderButton";
import { Blossom } from "@/components/ui/Blossom";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FloralSpray } from "@/components/ui/FloralDecor";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { btnGold } from "@/components/ui/button-styles";
import { promotion } from "@/data/site";

export function Promotion() {
  return (
    <section
      id="uu-dai"
      className="relative scroll-mt-24 overflow-hidden bg-burgundy text-ivory"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(196,154,85,0.18),transparent_58%)]" />
        <Parallax
          offset={36}
          className="pointer-events-none absolute -bottom-24 -left-24 h-[17rem] w-[17rem] sm:-bottom-28 sm:-left-28 sm:h-[30rem] sm:w-[30rem]"
        >
          <FloralSpray className="animate-drift-slow h-full w-full text-gold-light/40" />
        </Parallax>
        <Parallax
          offset={26}
          className="pointer-events-none absolute -right-12 -top-12 h-[15rem] w-[15rem] sm:h-[22rem] sm:w-[22rem]"
        >
          <FloralSpray className="animate-drift h-full w-full text-peach/45" />
        </Parallax>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      </div>

      <div className="relative mx-auto grid max-w-[1320px] items-center gap-16 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-12 lg:py-32">
        <div className="lg:col-span-6">
          <Reveal direction="down" y={18}>
            <Eyebrow tone="light">{promotion.eyebrow}</Eyebrow>
          </Reveal>

          <Reveal delay={0.08} blur>
            <h2 className="mt-8 pb-[0.06em] pt-[0.06em] font-script text-[clamp(2.35rem,4.1vw,3.7rem)] leading-[1.42]">
              <span className="block">{promotion.titleLines[0]}</span>
              <span className="block text-gold-light">
                {promotion.titleLines[1]}
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-6 max-w-xl text-[15px] leading-[1.85] text-ivory/70 sm:text-base">
              {promotion.description}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <ul className="mt-10 border-t border-ivory/10">
              {promotion.perks.map((perk, index) => (
                <li
                  key={perk.title}
                  className="flex items-baseline gap-5 border-b border-ivory/10 py-4"
                >
                  <span
                    className="w-8 shrink-0 font-editorial text-xl italic text-gold/70"
                    aria-hidden="true"
                  >
                    0{index + 1}
                  </span>
                  <span className="text-[14.5px] leading-relaxed text-ivory/75">
                    <span className="font-medium text-ivory">
                      {perk.title}
                    </span>
                    <span className="text-ivory/40"> — </span>
                    {perk.detail}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.26}>
            <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
              <OrderButton className={btnGold}>
                Mua ngay
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </OrderButton>
              <p className="flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory/50">
                <span className="h-1 w-1 rotate-45 bg-gold/70" aria-hidden="true" />
                {promotion.validUntil}
              </p>
            </div>
            <p className="mt-6 max-w-lg text-[11px] leading-relaxed text-ivory/40">
              * {promotion.disclaimer}
            </p>
          </Reveal>
        </div>

        <Reveal
          delay={0.18}
          direction="right"
          x={48}
          blur
          className="lg:col-span-6"
        >
          <Parallax offset={18} className="relative mx-auto max-w-[520px] lg:ml-auto">
            <div
              aria-hidden="true"
              className="absolute -bottom-4 -right-4 hidden h-full w-full rounded-[2rem] border border-gold/35 sm:block"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-gold/25 bg-burgundy-deep shadow-[0_34px_70px_rgba(20,4,7,0.5)]">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/images/promo-gift-boxes.jpg"
                  alt="Những hộp quà Tết màu xanh đỏ kết hợp hoa tươi trên khăn đỏ"
                  fill
                  sizes="(min-width: 1024px) 520px, 92vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/30 via-transparent to-transparent"
                />
              </div>
            </div>

            <div className="absolute -left-3 -top-8 grid h-24 w-24 -rotate-6 place-items-center rounded-full bg-ivory text-burgundy shadow-[0_16px_40px_rgba(0,0,0,0.35)] sm:-left-8 sm:h-28 sm:w-28">
              <div className="text-center">
                <p className="text-[8px] font-semibold uppercase tracking-[0.3em] text-wine">
                  Giảm
                </p>
                <p className="font-display text-[2rem] font-semibold leading-none sm:text-[2.3rem]">
                  10%
                </p>
                <p className="mt-1.5 text-[7px] font-medium uppercase tracking-[0.14em] text-ink/50">
                  đơn từ 2 triệu
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 right-5 hidden items-center gap-2.5 rounded-full border border-gold/30 bg-burgundy-deep/90 px-4 py-2.5 backdrop-blur-sm sm:flex">
              <Blossom variant="dao" className="h-4 w-4 text-peach" />
              <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-gold-light/80">
                Quà tặng kèm thiệp thư pháp
              </p>
            </div>
          </Parallax>
        </Reveal>
      </div>
    </section>
  );
}
