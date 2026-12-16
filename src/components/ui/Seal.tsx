import { Blossom } from "@/components/ui/Blossom";

type SealProps = {
  id: string;
  className?: string;
  text?: string;
};

export function Seal({
  id,
  className = "",
  text = "VIETURE • TẾT ĐINH MÙI • 2027 • ",
}: SealProps) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none inline-block ${className}`}
    >
      <span className="relative block h-full w-full">
        <svg viewBox="0 0 120 120" className="h-full w-full" fill="none">
          <defs>
            <path
              id={id}
              d="M 60,60 m -45,0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"
            />
          </defs>
          <circle
            cx="60"
            cy="60"
            r="58"
            stroke="currentColor"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <circle
            cx="60"
            cy="60"
            r="33"
            stroke="currentColor"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
          <g className="seal-spin">
            <text
              fill="currentColor"
              fontSize="9.5"
              fontWeight="600"
              letterSpacing="2.9"
              style={{ textTransform: "uppercase" }}
            >
              <textPath href={`#${id}`}>{text}</textPath>
            </text>
          </g>
        </svg>
        <span className="absolute inset-0 grid place-items-center">
          <Blossom className="h-[26%] w-[26%]" />
        </span>
      </span>
    </span>
  );
}
