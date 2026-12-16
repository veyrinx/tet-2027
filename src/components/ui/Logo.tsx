import { Blossom } from "@/components/ui/Blossom";

type LogoProps = {
  tone?: "light" | "dark";
  size?: "default" | "sm";
  className?: string;
};

export function Logo({
  tone = "light",
  size = "default",
  className = "",
}: LogoProps) {
  const isLight = tone === "light";
  const isSmall = size === "sm";

  return (
    <span
      className={`inline-flex items-center ${isSmall ? "gap-2.5" : "gap-3"} ${className}`}
    >
      <span
        className={`grid shrink-0 place-items-center rounded-full border ${
          isSmall ? "h-9 w-9" : "h-10 w-10"
        } ${
          isLight
            ? "border-gold/45 text-gold-light"
            : "border-wine/30 text-wine"
        }`}
      >
        <Blossom
          className={isSmall ? "h-[1.15rem] w-[1.15rem]" : "h-[1.3rem] w-[1.3rem]"}
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold leading-[0.9] tracking-[0.015em] ${
            isSmall ? "text-[1.5rem]" : "text-[1.75rem]"
          } ${isLight ? "text-ivory" : "text-burgundy"}`}
        >
          VieTure
        </span>
        <span
          className={`font-semibold uppercase tracking-[0.44em] ${
            isSmall ? "mt-0.5 text-[0.45rem]" : "mt-1 text-[0.5rem]"
          } ${isLight ? "text-gold-light/85" : "text-wine"}`}
        >
          Tết 2027
        </span>
      </span>
    </span>
  );
}
