import { useState } from "react";
import { clsx } from "@/lib/clsx";
import type { Booking } from "@/types";
import { services } from "./options";

export function Summary({ booking: b }: { booking: Booking }) {
  return <div className="min-w-0 space-y-1 break-words">
    <p className="text-[10px] uppercase tracking-widest text-brand">{services[b.type]}</p>
    <p className="heading text-lg">{b.item}</p>
    <p>{b.date} · {b.time}</p>
    <p className="text-white/70">{b.name} · {b.id}</p>
  </div>;
}

export function BookingList({ bookings, onCancel }: { bookings: Booking[]; onCancel: (id: string) => void }) {
  // Keep the visible row until its exit animation finishes. Storage updates immediately.
  const [rows, setRows] = useState(bookings);
  return rows.length ? <ul className="space-y-3">{rows.map((b) => {
    const leaving = !bookings.some((row) => row.id === b.id);
    return <li key={b.id} className={clsx("flex items-center justify-between gap-3 rounded-lg border border-line p-3",
      leaving && "animate-[reveal-fade_.18s_ease-in_reverse_forwards]")}
      onAnimationEnd={() => { if (leaving) setRows((prev) => prev.filter((row) => row.id !== b.id)); }}>
      <Summary booking={b} />
      <button disabled={leaving} aria-label={`Cancel ${b.item} booking ${b.id}`} onClick={() => onCancel(b.id)} className="text-brand underline">Cancel</button>
    </li>;
  })}</ul> : <p role="status" className="text-white/70">You have no bookings yet.</p>;
}
