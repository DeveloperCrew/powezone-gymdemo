import { useState } from "react";
import { clsx } from "@/lib/clsx";
import type { Booking, BookingDay, BookingPreset, ServiceType } from "@/types";
import BookingDialog from "./BookingDialog";
import { ServiceStep, DateStep } from "./BookingSteps";
import DetailsStep, { detailErrors } from "./DetailsStep";
import { BookingList, Summary } from "./BookingResults";
import { items, slotsFor } from "./options";

const steps = ["Service", "Date and time", "Details"];
const action = "rounded-full bg-brand px-5 py-2.5 font-semibold hover:bg-orange-600 disabled:opacity-40";
interface Props {
  days: BookingDay[]; preset: BookingPreset; list: boolean; bookings: Booking[];
  onClose: () => void; onSave: (b: Booking) => void; onCancel: (id: string) => void;
}

export default function BookingModal({ preset, days, list, bookings, onSave, onClose, onCancel }: Props) {
  const [type, setType] = useState<ServiceType | undefined>(preset.type);
  const [item, setItem] = useState(type && items[type].includes(preset.item ?? "") ? preset.item! : "");
  const [day, setDay] = useState(days.find((d) => d.date === preset.day || d.weekday === preset.day?.slice(0, 3)));
  const [time, setTime] = useState(day && slotsFor(type, item, day).some((s) => s.time === preset.time && !s.full) ? preset.time! : "");
  const [step, setStep] = useState(item ? (day && time ? 2 : 1) : 0);
  const [details, setDetails] = useState({ name: "", email: "", phone: "" });
  const [confirmed, setConfirmed] = useState<Booking | null>(null);
  const [showList, setShowList] = useState(list);
  const valid = [!!type && !!item, !!day && !!time, Object.values(detailErrors(details)).every((e) => !e)][step];
  const title = showList ? "My bookings" : confirmed ? "Booking confirmed" : steps[step];
  function next() {
    if (!valid) return;
    if (step < 2) { setStep(step + 1); return; }
    if (!type || !day) return;
    let id: string;
    do {
      const bytes = crypto.getRandomValues(new Uint8Array(3));
      id = "FC-" + Array.from(bytes, (n) => n.toString(16).padStart(2, "0")).join("").toUpperCase();
    } while (bookings.some((b) => b.id === id));
    const booking = { id, type, item, date: day.date, time, name: details.name.trim(), email: details.email.trim(), phone: details.phone.trim() };
    onSave(booking);
    setConfirmed(booking);
  }
  function selectItem(value: string) { setItem(value); setTime(""); }
  return <BookingDialog title={title} centeredTitle={!!confirmed && !showList} onClose={onClose}>
    {showList ? <BookingList bookings={bookings} onCancel={onCancel} /> : confirmed ? (
      <div className="anim-swap space-y-4 text-center">
        <span aria-hidden className="inline-flex h-9 w-9 animate-[pop_.35s_ease-out] items-center justify-center rounded-full bg-brand text-xl">✓</span>
        <Summary booking={confirmed} />
        <div className="flex flex-wrap items-center justify-center gap-5">
          <button className={action} onClick={onClose}>Done</button>
          <button onClick={() => setShowList(true)} className="text-brand underline">View my bookings</button>
        </div>
      </div>
    ) : <>
      <ol aria-label="Booking progress" className="mb-5 grid grid-cols-3 gap-2">{steps.map((label, i) =>
        <li key={label} aria-current={i === step ? "step" : undefined}
          className={clsx("border-t-2 pt-2 text-[10px]", i <= step ? "border-brand" : "border-line text-white/60")}>{label}</li>)}</ol>
      <form key={step} className="anim-swap space-y-4" noValidate onSubmit={(e) => { e.preventDefault(); next(); }}>
        {step === 0 && <ServiceStep type={type} item={item} onType={(t) => { if (t !== type) { setType(t); selectItem(""); } }} onItem={selectItem} />}
        {step === 1 && <DateStep type={type} item={item} days={days} day={day} time={time}
          onDay={(d) => { if (d !== day) { setDay(d); setTime(""); } }} onTime={setTime} />}
        {step === 2 && <DetailsStep details={details} change={setDetails} />}
        <div className="flex justify-between border-t border-line pt-4">
          <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)}
            className="rounded-full border border-line px-5 py-2 disabled:opacity-40">Back</button>
          <button type="submit" disabled={!valid} className={action}>{step === 2 ? "Confirm booking" : "Next"}</button>
        </div>
      </form>
    </>}
  </BookingDialog>;
}
