import { useState } from "react";
import type { BookingDetails } from "@/types";
import { field } from "./BookingSteps";

export function detailErrors({ name, email, phone }: BookingDetails) {
  return {
    name: name.trim() ? "" : "Enter your name.",
    email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ? "" : "Enter a valid email address.",
    phone: /^\d{8,15}$/.test(phone.trim()) ? "" : "Enter 8 to 15 digits.",
  };
}

export default function DetailsStep({ details, change }: {
  details: BookingDetails; change: (details: BookingDetails) => void;
}) {
  const [touched, setTouched] = useState<Partial<Record<keyof BookingDetails, boolean>>>({});
  const errors = detailErrors(details);
  return (["name", "email", "phone"] as const).map((key) => {
    const error = (touched[key] || details[key]) && errors[key];
    return <div key={key}>
      <label htmlFor={key} className="capitalize">{key}</label>
      <input id={key} className={field} type={{ name: "text", email: "email", phone: "tel" }[key]}
        autoComplete={key === "phone" ? "tel" : key} required value={details[key]}
        aria-invalid={!!error} aria-describedby={error ? key + "-error" : undefined}
        onBlur={() => setTouched({ ...touched, [key]: true })}
        onChange={(e) => change({ ...details, [key]: e.target.value })} />
      {error && <p id={key + "-error"} className="mt-1 text-xs text-orange-300">{error}</p>}
    </div>;
  });
}
