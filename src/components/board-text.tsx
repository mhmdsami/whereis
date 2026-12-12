"use client";

import { useEffect, useRef } from "react";

const DURATION = 800;
const STAGGER = 70;

/** Lands the city letter by letter, every visit, unless reduced motion is asked for. */
export function BoardText({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const chars = ref.current?.querySelectorAll<HTMLElement>("[data-char]") ?? [];
    chars.forEach((char, index) => {
      char.animate(
        [
          { transform: "rotateX(-88deg)", opacity: 0.3 },
          { transform: "rotateX(0deg)", opacity: 1 },
        ],
        {
          duration: DURATION,
          delay: index * STAGGER,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
          fill: "backwards",
        },
      );
    });
  }, [text]);

  return (
    <span ref={ref} className="inline-block" style={{ perspective: "600px" }}>
      {[...text].map((char, index) => (
        <span key={index} data-char className="inline-block will-change-transform">
          {char}
        </span>
      ))}
    </span>
  );
}
