import { clsx } from "@/lib/clsx";
import type { BookingDay, ServiceType } from "@/types";
import { items, services, slotsFor } from "./options";

const field = "mt-2 w-full rounded-lg border border-line bg-black px-3 py-2.5 text-sm focus:border-brand";
export { field };

function Chip({ selected, disabled, children, onClick }: {
  selected: boolean; disabled?: boolean; children: React.ReactNode; onClick: () => void;
}) {
  return <button type="button" aria-pressed={selected} disabled={disabled} onClick={onClick}
    className={clsx("rounded-full border px-3 py-2 text-xs transition-colors disabled:opacity-50",
      selected ? "border-brand bg-brand/15 text-white" : "border-line enabled:hover:border-brand")}>{children}</button>;
}

export function ServiceStep({ type, item, onType, onItem }: {
  type?: ServiceType; item: string; onType: (value: ServiceType) => void; onItem: (value: string) => void;
}) {
  return <>
    <fieldset><legend className="mb-2">Choose a service</legend>
      <div className="flex flex-wrap gap-2">{(Object.keys(services) as ServiceType[]).map((t) =>
        <Chip key={t} selected={t === type} onClick={() => onType(t)}>{services[t]}</Chip>)}</div>
    </fieldset>
    {type && <label className="block">{services[type]}
      <select className={field} value={item} onChange={(e) => onItem(e.target.value)}>
        <option value="">Select an item</option>
        {items[type].map((name) => <option key={name}>{name}</option>)}
      </select>
    </label>}
  </>;
}

export function DateStep({ type, item, days, day, time, onDay, onTime }: {
  type?: ServiceType; item: string; days: BookingDay[]; day?: BookingDay; time: string;
  onDay: (day: BookingDay) => void; onTime: (value: string) => void;
}) {
  return <>
    <fieldset><legend className="mb-2">Choose a date</legend><div className="flex flex-wrap gap-2">
      {days.map((d) => <Chip key={d.date} selected={d.date === day?.date} onClick={() => onDay(d)}>{d.label}</Chip>)}
    </div></fieldset>
    {day && <fieldset><legend className="mb-2">Choose a time</legend><div className="flex flex-wrap gap-2">
      {slotsFor(type, item, day).map((s) => <Chip key={s.time} selected={s.time === time} disabled={s.full}
        onClick={() => onTime(s.time)}>{s.time}{s.full && " · Full"}</Chip>)}
    </div></fieldset>}
  </>;
}
