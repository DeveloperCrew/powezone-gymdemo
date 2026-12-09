import Image from "next/image";
import ProgressBar from "@/components/ui/ProgressBar";
import Reveal from "@/components/ui/Reveal";
import { skills } from "@/data/content";

export default function Skills() {
  return (
    <section className="container-page grid items-center gap-8 py-12 md:grid-cols-[1fr_1.1fr]">
      <div className="relative">
        <Reveal as="span" variant="grow" delay={500} className="absolute -left-3 top-3 z-10 block">
          <span className="block h-4 w-20 -skew-x-[30deg] bg-brand" aria-hidden />
        </Reveal>
        <Reveal variant="clip-left" className="relative aspect-[16/10] w-full overflow-hidden">
          <Image src="/images/skills.webp" alt="Group training" fill className="reveal-zoom object-cover" />
        </Reveal>
      </div>
      <div>
        <Reveal as="h2" delay={100} className="heading text-xl md:text-2xl">Get stronger and filter with our experienced trainers</Reveal>
        <Reveal as="p" delay={220} className="mt-3 max-w-sm text-xs text-white/80">Build strength and confidence with support from our expert trainers, dedicated too your success</Reveal>
        <div className="mt-5 space-y-4">
          {skills.map((s, i) => (
            <Reveal key={s.label} variant="right" delay={340 + i * 140}>
              <ProgressBar {...s} delay={450 + i * 140} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
