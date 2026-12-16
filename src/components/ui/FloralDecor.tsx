const PETAL_ANGLES = [0, 72, 144, 216, 288];
const MAI_STAMENS = Array.from({ length: 10 }, (_, index) => index * 36);
const DAO_STAMENS = Array.from({ length: 8 }, (_, index) => index * 45 + 22.5);

const MAI_PETAL =
  "M24 19.4C18.9 19.4 16.3 15.5 17.2 11.3C18 7 20.9 4.6 24 4.6C27.1 4.6 30 7 30.8 11.3C31.7 15.5 29.1 19.4 24 19.4Z";
const DAO_PETAL =
  "M24 20.2C20 18.8 16.9 15 17.8 10.6C18.6 6.6 21.3 4.6 24 2.6C26.7 4.6 29.4 6.6 30.2 10.6C31.1 15 28 18.8 24 20.2Z";
const LEAF =
  "M0 0C10 -9 26 -11 38 -2C28 8 12 8 0 0Z";
const LOOSE_PETAL =
  "M0 0C6 -7 15 -7 19 0C15 7 6 7 0 0Z";

type FlowerProps = {
  x: number;
  y: number;
  scale: number;
  rotation?: number;
  variant?: "mai" | "dao";
};

function Flower({
  x,
  y,
  scale,
  rotation = 0,
  variant = "mai",
}: FlowerProps) {
  const petal = variant === "dao" ? DAO_PETAL : MAI_PETAL;
  const vein =
    variant === "dao"
      ? "M24 19.2C23.6 15.4 23.8 11.4 24 7"
      : "M24 18.4C24 15.4 24.1 12.6 24 9.8";
  const stamens = variant === "dao" ? DAO_STAMENS : MAI_STAMENS;
  const stamenEnd = variant === "dao" ? 16.4 : 17.5;
  const stamenDot = variant === "dao" ? 15.7 : 16.9;
  const dotRadius = variant === "dao" ? 1.05 : 0.95;

  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale}) translate(-24 -24)`}
    >
      {PETAL_ANGLES.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 24 24)`}>
          <path
            d={petal}
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            d={vein}
            fill="none"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="0.9"
            vectorEffect="non-scaling-stroke"
          />
        </g>
      ))}
      {stamens.map((angle) => (
        <g key={angle} transform={`rotate(${angle} 24 24)`}>
          <line
            x1="24"
            y1="22.2"
            x2="24"
            y2={stamenEnd}
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
          <circle cx="24" cy={stamenDot} r={dotRadius} fill="currentColor" />
        </g>
      ))}
      <circle cx="24" cy="24" r="2" fill="currentColor" />
    </g>
  );
}

function Leaf({
  x,
  y,
  rotation = 0,
  scale = 1,
  flip = false,
}: {
  x: number;
  y: number;
  rotation?: number;
  scale?: number;
  flip?: boolean;
}) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotation}) scale(${flip ? -scale : scale} ${scale})`}
    >
      <path
        d={LEAF}
        fill="currentColor"
        fillOpacity="0.08"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M3 0C12 -1 24 -2 35 -2"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.45"
        strokeWidth="0.85"
        vectorEffect="non-scaling-stroke"
      />
    </g>
  );
}

function LoosePetal({
  x,
  y,
  rotation = 0,
  scale = 1,
}: {
  x: number;
  y: number;
  rotation?: number;
  scale?: number;
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
      <path
        d={LOOSE_PETAL}
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.05"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
      <path
        d="M2 0C7 -0.6 12 -0.6 17 0"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.4"
        strokeWidth="0.8"
        vectorEffect="non-scaling-stroke"
      />
    </g>
  );
}

export function FloralSpray({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 300"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g stroke="currentColor" strokeLinecap="round" fill="none">
        <path
          d="M14 288C66 262 106 236 136 196C166 156 198 118 246 82"
          strokeWidth="1.5"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M136 196C166 200 198 186 224 160"
          strokeWidth="1.1"
          strokeOpacity="0.8"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M198 118C180 102 166 82 160 60"
          strokeWidth="1.1"
          strokeOpacity="0.8"
          vectorEffect="non-scaling-stroke"
        />
      </g>

      <Leaf x={58} y={252} rotation={-78} scale={0.95} />
      <Leaf x={92} y={232} rotation={8} scale={1} />
      <Leaf x={148} y={184} rotation={-108} scale={0.85} flip />
      <Leaf x={192} y={128} rotation={-22} scale={0.9} />
      <Leaf x={238} y={100} rotation={-128} scale={0.72} flip />

      <Flower x={136} y={196} scale={1.55} rotation={6} variant="mai" />
      <Flower x={246} y={82} scale={1.25} rotation={-16} variant="dao" />
      <Flower x={198} y={116} scale={0.88} rotation={18} variant="mai" />

      <g transform="translate(160 60)">
        <path
          d="M0 4C-5 -1 -5 -8 0 -12C5 -8 5 -1 0 4Z"
          fill="currentColor"
          fillOpacity="0.14"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M-3 5C-9 1 -12 -4 -11 -9M3 5C9 1 12 -4 11 -9"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.8"
          vectorEffect="non-scaling-stroke"
        />
        <circle cx="0" cy="5" r="2" fill="currentColor" />
      </g>

      <LoosePetal x={78} y={140} rotation={32} scale={0.95} />
      <LoosePetal x={232} y={196} rotation={-48} scale={0.85} />
      <LoosePetal x={124} y={72} rotation={16} scale={0.7} />
      <LoosePetal x={268} y={156} rotation={-24} scale={0.62} />
    </svg>
  );
}
