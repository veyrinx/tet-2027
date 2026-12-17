"use client";

import { useEffect, useRef, type ReactNode } from "react";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  offset?: number;
};

type ParallaxEntry = {
  element: HTMLElement;
  offset: number;
};

const entries = new Set<ParallaxEntry>();
let frame = 0;
let listening = false;

function updateAll() {
  frame = 0;
  const viewportHeight = window.innerHeight;
  for (const entry of entries) {
    const rect = entry.element.getBoundingClientRect();
    if (rect.bottom < -160 || rect.top > viewportHeight + 160) {
      continue;
    }
    const progress = Math.min(
      1,
      Math.max(0, (viewportHeight - rect.top) / (viewportHeight + rect.height)),
    );
    const y = entry.offset - progress * entry.offset * 2;
    entry.element.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
  }
}

function scheduleUpdate() {
  if (!frame) {
    frame = requestAnimationFrame(updateAll);
  }
}

function startListening() {
  if (listening) {
    return;
  }
  listening = true;
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
}

function stopListening() {
  if (!listening || entries.size > 0) {
    return;
  }
  listening = false;
  window.removeEventListener("scroll", scheduleUpdate);
  window.removeEventListener("resize", scheduleUpdate);
  if (frame) {
    cancelAnimationFrame(frame);
    frame = 0;
  }
}

export function Parallax({ children, className, offset = 22 }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const entry: ParallaxEntry = { element, offset };
    entries.add(entry);
    startListening();
    scheduleUpdate();
    return () => {
      entries.delete(entry);
      element.style.transform = "";
      stopListening();
    };
  }, [offset]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
