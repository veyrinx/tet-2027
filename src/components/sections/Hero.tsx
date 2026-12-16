import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { OrderButton } from "@/components/order/OrderButton";
import { Blossom } from "@/components/ui/Blossom";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Parallax } from "@/components/ui/Parallax";
import { Seal } from "@/components/ui/Seal";
import { btnBurgundy, btnOutlineDark } from "@/components/ui/button-styles";

const trustPoints = [
  "Tuyển chọn chỉn chu",
  "Giao đúng dịp Tết",
  "Thiệp chúc kèm quà",
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-ivory text-ink">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 -top-48 h-[46rem] w-[46rem] rounded-full bg-[radial-gradient(circle,rgba(196,154,85,0.16),transparent_62%)]" />
        <div className="absolute -left-56 top-1/3 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(122,23,30,0.07),transparent_66%)]" />
        <Blossom
          variant="dao"
          className="animate-sway absolute left-[44%] top-24 hidden h-20 w-20 text-peach/60 lg:block"
        />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>

      <p
        aria-hidden="true"
        className="absolute right-8 top-1/2 hidden -translate-y-1/2 text-[10px] font-semibold uppercase tracking-[0.5em] text-ink/30 [writing-mode:vertical-rl] xl:block"
      >
        Tết Đinh Mùi — MMXXVII
      </p>

      <div className="relative mx-auto grid max-w-[1320px] items-center gap-16 px-5 pb-20 pt-40 sm:px-8 sm:pb-24 sm:pt-44 lg:min-h-[100svh] lg:grid-cols-12 lg:gap-8 lg:pb-24 lg:pt-44">
        <div className="lg:col-span-6">
          <Eyebrow className="animate-rise">Bộ sưu tập quà Tết 2027</Eyebrow>

          <h1 className="mt-14 pb-[0.08em] pt-[0.12em] font-script text-[clamp(3.2rem,6.6vw,6rem)] leading-[1.3] text-burgundy">
            <span
              className="animate-rise block"
              style={{ animationDelay: "120ms" }}
            >
              Trao gửi
            </span>
            <span
              className="animate-rise block"
              style={{ animationDelay: "240ms" }}
            >
              yêu thương
            </span>
          </h1>

          <p
            className="animate-rise mt-7 max-w-md text-[15.5px] leading-[1.85] text-ink/65"
            style={{ animationDelay: "340ms" }}
          >
            Những tuyển tập quà Tết được chọn lọc cho mùa sum vầy — gói ghém lời
            chúc an khang, thịnh vượng gửi đến người thương.
          </p>

          <div
            className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            style={{ animationDelay: "460ms" }}
          >
            <OrderButton className={btnBurgundy}>
              Đặt quà Tết ngay
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </OrderButton>
            <a href="#bo-suu-tap" className={btnOutlineDark}>
              Khám phá bộ sưu tập
            </a>
          </div>

          <ul
            className="animate-rise mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-burgundy/10 pt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/45"
            style={{ animationDelay: "580ms" }}
          >
            {trustPoints.map((point, index) => (
              <li key={point} className="flex items-center gap-2.5">
                {index > 0 ? (
                  <span
                    className="h-1 w-1 rotate-45 bg-gold"
                    aria-hidden="true"
                  />
                ) : null}
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6">
          <div className="relative mx-auto w-full max-w-[470px]">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-t-full rounded-b-[2.5rem] border border-gold/35"
            />

            <Parallax offset={14}>
              <div className="animate-image-in relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-cream shadow-[0_40px_90px_rgba(74,13,20,0.22)]">
                <Image
                  src="/images/hero-ao-dai.jpg"
                  alt="Người phụ nữ mặc áo dài đỏ bên cành hoa đào và bộ ấm trà trong không gian Tết Việt"
                  fill
                  priority
                  sizes="(min-width: 1024px) 470px, (min-width: 640px) 60vw, 86vw"
                  className="object-cover object-[68%_center]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/55 via-transparent to-transparent"
                />
                <p className="absolute inset-x-0 bottom-20 text-center font-editorial text-xl italic text-ivory/95 drop-shadow-[0_2px_12px_rgba(46,7,11,0.65)]">
                  Hương Tết Việt
                </p>
              </div>
            </Parallax>

            <div className="animate-rise absolute -left-4 top-6 sm:-left-10 sm:top-8">
              <Seal
                id="hero-seal"
                className="animate-float-slow h-28 w-28 text-wine sm:h-32 sm:w-32"
              />
            </div>

            <div
              className="animate-rise absolute -bottom-7 left-2 flex items-center gap-3.5 rounded-[1.5rem] border border-gold/30 bg-ivory/95 py-3 pl-3 pr-5 shadow-[0_18px_40px_rgba(74,13,20,0.16)] backdrop-blur sm:-left-8"
              style={{ animationDelay: "500ms" }}
            >
              <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-[0.9rem]">
                <Image
                  src="/images/hero-gift-box.jpg"
                  alt=""
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-display text-lg leading-tight text-burgundy">
                  Quà tuyển chọn
                </p>
                <p className="mt-0.5 text-[9.5px] font-semibold uppercase tracking-[0.18em] text-ink/50">
                  Thiệp thư pháp kèm theo
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
