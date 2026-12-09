import Image from "next/image";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";

export default function About() {
  return (
    <section id="about" className="container-page grid items-center gap-8 py-12 md:grid-cols-2">
      <Reveal variant="clip-left" className="relative order-last aspect-[3/2] w-full overflow-hidden md:order-first md:aspect-square">
        <Image src="/images/about.webp" alt="Woman training" fill className="reveal-zoom object-cover" />
      </Reveal>
      <div className="md:pl-10">
        <Reveal as="h2" variant="right" delay={150} className="heading text-3xl md:text-4xl">Give shape to your body</Reveal>
        <Reveal as="p" delay={300} className="mt-4 max-w-sm text-sm leading-relaxed text-white/85">At <b>POWER ZONE</b>, we help you build strength, confidence, and lasting habits. With expert coaches and proven programs, we guide you toward your best shape.</Reveal>
        <Reveal delay={450} className="mt-6 w-fit"><Button href="#programs">Explore More</Button></Reveal>
      </div>
    </section>
  );
}
