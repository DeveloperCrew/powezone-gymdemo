import BookButton from "@/components/booking/BookButton";
import Reveal from "@/components/ui/Reveal";
import SectionTitle from "@/components/ui/SectionTitle";
import { schedule, scheduleHeaders } from "@/data/content";

const cell = "flex h-9 items-center justify-center rounded border border-line px-1 text-[10px] text-white/90 transition-[background-color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-brand hover:bg-brand/10 md:h-10 md:text-xs";

export default function Schedule() {
  return (
    <section id="schedule" className="container-page py-16">
      <SectionTitle title="Our Schedule" />
      {/* Horizontal scroll on small screens keeps the 6-column grid intact */}
      <div className="overflow-x-auto pb-2">
        <div className="grid min-w-[640px] grid-cols-6 gap-2">
          {scheduleHeaders.map((h, i) => (
            <Reveal key={h} variant="down" delay={i * 70} className={`${cell} ${i === 0 ? "bg-brand font-medium" : ""}`}>{h}</Reveal>
          ))}
          {schedule.map((row, r) => (
            <div key={row.day} className="contents">
              <Reveal variant="left" delay={r * 80 + 150} className={`${cell} border-brand font-heading text-sm text-brand md:text-base`}>{row.day}</Reveal>
              {row.slots.map((s, i) => (
                <Reveal key={`${row.day}-${i}`} variant="scale" delay={r * 80 + (i + 1) * 50 + 150} className={s ? undefined : cell}>
                  {s && <BookButton plain preset={{ type: "class", item: scheduleHeaders[i + 1], day: row.day, time: s }}
                    label={`Book ${scheduleHeaders[i + 1]}, ${row.day}, ${s}`} className={`${cell} w-full`}>{s}</BookButton>}
                </Reveal>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
