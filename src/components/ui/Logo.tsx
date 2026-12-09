import Link from "next/link";
import { DumbbellIcon } from "@/components/ui/Icons";

export default function Logo({ linked = true }: { linked?: boolean }) {
  const className = "group flex items-center gap-1.5 font-heading text-lg font-bold tracking-wide";
  const mark = (
    <>
      <DumbbellIcon className="text-brand transition-transform duration-500 group-hover:-rotate-[25deg] group-hover:scale-125" size={20} />
      POWER <span className="text-brand">ZONE</span>
    </>
  );
  return linked ? <Link href="#home" className={className}>{mark}</Link> : <span className={className}>{mark}</span>;
}
