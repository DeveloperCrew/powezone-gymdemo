import { useEffect, useRef } from "react";
import { CloseIcon } from "@/components/ui/Icons";
import { clsx } from "@/lib/clsx";

export default function BookingDialog({ title, centeredTitle, onClose, children }: {
  title: string; centeredTitle?: boolean; onClose: () => void; children: React.ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);
  useEffect(() => { heading.current?.focus(); }, [title]);

  return <dialog ref={ref} role="dialog" aria-modal="true" aria-labelledby="booking-title"
    onCancel={(e) => { e.preventDefault(); onClose(); }}
    onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    onKeyDown={(e) => {
      if (e.key !== "Tab") return;
      const controls = e.currentTarget.querySelectorAll<HTMLElement>("button:enabled, select, input");
      const first = controls[0], last = controls[controls.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === heading.current)) {
        e.preventDefault(); last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first?.focus();
      }
    }}
    className="fixed inset-0 z-50 m-0 h-dvh max-h-none w-full max-w-none items-end justify-center overflow-hidden bg-transparent p-0 text-white open:flex motion-safe:backdrop:animate-[reveal-fade_.2s_ease-out] backdrop:bg-black/70 backdrop:backdrop-blur-sm sm:items-center sm:p-5">
    <section className="max-h-[94dvh] w-full max-w-[520px] animate-[reveal-up-sm_.25s_ease-out] overflow-y-auto overscroll-contain rounded-t-2xl border border-line bg-panel p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-xs sm:rounded-2xl sm:p-7">
      <div className={clsx("relative mb-5 flex min-h-9 items-center gap-4",
        centeredTitle ? "justify-center px-10 text-center" : "justify-between")}>
        <h2 tabIndex={-1} ref={heading} id="booking-title" className="heading text-2xl outline-none">{title}</h2>
        <button type="button" onClick={onClose} aria-label="Close dialog"
          className={clsx("rounded-full border border-line p-2 hover:border-brand", centeredTitle && "absolute right-0")}><CloseIcon size={16} /></button>
      </div>
      {children}
    </section>
  </dialog>;
}
