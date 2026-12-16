type BlossomProps = {
  className?: string;
  variant?: "mai" | "dao";
};

const PETAL_ANGLES = [0, 72, 144, 216, 288];
const MAI_STAMENS = Array.from({ length: 10 }, (_, index) => index * 36);
const DAO_STAMENS = Array.from({ length: 8 }, (_, index) => index * 45 + 22.5);

export function Mai({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round">
        {PETAL_ANGLES.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 24 24)`}>
            <path
              d="M24 19.4C18.9 19.4 16.3 15.5 17.2 11.3C18 7 20.9 4.6 24 4.6C27.1 4.6 30 7 30.8 11.3C31.7 15.5 29.1 19.4 24 19.4Z"
              fill="currentColor"
              fillOpacity="0.1"
            />
            <path
              d="M24 18.4C24 15.4 24.1 12.6 24 9.8"
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />
          </g>
        ))}
      </g>
      <g stroke="currentColor" strokeWidth="0.9" strokeLinecap="round">
        {MAI_STAMENS.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 24 24)`}>
            <line x1="24" y1="22.2" x2="24" y2="17.5" />
            <circle
              cx="24"
              cy="16.9"
              r="0.95"
              fill="currentColor"
              stroke="none"
            />
          </g>
        ))}
      </g>
      <circle cx="24" cy="24" r="1.9" fill="currentColor" />
    </svg>
  );
}

export function Dao({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round">
        {PETAL_ANGLES.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 24 24)`}>
            <path
              d="M24 20.2C20 18.8 16.9 15 17.8 10.6C18.6 6.6 21.3 4.6 24 2.6C26.7 4.6 29.4 6.6 30.2 10.6C31.1 15 28 18.8 24 20.2Z"
              fill="currentColor"
              fillOpacity="0.12"
            />
            <path
              d="M24 19.2C23.6 15.4 23.8 11.4 24 7"
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />
          </g>
        ))}
      </g>
      <g stroke="currentColor" strokeWidth="0.9" strokeLinecap="round">
        {DAO_STAMENS.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 24 24)`}>
            <line x1="24" y1="22.8" x2="24" y2="16.4" />
            <circle
              cx="24"
              cy="15.7"
              r="1.05"
              fill="currentColor"
              stroke="none"
            />
          </g>
        ))}
      </g>
      <circle cx="24" cy="24" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function Blossom({
  className,
  variant = "mai",
}: BlossomProps) {
  return variant === "dao" ? (
    <Dao className={className} />
  ) : (
    <Mai className={className} />
  );
}
