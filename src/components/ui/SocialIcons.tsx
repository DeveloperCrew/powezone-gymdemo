import { TwitterIcon, FacebookIcon, InstagramIcon } from "@/components/ui/Icons";

const link = "inline-block transition-all duration-300 hover:-translate-y-1 hover:scale-125 hover:text-white";

export default function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <div className={`flex gap-3 text-brand ${className}`}>
      <a href="#" aria-label="Twitter" className={link}><TwitterIcon size={14} /></a>
      <a href="#" aria-label="Facebook" className={link}><FacebookIcon size={14} /></a>
      <a href="#" aria-label="Instagram" className={link}><InstagramIcon size={14} /></a>
    </div>
  );
}
