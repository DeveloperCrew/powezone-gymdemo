import { clsx } from "@/lib/clsx";
import Reveal from "@/components/ui/Reveal";

interface Props { title: React.ReactNode; subtitle?: string; align?: "left" | "center"; className?: string }

export default function SectionTitle({ title, subtitle, align = "center", className }: Props) {
  return (
    <div className={clsx("mb-8", align === "center" ? "text-center" : "text-left", className)}>
      <Reveal as="h2" className="heading text-3xl md:text-4xl">{title}</Reveal>
      {subtitle && (
        <Reveal as="p" delay={150} className="mx-auto mt-3 max-w-xs text-sm text-white/80 md:max-w-sm">{subtitle}</Reveal>
      )}
    </div>
  );
}
