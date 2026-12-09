"use client";

import { useEffect, useRef, useState } from "react";
import { MenuIcon, CloseIcon } from "@/components/ui/Icons";
import { useBooking } from "@/components/booking/BookingProvider";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import { navLinks } from "@/data/content";
import { clsx } from "@/lib/clsx";

export default function Header() {
  const { openBooking, openMyBookings } = useBooking();
  const menuToggle = useRef<HTMLButtonElement>(null);
  const progressBar = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  function openFromMenu(showDialog: () => void) {
    menuToggle.current?.focus();
    setOpen(false);
    showDialog();
  }

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const progress = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
      if (progressBar.current) progressBar.current.style.transform = `scaleX(${progress})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Highlight the nav label for the section currently on screen.
  useEffect(() => {
    const targets = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((el): el is Element => !!el);
    if (!targets.length || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <header
      className={clsx(
        "anim-in-down fixed inset-x-0 top-0 z-30 transition-[background-color,box-shadow,backdrop-filter] duration-300",
        scrolled || open ? "bg-black/80 shadow-[0_1px_0_0_#2a2a2a] backdrop-blur-md" : "bg-transparent"
      )}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <div className="transition-transform duration-300 hover:scale-105"><Logo /></div>
        <nav className="hidden items-center gap-8 text-xs md:flex">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              aria-current={active === l.href}
              className={clsx("transition-colors hover:text-brand", active === l.href && "text-brand")}
            >
              {l.label}
            </a>
          ))}
          <button type="button" aria-haspopup="dialog" onClick={openMyBookings}
            className="transition-colors hover:text-brand">My bookings</button>
        </nav>
        <Button onClick={() => openBooking()} className="hidden md:inline-flex">Join Now</Button>
        <button ref={menuToggle} className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
          <span key={String(open)} className="block anim-swap">
            {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </span>
        </button>
      </div>
      {open && (
        <nav className="menu-in flex flex-col gap-4 px-5 pb-6 pt-2 text-sm md:hidden">
          {navLinks.map((l, i) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} style={{ ["--i" as string]: i }}
              className="menu-item-in w-fit transition-colors hover:text-brand">
              {l.label}
            </a>
          ))}
          <button type="button" aria-haspopup="dialog" onClick={() => openFromMenu(openMyBookings)}
            className="menu-item-in w-fit transition-colors hover:text-brand">My bookings</button>
          <Button onClick={() => openFromMenu(openBooking)} className="menu-item-in w-fit">Join Now</Button>
        </nav>
      )}
      <div ref={progressBar} aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-amber-500 to-brand" />
    </header>
  );
}
