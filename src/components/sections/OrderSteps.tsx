import { Gift, PenLine, Truck } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const steps = [
  {
    title: "Chọn món quà",
    description:
      "Duyệt bộ sưu tập và chọn tuyển tập phù hợp với người nhận và lời chúc bạn muốn gửi trao.",
    icon: Gift,
  },
  {
    title: "Gửi lời chúc",
    description:
      "Điền thông tin người nhận cùng lời nhắn — VieTure viết thiệp thư pháp kèm theo mỗi món quà.",
    icon: PenLine,
  },
  {
    title: "Trao tận tay",
    description:
      "VieTure xác nhận qua điện thoại và giao quà đúng hẹn, chỉn chu đến tận tay người nhận.",
    icon: Truck,
  },
];

export function OrderSteps() {
  return (
    <section
      id="cach-dat"
      className="scroll-mt-24 border-t border-burgundy/10 bg-ivory py-20 text-ink sm:py-24"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <Reveal direction="down" y={18}>
            <Eyebrow align="center">Đặt quà dễ dàng</Eyebrow>
          </Reveal>
          <Reveal delay={0.08} blur>
            <h2 className="mt-7 pb-[0.06em] pt-[0.06em] font-script text-[clamp(2.2rem,3.6vw,3rem)] leading-[1.45] text-burgundy">
              Ba bước, trọn vẹn{" "}
              <em className="block not-italic text-wine">một món quà</em>
            </h2>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 sm:grid-cols-3 sm:gap-8 lg:mt-16">
          {steps.map((step, index) => (
            <Reveal
              key={step.title}
              delay={index * 0.1}
              y={32}
              blur
              className="h-full"
            >
              <div className="group h-full rounded-[1.75rem] border border-burgundy/10 bg-white/50 p-7 shadow-[0_10px_30px_rgba(74,13,20,0.04)] transition-all duration-500 hover:-translate-y-1.5 hover:border-gold/45 hover:shadow-[0_24px_50px_rgba(74,13,20,0.1)]">
                <div className="flex items-center justify-between">
                  <span className="font-editorial text-[2.6rem] italic leading-none text-gold/60">
                    0{index + 1}
                  </span>
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-burgundy/15 text-burgundy transition-colors duration-300 group-hover:border-burgundy group-hover:bg-burgundy group-hover:text-gold-light">
                    <step.icon
                      className="h-5 w-5"
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />
                  </span>
                </div>
                <h3 className="mt-6 font-display text-[1.6rem] leading-tight text-ink">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.8] text-ink/60">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
