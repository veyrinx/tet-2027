import { Quote, Star } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FloralSpray } from "@/components/ui/FloralDecor";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { stats, testimonials } from "@/data/site";

export function Testimonials() {
  return (
    <section
      id="danh-gia"
      className="relative scroll-mt-24 overflow-hidden bg-cream py-20 text-ink sm:py-24 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-0 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(196,154,85,0.14),transparent_65%)]" />
        <Parallax
          offset={28}
          className="pointer-events-none absolute -bottom-16 -left-16 h-[16rem] w-[16rem] sm:h-[22rem] sm:w-[22rem]"
        >
          <FloralSpray className="animate-drift-slow h-full w-full text-peach/55" />
        </Parallax>
        <Parallax
          offset={20}
          className="pointer-events-none absolute -right-20 -top-20 h-[14rem] w-[14rem] sm:-right-16 sm:-top-16 sm:h-[20rem] sm:w-[20rem]"
        >
          <FloralSpray className="animate-drift h-full w-full text-gold/45" />
        </Parallax>
      </div>

      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal direction="down" y={18}>
            <Eyebrow align="center">Khách hàng nói gì</Eyebrow>
          </Reveal>
          <Reveal delay={0.08} blur>
            <h2 className="mt-7 pb-[0.06em] pt-[0.06em] font-script text-[clamp(2.2rem,3.6vw,3rem)] leading-[1.45] text-burgundy">
              Niềm tin gửi trọn{" "}
              <em className="block not-italic text-wine">mùa sum vầy</em>
            </h2>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal
              key={testimonial.name}
              delay={index * 0.1}
              y={32}
              blur
              className="h-full"
            >
              <figure className="flex h-full flex-col rounded-[1.75rem] border border-burgundy/10 bg-ivory p-7 shadow-[0_12px_36px_rgba(74,13,20,0.05)] transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/45 hover:shadow-[0_26px_55px_rgba(74,13,20,0.11)]">
                <div className="flex items-center justify-between">
                  <div
                    className="flex items-center gap-1"
                    aria-label="Đánh giá 5 trên 5 sao"
                  >
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className="h-3.5 w-3.5 fill-gold text-gold"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <Quote
                    className="h-7 w-7 text-gold/35"
                    aria-hidden="true"
                  />
                </div>

                <blockquote className="mt-5 flex-1 font-editorial text-[1.22rem] italic leading-[1.55] text-ink/85">
                  “{testimonial.quote}”
                </blockquote>

                <figcaption className="mt-6 flex items-center gap-3.5 border-t border-burgundy/10 pt-5">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-burgundy font-display text-sm font-semibold text-gold-light">
                    {testimonial.initials}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-burgundy">
                      {testimonial.name}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-ink/50">
                      {testimonial.detail} · {testimonial.product}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14} blur>
          <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 rounded-[1.75rem] border border-burgundy/10 bg-ivory px-6 py-8 shadow-[0_12px_36px_rgba(74,13,20,0.05)] sm:px-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-[2.4rem] font-semibold leading-none text-burgundy">
                  {stat.value}
                </dd>
                <dd className="mt-2.5 text-[9.5px] font-semibold uppercase tracking-[0.2em] text-ink/50">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <p className="mt-6 text-center text-[11px] leading-relaxed text-ink/40">
          * Đánh giá và số liệu minh hoạ theo dữ liệu mẫu của landing page.
        </p>
      </div>
    </section>
  );
}
