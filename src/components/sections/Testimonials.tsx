"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRightIcon, StarIcon } from "@/components/ui/Icons";
import CountUp from "@/components/ui/CountUp";
import Reveal from "@/components/ui/Reveal";
import { testimonials } from "@/data/content";
import { clsx } from "@/lib/clsx";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const current = testimonials[index];

  return (
    <section className="container-page grid items-center gap-8 py-20 md:grid-cols-[1fr_2fr]">
      <div>
        <Reveal as="h2" variant="left" className="heading text-2xl md:text-3xl">What <span className="text-brand">our members</span> say about us ?</Reveal>
        <Reveal as="p" delay={200} className="mt-3 text-sm"><CountUp to={10} suffix="+" className="font-heading text-2xl" delay={300} /> Satisfied Customers</Reveal>
      </div>
      <Reveal variant="right" delay={150} className="relative border border-brand p-6 transition-shadow duration-500 hover:shadow-[0_0_40px_-12px_rgba(255,90,10,0.5)] md:p-8">
        <Reveal className="mb-4 flex justify-center gap-1 text-[10px] text-brand" variant="fade" delay={300}>
          {Array.from({ length: 5 }).map((_, i) => (
            <span key={i} className="star-pop" style={{ ["--i" as string]: i }}><StarIcon size={10} /></span>
          ))}
        </Reveal>
        {/* key remounts the quote so it fades in on every change */}
        <blockquote key={index} className="anim-swap text-center text-xs leading-relaxed text-white/90">“{current.quote}”</blockquote>
        <div className="mt-5 flex justify-center gap-1.5">
          {testimonials.map((_, i) => (
            <button key={i} onClick={() => setIndex(i)} aria-label={`Show testimonial ${i + 1}`}
              className={clsx("h-1.5 rounded-full transition-all duration-500 ease-out hover:bg-white/70", i === index ? "w-4 bg-white" : "w-1.5 bg-white/40")} />
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between">
          <div key={`author-${index}`} className="anim-swap flex items-center gap-2 text-xs">
            <Image src="/images/avatar.png" alt="" width={24} height={24} className="rounded-full" />
            {current.name}
          </div>
          <button onClick={() => setIndex((index + 1) % testimonials.length)} aria-label="Next testimonial"
            className="group flex h-7 w-7 items-center justify-center rounded-full bg-brand transition-all duration-300 hover:scale-110 hover:bg-orange-600 hover:shadow-[0_0_16px_rgba(255,90,10,0.7)] active:scale-95">
            <ArrowRightIcon size={14} className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </button>
        </div>
      </Reveal>
    </section>
  );
}
