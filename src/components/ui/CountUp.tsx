"use client";

import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";

interface Props {
  to: number;
  suffix?: string;
  duration?: number;
  delay?: number;
  className?: string;
}

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/** Counts from 0 to `to` once the number scrolls into view. Shows the final value without JS / with reduced motion. */
export default function CountUp({ to, suffix = "", duration = 1600, delay = 0, className }: Props) {
  const { ref, inView } = useInView<HTMLSpanElement>({ threshold: 0.4 });
  const [n, setN] = useState(to);

  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    let start = 0;
    setN(0);
    const timer = window.setTimeout(() => {
      const tick = (now: number) => {
        if (!start) start = now;
        const p = Math.min((now - start) / duration, 1);
        setN(Math.round(easeOutCubic(p) * to));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, delay);
    return () => {
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [inView, to, duration, delay]);

  return (
    <span ref={ref} className={className}>
      {n}
      {suffix}
    </span>
  );
}
