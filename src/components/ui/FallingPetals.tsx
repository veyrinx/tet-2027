import type { CSSProperties } from "react";

type PetalVariant = "mai" | "dao";

type PetalConfig = {
  id: number;
  variant: PetalVariant;
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
  flutterDuration: number;
  flutterDelay: number;
  blur: number;
};

function createRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function buildPetals(count: number): PetalConfig[] {
  const random = createRandom(20270128);
  return Array.from({ length: count }, (_, id) => {
    const variant: PetalVariant = random() > 0.48 ? "dao" : "mai";
    const near = random();
    const size = 12.5 + near * 16;
    return {
      id,
      variant,
      left: +(random() * 100).toFixed(2),
      size: +size.toFixed(1),
      duration: +(17 + (1 - near) * 9 + random() * 5).toFixed(1),
      delay: -+(random() * 30).toFixed(1),
      drift: Math.round((random() - 0.5) * 190),
      opacity: +(near < 0.24 ? 0.3 + near : 0.44 + near * 0.28).toFixed(2),
      flutterDuration: +(2.6 + (1 - near) * 2 + random() * 1.5).toFixed(1),
      flutterDelay: -+(random() * 5).toFixed(1),
      blur: near < 0.24 ? +((0.24 - near) * 8 + 0.35).toFixed(2) : 0,
    };
  });
}

const PETALS = buildPetals(24);

type PetalStyle = CSSProperties & {
  "--petal-drift": string;
  "--petal-opacity": number;
};

function PetalShape({ variant }: { variant: PetalVariant }) {
  if (variant === "dao") {
    return (
      <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
        <path
          d="M12 23C10.4 21.6 5 17.2 4.4 12.2C3.8 8.1 6.4 4 10.4 2.4C11.1 2.1 11.7 2.4 12 3.2C12.3 2.4 12.9 2.1 13.6 2.4C17.6 4 20.2 8.1 19.6 12.2C19 17.2 13.6 21.6 12 23Z"
          fill="url(#petal-dao-fill)"
          stroke="#ffeef0"
          strokeOpacity="0.34"
          strokeWidth="0.35"
        />
        <path
          d="M12 21.8C11.5 16.6 11.7 9.8 12 4.8"
          stroke="#fff0f1"
          strokeWidth="0.8"
          strokeLinecap="round"
          strokeOpacity="0.72"
          fill="none"
        />
        <path
          d="M11.8 17.2C10 15.8 8.7 13.8 8 11.2M12.2 17.2C14 15.8 15.3 13.8 16 11.2"
          stroke="#b94d66"
          strokeWidth="0.5"
          strokeLinecap="round"
          strokeOpacity="0.5"
          fill="none"
        />
        <path
          d="M13.8 5.6C15.6 6.7 16.8 8.5 17.2 10.6"
          stroke="#ffe6e9"
          strokeWidth="0.65"
          strokeLinecap="round"
          strokeOpacity="0.6"
          fill="none"
        />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <path
        d="M12 23C10 21.4 5.4 17.4 4.9 12.4C4.4 8 7.1 3.9 10.9 2.2C11.5 1.9 11.8 2.4 12 3C12.2 2.4 12.5 1.9 13.1 2.2C16.9 3.9 19.6 8 19.1 12.4C18.6 17.4 14 21.4 12 23Z"
        fill="url(#petal-mai-fill)"
        stroke="#fff6dd"
        strokeOpacity="0.38"
        strokeWidth="0.35"
      />
      <path
        d="M12 21.8C11.5 16.4 11.7 9.6 12 4.8"
        stroke="#fff3cf"
        strokeWidth="0.8"
        strokeLinecap="round"
        strokeOpacity="0.78"
        fill="none"
      />
      <path
        d="M11.7 17C9.8 15.5 8.5 13.4 7.9 10.9M12.3 17C14.2 15.5 15.5 13.4 16.1 10.9"
        stroke="#a96c1f"
        strokeWidth="0.5"
        strokeLinecap="round"
        strokeOpacity="0.5"
        fill="none"
      />
      <path
        d="M13.8 5.6C15.7 6.7 17 8.6 17.4 10.8"
        stroke="#fff4d6"
        strokeWidth="0.65"
        strokeLinecap="round"
        strokeOpacity="0.68"
        fill="none"
      />
    </svg>
  );
}

export function FallingPetals() {
  return (
    <div
      aria-hidden="true"
      className="petal-field pointer-events-none fixed inset-0 z-[15] overflow-hidden select-none"
    >
      <svg
        width="0"
        height="0"
        className="absolute"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient
            id="petal-mai-fill"
            x1="12"
            y1="2"
            x2="12"
            y2="23"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#f8dc9b" />
            <stop offset="0.55" stopColor="#e4ac4a" />
            <stop offset="1" stopColor="#bf8229" />
          </linearGradient>
          <linearGradient
            id="petal-dao-fill"
            x1="12"
            y1="2"
            x2="12"
            y2="23"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#f7c7cf" />
            <stop offset="0.5" stopColor="#e68fa0" />
            <stop offset="1" stopColor="#c95c74" />
          </linearGradient>
        </defs>
      </svg>

      {PETALS.map((petal) => {
        const outerStyle: PetalStyle = {
          left: `${petal.left}%`,
          width: `${petal.size}px`,
          height: `${petal.size}px`,
          animationDuration: `${petal.duration}s`,
          animationDelay: `${petal.delay}s`,
          "--petal-drift": `${petal.drift}px`,
          "--petal-opacity": petal.opacity,
          filter: petal.blur > 0 ? `blur(${petal.blur}px)` : undefined,
        };

        return (
          <span key={petal.id} className="petal-fall" style={outerStyle}>
            <span
              className="petal-flutter block h-full w-full"
              style={{
                animationDuration: `${petal.flutterDuration}s`,
                animationDelay: `${petal.flutterDelay}s`,
              }}
            >
              <PetalShape variant={petal.variant} />
            </span>
          </span>
        );
      })}
    </div>
  );
}
