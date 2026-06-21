import { Link } from "@tanstack/react-router";
import { Mail, Heart } from "lucide-react";
import { InstagramIcon, WhatsappIcon } from "./BrandIcons";
import { NAV, SITE } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative mt-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-honey opacity-[0.07]" />
      <div className="relative border-t border-honey/30">
        <div className="mx-auto max-w-7xl px-6 py-16 grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo size={56} />
            <p className="mt-5 max-w-sm text-sm text-muted-foreground leading-relaxed">
              Handcrafted resin keepsakes — each one poured, set and finished by hand to hold the
              little memories that matter most.
            </p>
            <div className="mt-6 flex gap-3">
              <a href={SITE.whatsapp} target="_blank" rel="noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full bg-gradient-honey text-primary-foreground shadow-glow hover:scale-110 transition-transform">
                <WhatsappIcon width={18} height={18} />
              </a>
              <a href={SITE.instagram} target="_blank" rel="noreferrer"
                className="grid h-11 w-11 place-items-center rounded-full bg-card border border-honey/40 hover:scale-110 transition-transform">
                <InstagramIcon width={18} height={18} />
              </a>
              <a href={`mailto:${SITE.email}`}
                className="grid h-11 w-11 place-items-center rounded-full bg-card border border-honey/40 hover:scale-110 transition-transform">
                <Mail size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {NAV.map(n => (
                <li key={n.to}><Link to={n.to} className="hover:text-primary transition-colors">{n.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg mb-4">Reach Us</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="hover:text-primary">WhatsApp: {SITE.whatsappPretty}</a></li>
              <li><a href={SITE.instagram} target="_blank" rel="noreferrer" className="hover:text-primary">Instagram: {SITE.instagramHandle}</a></li>
              <li><a href={`mailto:${SITE.email}`} className="hover:text-primary">{SITE.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-honey/20">
          <div className="mx-auto max-w-7xl px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
            <p>© {new Date().getFullYear()} ResinBee · Crafted with <Heart size={12} className="inline text-primary" /> {SITE.author}</p>
            <p className="font-script text-base text-primary">Every piece, a little memory.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
