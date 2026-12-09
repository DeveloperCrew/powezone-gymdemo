import BookButton from "@/components/booking/BookButton";
import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import SocialIcons from "@/components/ui/SocialIcons";
import { trainers } from "@/data/content";

export default function Trainers() {
  return (
    <section id="trainers" className="container-page py-12">
      <Reveal as="h2" className="heading text-2xl md:text-3xl">Our Trainers</Reveal>
      <Reveal as="p" delay={120} className="mt-2 max-w-xs text-xs text-white/80">Expert, friendly, and dedicated - our trainers are here to guide, motivate, and support you every step of the way.</Reveal>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        {trainers.map((t, i) => (
          <Reveal as="article" key={t.name} delay={i * 120} className="group text-center">
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <Image src={t.image} alt={t.name} fill className="object-cover transition-all duration-700 ease-out group-hover:scale-110" />
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand transition-transform duration-500 ease-out group-hover:scale-x-100" />
            </div>
            <h3 className="mt-3 text-[11px] font-semibold transition-colors duration-300 group-hover:text-brand">{t.name}</h3>
            <p className="text-[10px] text-white/70">{t.role}</p>
            <SocialIcons className="mt-2 justify-center text-xs" />
            <BookButton preset={{ type: "trainer", item: t.name }} className="mt-2 !px-4 !py-1.5 !text-[10px]">Book Session</BookButton>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
