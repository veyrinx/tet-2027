"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

const EASE_OUT = "cubic-bezier(0.22, 1, 0.36, 1)";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
  direction?: "up" | "down" | "left" | "right";
  blur?: boolean;
  duration?: number;
};

type RevealStyle = CSSProperties & {
  "--reveal-x": string;
  "--reveal-y": string;
  "--reveal-blur": string;
  "--reveal-delay": string;
  "--reveal-duration": string;
};

type RevealCallback = () => void;

let sharedObserver: IntersectionObserver | null = null;
const observerCallbacks = new Map<Element, RevealCallback>();

function getObserver(): IntersectionObserver {
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) {
            continue;
          }
          const callback = observerCallbacks.get(entry.target);
          observerCallbacks.delete(entry.target);
          sharedObserver?.unobserve(entry.target);
          callback?.();
        }
      },
      { threshold: 0.16, rootMargin: "0px 0px -6% 0px" },
    );
  }
  return sharedObserver;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 26,
  x = 40,
  direction = "up",
  blur = false,
  duration = 0.8,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const observer = getObserver();
    observerCallbacks.set(element, () => setVisible(true));
    observer.observe(element);
    return () => {
      observerCallbacks.delete(element);
      observer.unobserve(element);
    };
  }, []);

  const from = {
    up: { x: 0, y },
    down: { x: 0, y: -y },
    left: { x: -x, y: 0 },
    right: { x, y: 0 },
  }[direction];

  const style: RevealStyle = {
    "--reveal-x": `${from.x}px`,
    "--reveal-y": `${from.y}px`,
    "--reveal-blur": blur ? "8px" : "0px",
    "--reveal-delay": `${delay}s`,
    "--reveal-duration": `${duration}s`,
    transitionTimingFunction: EASE_OUT,
  };

  return (
    <div
      ref={ref}
      data-reveal
      data-reveal-visible={visible ? "true" : "false"}
      className={className ? `reveal-item ${className}` : "reveal-item"}
      style={style}
    >
      {children}
    </div>
  );
}
