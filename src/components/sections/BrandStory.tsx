import Image from "next/image";
import { Blossom } from "@/components/ui/Blossom";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { brandStory } from "@/data/site";

export function BrandStory() {
  return (
    <section
      id="cau-chuyen"
      className="relative scroll-mt-24 overflow-hidden bg-cream text-ink"
    >
      <p
        aria-hidden="true"
        className="absolute left-6 top-1/2 hidden -translate-y-1/2 text-[9.5px] font-semibold uppercase tracking-[0.45em] text-ink/30 [writing-mode:vertical-rl] xl:block"
      >
        Câu chuyện VieTure — Tết 2027
      </p>

      <div className="mx-auto grid max-w-[1320px] items-center gap-16 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:py-32">
        <Reveal direction="left" x={44} blur className="lg:col-span-6">
          <Parallax offset={18}>
            <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -left-4 -top-4 hidden h-full w-full rounded-[2rem] border border-gold/45 sm:block"
            />
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] bg-beige shadow-[0_28px_70px_rgba(36,23,20,0.2)]">
              <Image
                src="/images/story-trao-li-xi.jpg"
                alt="Bà trao phong bao lì xì đỏ cho các cháu bên cành hoa mai vàng ngày Tết"
                fill
                sizes="(min-width: 1024px) 620px, 92vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent"
              />
            </div>

            <div className="relative z-10 -mt-12 ml-4 mr-6 rounded-[1.5rem] border-t-2 border-gold bg-ivory p-6 shadow-[0_20px_44px_rgba(36,23,20,0.14)] sm:absolute sm:-bottom-10 sm:right-8 sm:ml-0 sm:mr-0 sm:max-w-[280px]">
              <Blossom
                variant="dao"
                className="animate-sway h-7 w-7 text-peach/90"
              />
              <p className="mt-4 font-editorial text-[1.35rem] italic leading-snug text-burgundy">
                {brandStory.quote}
              </p>
              <p className="mt-3 flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.22em] text-ink/45">
                <span className="h-px w-5 bg-gold" aria-hidden="true" />
                VieTure — Tết 2027
              </p>
            </div>
            </div>
          </Parallax>
        </Reveal>

        <div className="lg:col-span-6">
          <Reveal direction="down" y={18}>
            <Eyebrow>{brandStory.eyebrow}</Eyebrow>
          </Reveal>

          <Reveal delay={0.08} blur>
            <h2 className="mt-7 pb-[0.06em] pt-[0.06em] font-script text-[clamp(2.2rem,3.9vw,3.45rem)] leading-[1.45]">
              <span className="block text-burgundy">
                {brandStory.titleLines[0]}
              </span>
              <span className="block text-wine">
                {brandStory.titleLines[1]}
              </span>
            </h2>
          </Reveal>

          {brandStory.paragraphs.map((paragraph, index) => (
            <Reveal key={paragraph.slice(0, 24)} delay={0.14 + index * 0.06}>
              <p
                className={`mt-6 text-[15.5px] leading-[1.9] text-ink/70 ${
                  index === 0 ? "dropcap" : ""
                }`}
              >
                {paragraph}
              </p>
            </Reveal>
          ))}

          <Reveal delay={0.28}>
            <div className="mt-9 flex items-center gap-4">
              <span className="h-px w-10 bg-gold" aria-hidden="true" />
              <p className="font-editorial text-[1.45rem] italic leading-snug text-burgundy sm:text-[1.55rem]">
                {brandStory.signature}
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
