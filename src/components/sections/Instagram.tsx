import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import { InstagramIcon } from "@/components/ui/Icons";

const galleryImages = ["ti1", "ti2", "ti3", "ti4", "ti5"];

export default function Instagram() {
  return (
    <section className="mt-12">
      <Reveal variant="scale" className="group flex items-center justify-center gap-2 bg-brand py-3 text-[11px] font-medium">
        <InstagramIcon size={14} className="anim-bob" /> FOLLOW US INSTAGRAM
      </Reveal>
      <div className="grid h-[14vw] grid-cols-5">
        {galleryImages.map((name, index) => (
          <Reveal key={name} delay={index * 100} className="group relative overflow-hidden">
            <Image
              src={`/images/${name}.webp`}
              alt={`POWER ZONE training highlight ${index + 1}`}
              fill
              sizes="20vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-brand/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <InstagramIcon size={22} className="scale-50 transition-transform duration-300 ease-out group-hover:scale-100" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
