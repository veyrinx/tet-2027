import { Blossom } from "@/components/ui/Blossom";

const words = [
  "An Khang",
  "Thịnh Vượng",
  "Sum Vầy",
  "Đoàn Viên",
  "Bình An",
  "Phú Quý",
];

export function Marquee() {
  return (
    <div className="marquee relative overflow-hidden border-y border-gold/20 bg-burgundy-deep py-4 text-gold-light">
      <p className="sr-only">{words.join(", ")}.</p>
      <div aria-hidden="true" className="marquee-track flex w-max items-center">
        {[0, 1, 2, 3].map((copy) => (
          <div key={copy} className="flex items-center">
            {words.map((word, wordIndex) => {
              const isMai = wordIndex % 2 === 0;
              return (
                <span
                  key={`${copy}-${word}`}
                  className="mx-7 flex items-center gap-7"
                >
                  <span className="font-editorial text-[1.3rem] italic tracking-[0.02em] sm:text-[1.45rem]">
                    {word}
                  </span>
                  <Blossom
                    variant={isMai ? "mai" : "dao"}
                    className={`h-3.5 w-3.5 shrink-0 ${
                      isMai ? "text-gold/70" : "text-peach/80"
                    }`}
                  />
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
