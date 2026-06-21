import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Reveal, FadeUp } from "@/components/site/Reveal";
import { HoneyBlobs } from "@/components/site/Decorations";
import { InstagramIcon, WhatsappIcon } from "@/components/site/BrandIcons";
import { Mail, MapPin, Send } from "lucide-react";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — ResinBee · Order Handmade Keychains" },
      { name: "description", content: "Contact ResinBee on WhatsApp or Instagram to order your personalized handmade resin keychain." },
      { property: "og:title", content: "Contact — ResinBee" },
      { property: "og:description", content: "Get in touch — every order starts with a simple message." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", type: "Name Keychain", message: "" });

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const text = `Hi ResinBee! ✨%0A%0AName: ${form.name}%0AEmail: ${form.email}%0AInterested in: ${form.type}%0A%0A${form.message}`;
    const url = SITE.whatsapp.split("?")[0] + `?text=${text}`;
    window.open(url, "_blank");
  }

  return (
    <>
      <section className="relative pt-36 pb-12 overflow-hidden">
        <HoneyBlobs />
        <div className="mx-auto max-w-4xl px-6 text-center">
          <FadeUp>
            <p className="font-script text-2xl text-primary">say hello</p>
            <h1 className="mt-3 text-5xl md:text-7xl font-bold">Let&apos;s <span className="text-gradient-honey italic font-serif">talk</span></h1>
            <p className="mt-5 text-muted-foreground max-w-xl mx-auto">The fastest way to order is a quick WhatsApp message. Or fill the form below — it&apos;ll open WhatsApp pre-filled.</p>
          </FadeUp>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-5 gap-8">
          <Reveal className="lg:col-span-2">
            <div className="space-y-5">
              <a href={SITE.whatsapp} target="_blank" rel="noreferrer"
                className="group block rounded-3xl bg-gradient-honey p-7 text-primary-foreground shadow-glow hover:scale-[1.02] transition-transform">
                <WhatsappIcon width={32} height={32} />
                <h3 className="font-display text-2xl mt-4">WhatsApp</h3>
                <p className="mt-1 text-cream/90 text-sm">Fastest reply — usually under an hour.</p>
                <p className="mt-4 font-semibold">{SITE.whatsappPretty} →</p>
              </a>
              <a href={SITE.instagram} target="_blank" rel="noreferrer"
                className="group block rounded-3xl glass-dark border border-honey/30 p-7 hover:scale-[1.02] transition-transform">
                <InstagramIcon width={32} height={32} className="text-primary" />
                <h3 className="font-display text-2xl mt-4">Instagram</h3>
                <p className="mt-1 text-muted-foreground text-sm">DM us with reference pictures.</p>
                <p className="mt-4 font-semibold text-primary">{SITE.instagramHandle} →</p>
              </a>
              <div className="rounded-3xl bg-card border border-honey/20 p-7 shadow-card">
                <Mail className="text-primary" size={24} />
                <h3 className="font-display text-xl mt-3">Email</h3>
                <a href={`mailto:${SITE.email}`} className="text-sm text-muted-foreground hover:text-primary">{SITE.email}</a>
                <div className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin size={16} className="text-primary" /> Crafted in India · Ships pan-India
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="rounded-3xl bg-card border border-honey/20 p-8 md:p-10 shadow-card space-y-5">
              <div>
                <h2 className="font-display text-3xl">Business inquiry</h2>
                <p className="text-sm text-muted-foreground mt-1">For bulk, wedding favors, corporate gifting or one-off orders.</p>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <label className="block">
                  <span className="text-sm font-medium">Your name</span>
                  <input required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                </label>
                <label className="block">
                  <span className="text-sm font-medium">Email</span>
                  <input required type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                </label>
              </div>

              <label className="block">
                <span className="text-sm font-medium">What are you looking for?</span>
                <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50">
                  {["Name Keychain", "Photo Keychain", "Couple Keychain", "Anime Keychain", "Gift Set", "Bulk / Wedding Favors", "Something Custom"].map(o => <option key={o}>{o}</option>)}
                </select>
              </label>

              <label className="block">
                <span className="text-sm font-medium">Tell us your idea</span>
                <textarea required rows={5} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Describe colors, names, occasion, quantity, timeline..."
                  className="mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none" />
              </label>

              <button type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-honey px-7 py-4 font-semibold text-primary-foreground shadow-glow hover:scale-[1.02] transition-transform">
                <Send size={18} /> Send via WhatsApp
              </button>
              <p className="text-xs text-center text-muted-foreground">Submitting opens WhatsApp with your message pre-filled.</p>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
}
