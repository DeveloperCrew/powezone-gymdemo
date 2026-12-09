"use client";

import { createContext, useContext, useRef, useState } from "react";
import type { Booking, BookingDay, BookingPreset } from "@/types";
import BookingModal from "./BookingModal";
import { nextWeek } from "./options";

const key = "fitcore.bookings";
const BookingContext = createContext<{
  openBooking: (preset?: BookingPreset) => void;
  openMyBookings: () => void;
} | null>(null);

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) throw new Error("BookingProvider is required");
  return context;
}

function readBookings(fallback: Booking[]) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const rows: unknown = JSON.parse(raw);
    if (!Array.isArray(rows)) return fallback;
    return rows.filter((b): b is Booking => b && ["class", "trainer", "plan"].includes(b.type)
      && ["id", "item", "date", "time", "name", "email", "phone"].every((field) => typeof b[field] === "string"));
  } catch { return fallback; }
}

export default function BookingProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<{ preset: BookingPreset; days: BookingDay[]; list: boolean } | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const volatile = useRef(false);
  function current() { return volatile.current ? bookings : readBookings(bookings); }
  function open(preset: BookingPreset, list: boolean) {
    setBookings(current());
    setSession({ preset, days: nextWeek(), list });
  }
  function persist(rows: Booking[]) {
    setBookings(rows);
    try {
      localStorage.setItem(key, JSON.stringify(rows));
      volatile.current = false;
    } catch { volatile.current = true; }
  }
  return (
    <BookingContext.Provider value={{ openBooking: (preset = {}) => open(preset, false), openMyBookings: () => open({}, true) }}>
      {children}
      {session && <BookingModal {...session} bookings={bookings} onClose={() => setSession(null)}
        onSave={(b) => persist([b, ...current()])} onCancel={(id) => persist(current().filter((b) => b.id !== id))} />}
    </BookingContext.Provider>
  );
}
