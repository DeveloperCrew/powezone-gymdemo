import Image from "next/image";
import BookButton from "@/components/booking/BookButton";
import Reveal from "@/components/ui/Reveal";

export default function CallToAction() {
  return (
    <section id="join" className="relative isolate overflow-hidden py-24 text-center">
      {/* slow ken-burns zoom on the background photo */}
      <Image src="/images/cta.webp" alt="" fill className="anim-kenburns -z-20 object-cover opacity-50" />
      <div className="absolute inset-0 -z-10 bg-black/50" />
      <div className="container-page">
        <Reveal as="p" variant="fade" className="text-[10px] tracking-widest">JOIN OUR MEMBERSHIP</Reveal>
        <Reveal as="h2" delay={120} className="heading mt-2 text-3xl md:text-4xl">Let&apos;s start <span className="text-brand">your body goal</span> with us</Reveal>
        <Reveal as="p" delay={260} className="mx-auto mt-4 max-w-xl text-xs text-white/90">Join our gym today for expert guidance, top-notch equipment, and a supportive community ready to help you crush your fitness goals. Whether you&apos;re just starting out or leveling up, we&apos;ve got flexible plans and results-driven programs tailored for you.</Reveal>
        <Reveal variant="scale" delay={420} className="mt-6">
          <BookButton className="anim-pulse-ring">Sign up Now</BookButton>
        </Reveal>
      </div>
    </section>
  );
}
