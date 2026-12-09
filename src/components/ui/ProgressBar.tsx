"use client";

import { useInView } from "@/hooks/useInView";
import CountUp from "@/components/ui/CountUp";

interface Props { label: string; value: number; delay?: number }

export default function ProgressBar({ label, value, delay = 0 }: Props) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.5 });
  return (
    <div ref={ref}>
      <div className="mb-1 flex justify-between text-[11px] italic">
        <span>{label}</span>
        <CountUp to={value} suffix="%" delay={delay} duration={1500} />
      </div>
      <div className="h-1 w-full overflow-hidden bg-white/80" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
        <div
          className="bar-fill h-full bg-brand shadow-[0_0_10px_rgba(255,90,10,0.8)] transition-[width] duration-[1500ms] ease-out"
          style={{ width: inView ? `${value}%` : "0%", transitionDelay: `${delay}ms`, ["--w" as string]: `${value}%` }}
        />
      </div>
    </div>
  );
}
