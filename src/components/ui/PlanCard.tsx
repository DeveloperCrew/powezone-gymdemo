import BookButton from "@/components/booking/BookButton";
import Reveal from "@/components/ui/Reveal";
import { clsx } from "@/lib/clsx";
import type { Plan } from "@/types";

export default function PlanCard({ plan, delay = 0 }: { plan: Plan; delay?: number }) {
  return (
    <Reveal
      as="article"
      delay={delay}
      className={clsx(
        "relative flex flex-col border bg-black p-5 transition-[transform,border-color,box-shadow] duration-300 ease-out",
        "hover:-translate-y-2 hover:border-brand hover:shadow-[0_24px_40px_-24px_rgba(255,90,10,0.55)]",
        plan.popular ? "border-brand md:-my-2 md:py-7" : "border-line"
      )}
    >
      {plan.popular && <span aria-hidden className="anim-border-glow pointer-events-none absolute inset-0" />}
      {plan.popular && (
        <span className="anim-badge absolute left-5 top-3 border border-brand bg-black px-2 py-0.5 text-[9px] text-brand">POPULAR</span>
      )}
      <h3 className={clsx("heading text-base", plan.popular && "mt-6")}>{plan.name}</h3>
      <p className="mt-2 text-[10px] text-white/70">{plan.description}</p>
      <div className="my-4 border-y border-line py-4">
        <span className="font-heading text-3xl">${plan.price}</span>
        <span className="ml-1 text-[10px] text-white/70">/month</span>
      </div>
      <ul className="space-y-2.5 text-[11px] text-white/90">
        {plan.features.map((f) => (
          <li key={f} className="transition-transform duration-300 hover:translate-x-1 hover:text-white">{f}</li>
        ))}
      </ul>
      <BookButton preset={{ type: "plan", item: plan.name }} className="mt-6 w-fit px-5 py-1.5 text-[10px]">Join Now</BookButton>
    </Reveal>
  );
}
