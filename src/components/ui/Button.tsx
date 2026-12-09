import Link from "next/link";
import { clsx } from "@/lib/clsx";

type ButtonProps = ({ href: string; onClick?: never } | { href?: never; onClick: () => void }) & {
  children: React.ReactNode;
  variant?: "solid" | "outline";
  className?: string;
};

export default function Button({ href, onClick, children, variant = "solid", className }: ButtonProps) {
  const classes = clsx(
    "group relative inline-flex items-center justify-center overflow-hidden rounded-full px-7 py-2.5 text-xs font-semibold",
    "transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 active:scale-95",
    variant === "solid"
      ? "bg-brand text-white hover:bg-orange-600 hover:shadow-[0_10px_26px_-8px_rgba(255,90,10,0.75)]"
      : "border border-brand text-white hover:bg-brand hover:shadow-[0_10px_26px_-8px_rgba(255,90,10,0.75)]",
    className
  );
  const content = (
    <>
      {/* light sweep on hover */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-[30deg] bg-white/30 transition-transform duration-700 ease-out group-hover:translate-x-[400%]"
      />
      <span className="relative">{children}</span>
    </>
  );
  return href !== undefined ? <Link href={href} className={classes}>{content}</Link>
    : <button type="button" aria-haspopup="dialog" onClick={onClick} className={classes}>{content}</button>;
}
