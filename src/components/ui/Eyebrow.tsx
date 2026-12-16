import type { ReactNode } from "react";

type EyebrowProps = {
  children: ReactNode;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
};

export function Eyebrow({
  children,
  tone = "dark",
  align = "left",
  className = "",
}: EyebrowProps) {
  const isLight = tone === "light";
  const textColor = isLight ? "text-gold-light" : "text-wine";
  const lineColor = isLight ? "bg-gold/50" : "bg-wine/30";
  const diamondColor = isLight ? "bg-gold" : "bg-wine";

  const mark = (
    <>
      <span className={`h-px w-8 ${lineColor}`} aria-hidden="true" />
      <span
        className={`h-1 w-1 rotate-45 ${diamondColor}`}
        aria-hidden="true"
      />
    </>
  );

  return (
    <p
      className={`flex items-center gap-3 text-[10.5px] font-semibold uppercase tracking-[0.3em] ${textColor} ${
        align === "center" ? "justify-center" : ""
      } ${className}`}
    >
      {mark}
      <span>{children}</span>
      {align === "center" ? (
        <span className="flex items-center gap-3" aria-hidden="true">
          <span className={`h-1 w-1 rotate-45 ${diamondColor}`} />
          <span className={`h-px w-8 ${lineColor}`} />
        </span>
      ) : null}
    </p>
  );
}
