import Image from "next/image";
import Button from "@/components/ui/Button";

// Staggered page-load entrance: each element gets its own delay via --d
const d = (ms: number) => ({ ["--d" as string]: `${ms}ms` });

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-28 md:min-h-[640px] md:pb-10 md:pt-0">
      <div className="container-page relative grid items-center gap-6 md:min-h-[640px] md:grid-cols-2">
        <div className="relative z-10 md:pt-12">
          <p className="anim-in mb-3 text-[10px] text-white/80" style={d(100)}>🔥 TRANSFORM YOUR LIFE TODAY</p>
          <h1 className="heading text-5xl sm:text-6xl md:text-7xl">
            <span className="anim-in block" style={d(250)}>Unleash your</span>
            <span className="anim-in text-shimmer block bg-clip-text text-transparent" style={d(420)}>potential</span>
          </h1>
          <p className="anim-in mt-4 max-w-xs text-sm text-white/85" style={d(600)}>
            Join a community where goals are crushed, strength is built, and potential becomes power.
          </p>
          <div className="anim-in mt-6 flex flex-wrap gap-3" style={d(780)}>
            <Button href="#pricing">Get Started</Button>
            <Button href="#programs" variant="outline">Explore More</Button>
          </div>
        </div>
        <div className="relative mx-auto aspect-[9/10] w-full max-w-md md:mx-0 md:mt-20 md:max-w-none md:translate-y-10 md:h-[560px] md:aspect-auto md:self-end">
          <div className="anim-in-right absolute inset-0" style={d(300)}>
            <Image src="/images/hero.webp" alt="Athletes training" fill priority style={{ maskImage: "linear-gradient(to bottom, black 48%, rgba(0, 0, 0, 0.15) 72%, transparent 100%)" }} className="object-contain object-bottom" />
          </div>
        </div>
      </div>
    </section>
  );
}
