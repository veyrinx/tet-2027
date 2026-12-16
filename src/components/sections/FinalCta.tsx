import { ArrowRight, Phone } from "lucide-react";
import { OrderButton } from "@/components/order/OrderButton";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FloralSpray } from "@/components/ui/FloralDecor";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { Seal } from "@/components/ui/Seal";
import { btnGold } from "@/components/ui/button-styles";
import { siteConfig } from "@/data/site";

export function FinalCta() {
  return (
    <section
      id="lien-he"
      className="relative scroll-mt-24 overflow-hidden bg-burgundy-deep text-ivory"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[40rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse,rgba(196,154,85,0.16),transparent_62%)]" />
        <Seal
          id="cta-seal"
          className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 text-gold opacity-[0.08]"
        />
        <Parallax
          offset={30}
          className="pointer-events-none absolute -bottom-16 -left-16 h-[17rem] w-[17rem] sm:h-[24rem] sm:w-[24rem]"
        >
          <FloralSpray className="animate-drift-slow h-full w-full text-gold-light/40" />
        </Parallax>
        <Parallax
          offset={22}
          className="pointer-events-none absolute -right-10 -top-12 h-[14rem] w-[14rem] sm:h-[20rem] sm:w-[20rem]"
        >
          <FloralSpray className="animate-drift h-full w-full text-peach/45" />
        </Parallax>
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-[860px] px-5 py-24 text-center sm:px-8 sm:py-32">
        <Reveal direction="down" y={18}>
          <Eyebrow tone="light" align="center">
            Trao gửi yêu thương
          </Eyebrow>
        </Reveal>

        <Reveal delay={0.08} blur>
          <h2 className="mt-8 pb-[0.06em] pt-[0.06em] font-script text-[clamp(2.35rem,4.1vw,3.6rem)] leading-[1.42]">
            <span className="block">Tết này, trao gửi</span>
            <span className="block text-gold-light">trọn vẹn yêu thương</span>
          </h2>
        </Reveal>

        <Reveal delay={0.14}>
          <p className="mx-auto mt-6 max-w-xl text-[15px] leading-[1.85] text-ivory/70 sm:text-base">
            Để VieTure đồng hành cùng bạn trong việc gửi trao những lời chúc an
            khang, thịnh vượng đến những người thương yêu.
          </p>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-col items-center gap-6">
            <OrderButton className={btnGold}>
              Đặt quà Tết ngay
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </OrderButton>

            <p className="flex items-center gap-3 text-sm text-ivory/55">
              <span className="h-1 w-1 rotate-45 bg-gold/60" aria-hidden="true" />
              Hoặc gọi trực tiếp
              <a
                href={siteConfig.contact.hotlineHref}
                className="inline-flex items-center gap-1.5 font-medium text-gold-light underline decoration-gold/40 underline-offset-4 transition-colors hover:decoration-gold"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {siteConfig.contact.hotlineLabel}
              </a>
              <span className="h-1 w-1 rotate-45 bg-gold/60" aria-hidden="true" />
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
