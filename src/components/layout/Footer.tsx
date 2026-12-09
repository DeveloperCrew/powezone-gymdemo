import Logo from "@/components/ui/Logo";
import Reveal from "@/components/ui/Reveal";
import SocialIcons from "@/components/ui/SocialIcons";

const linkCls = "inline-block py-1 transition-colors duration-300 hover:text-brand focus-visible:text-brand";

export default function Footer() {
  return (
    <footer id="contact" className="container-page my-10 md:my-16">
      <div className="grid gap-5 border border-line bg-panel px-6 py-7 text-center md:grid-cols-3 md:items-center md:gap-6 md:px-8 md:py-8 md:text-left">
        <Reveal className="flex flex-col items-center md:items-start">
          <Logo linked={false} />
          <p className="mt-2 text-[11px] text-white/60">Copyright © 2025 POWER ZONE. All Rights Reserved.</p>
          <p className="mt-1 text-[11px] text-white/60">
            Designed and Developed by <a href="https://www.sozoq.in" className="underline underline-offset-2 hover:text-brand focus-visible:text-brand">SOZOQ</a>.
          </p>
        </Reveal>
        <Reveal delay={100} className="border-t border-line pt-4 text-xs text-white/80 md:w-52 md:max-w-full md:justify-self-center md:border-l md:border-t-0 md:px-6 md:py-2">
          <details name="footer-policies">
            <summary className="cursor-pointer py-1.5 hover:text-brand">Privacy Policy</summary>
            <p className="pb-2 leading-relaxed">This demo saves your name, email, phone number, and booking details in this browser. Anyone using the same browser profile can view saved bookings. To remove a booking, open My bookings and select Cancel.</p>
          </details>
          <details name="footer-policies">
            <summary className="cursor-pointer py-1.5 hover:text-brand">Terms and Conditions</summary>
            <p className="pb-2 leading-relaxed">Bookings are for demonstration only. A confirmation records your selection in this browser. No real class, trainer session, or membership is reserved, and no payment is taken.</p>
          </details>
        </Reveal>
        <Reveal delay={200} className="md:justify-self-end md:py-2">
          <SocialIcons className="mb-2 justify-center md:justify-start" />
          <address className="flex flex-col items-center text-xs not-italic text-white/70 md:items-start">
            <a href="mailto:info@gmail.com" className={linkCls}>info@gmail.com</a>
            <a href="tel:+88321654987" className={linkCls}>+88 321 654 987</a>
          </address>
        </Reveal>
      </div>
    </footer>
  );
}
