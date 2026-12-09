import BookButton from "@/components/booking/BookButton";
import Image from "next/image";
import { PlusIcon } from "@/components/ui/Icons";
import Reveal from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { programs } from "@/data/content";

export default function Programs() {
  return (
    <section id="programs" className="container-page py-16">
      <SectionTitle title="Our Programs" subtitle="Discover the perfect programs to match your goals and fitness level." />
      <div className="grid gap-4 sm:grid-cols-2">
        {programs.map((p, i) => (
          <Reveal
            as="article"
            key={p.title}
            delay={(i % 2) * 130}
            className="group relative aspect-[1.83] overflow-hidden rounded-2xl border border-line transition-[transform,border-color,box-shadow] duration-500 hover:-translate-y-1 hover:border-brand/70 hover:shadow-[0_20px_40px_-24px_rgba(255,90,10,0.5)]"
          >
            <Image src={p.image} alt={p.title} fill className="object-cover transition-transform duration-700 ease-out group-hover:scale-110" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-500 group-hover:from-black/95" />
            <div className="absolute inset-x-4 bottom-4 pr-10 transition-transform duration-500 ease-out group-hover:-translate-y-1">
              <h3 className="heading text-base transition-colors duration-300 group-hover:text-brand">{p.title}</h3>
              <p className="mt-1 text-xs text-white/85">{p.description}</p>
            </div>
            <BookButton plain preset={{ type: "class", item: p.title }} label={`Book ${p.title}`} className="absolute bottom-4 right-4 flex h-6 w-6 items-center justify-center rounded-full bg-brand text-xs transition-transform duration-500 ease-out group-hover:rotate-180 group-hover:scale-125">
              <PlusIcon size={12} />
            </BookButton>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
