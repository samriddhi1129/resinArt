import { InstagramIcon, WhatsappIcon } from "./BrandIcons";
import { SITE } from "@/lib/site";

export function ContactButtons({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const pad = size === "lg" ? "px-8 py-4 text-base" : size === "sm" ? "px-4 py-2 text-xs" : "px-6 py-3 text-sm";
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <a href={SITE.whatsapp} target="_blank" rel="noreferrer"
        className={`inline-flex items-center gap-2 rounded-full bg-gradient-honey font-semibold text-primary-foreground shadow-glow hover:scale-105 transition-transform ${pad}`}>
        <WhatsappIcon width={18} height={18} /> WhatsApp Us
      </a>
      <a href={SITE.instagram} target="_blank" rel="noreferrer"
        className={`inline-flex items-center gap-2 rounded-full glass-dark font-semibold text-foreground hover:scale-105 transition-transform border border-honey/30 ${pad}`}>
        <InstagramIcon width={18} height={18} /> DM on Instagram
      </a>
    </div>
  );
}
