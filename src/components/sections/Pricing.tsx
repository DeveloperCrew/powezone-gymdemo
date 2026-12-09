import PlanCard from "@/components/ui/PlanCard";
import Reveal from "@/components/ui/Reveal";
import { plans } from "@/data/content";

export default function Pricing() {
  return (
    <section id="pricing" className="container-page py-16">
      <div className="mb-10 grid gap-4 md:grid-cols-2 md:items-center">
        <Reveal as="h2" variant="left" className="heading text-2xl md:text-3xl">Start your body goal from choosing our package</Reveal>
        <Reveal as="p" delay={150} className="text-xs text-white/80">Kickstart your fitness journey with a package tailored to your needs. Whether you are aiming to build strength, lose weight, improve overall wellness, or simply feel more confident in your shape.</Reveal>
      </div>
      <div className="grid gap-5 md:grid-cols-3 md:items-start">
        {plans.map((p, i) => <PlanCard key={p.name} plan={p} delay={i * 140} />)}
      </div>
    </section>
  );
}
