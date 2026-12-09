"use client";

import Button from "@/components/ui/Button";
import type { BookingPreset } from "@/types";
import { useBooking } from "./BookingProvider";

interface Props {
  children: React.ReactNode; className?: string; preset?: BookingPreset; label?: string;
  plain?: boolean; list?: boolean;
}

export default function BookButton({ children, className, preset, label, plain, list }: Props) {
  const { openBooking, openMyBookings } = useBooking();
  const open = () => list ? openMyBookings() : openBooking(preset);
  return plain ? <button type="button" className={className} aria-label={label} aria-haspopup="dialog" onClick={open}>{children}</button>
    : <Button onClick={open} className={className}>{children}</Button>;
}
