import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Sparkles, Heart, Gift, Palette, MessageSquare, Star, Plus, ShoppingBag } from "lucide-react";
import HeroSlider from "@/components/site/HeroSlider";
import nameImg from "@/assets/keychain-name.jpg";
import photoImg from "@/assets/keychain-photo.jpg";
import animeImg from "@/assets/keychain-anime.jpg";
import customImg from "@/assets/keychain-custom.jpg";
import { Reveal, FadeUp } from "@/components/site/Reveal";
import { ContactButtons } from "@/components/site/CTA";
import { HoneyBlobs, HoneycombPattern } from "@/components/site/Decorations";
import { Logo } from "@/components/site/Logo";
import { InstagramIcon } from "@/components/site/BrandIcons";
import logoImg from "@/assets/logo.png";
import { SITE } from "@/lib/site";
import processVideo from "@/assets/process.mp4";
import { VisitorCounter } from "@/components/site/VisitorCounter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ResinBee — Handcrafted Personalized Resin Keychains" },
      { name: "description", content: "Personalized handmade resin keychains — name, photo, couple, anime and custom designs poured with love by Monika Chanchal." },
      { property: "og:title", content: "ResinBee — Handcrafted Personalized Resin Keychains" },
      { property: "og:description", content: "Custom resin keychains, made by hand. Tell us your idea, we'll pour the rest." },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

const categories = [
  { name: "Letter Keychains", img: nameImg, desc: "Cursive letters set in golden resin", link: "/gallery" },
  { name: "Photo Keychains", img: photoImg, desc: "Memories sealed inside amber", link: "/gallery" },
  { name: "Anime Keychains", img: animeImg, desc: "Your favorite characters, eternalized", link: "/gallery" },
  { name: "Custom Creations", img: customImg, desc: "Anything you can imagine", link: "/custom-orders" },
];
const features = [
  { icon: Heart, title: "100% Handmade", desc: "Each piece is poured, set and polished by hand — no two are ever identical." },
  { icon: Sparkles, title: "Premium Materials", desc: "Crystal-clear epoxy resin, dried botanicals and genuine gold leaf." },
  { icon: Palette, title: "Fully Personal", desc: "Names, photos, colours, charms — your story sets the design." },
  { icon: Gift, title: "Gift-Ready", desc: "Every order arrives in a soft pouch and ribboned keepsake box." },
];

const steps = [
  { n: "01", title: "Share Your Idea", desc: "Message us on WhatsApp or Instagram with what you imagine." },
  { n: "02", title: "We Design Together", desc: "Colours, names, photos, charms — we sketch it with you." },
  { n: "03", title: "Handcrafted For You", desc: "Poured, cured and polished by hand over 3–5 days." },
  { n: "04", title: "Delivered With Love", desc: "Packed in a keepsake box and shipped to your door." },
];


const faqs = [
  { q: "How long does an order take?", a: "Each piece takes 3–5 days to cure properly, plus 2–4 days for delivery. Rush orders may be possible — just ask!" },
  { q: "Can I send my own photo?", a: "Absolutely. Send a clear, high-resolution image over WhatsApp and we'll set it inside the resin for you." },
  { q: "How do I place an order?", a: "Click on the keychain you like — you'll be taken to our Meesho store where you can place your order directly." },
  { q: "Are the keychains durable?", a: "Yes — our epoxy resin sets to a hard, glossy finish that resists scratches and water." },
];

function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <HoneyBlobs />
        <HoneycombPattern className="absolute -right-20 top-20 w-[40rem] text-honey/15" />

        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
           
            <FadeUp delay={0.1}>
              <h1 className="mt-6 text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight">
                Little memories,
                <br />
                <span className="text-gradient-honey font-serif italic">cast in honey-gold</span>
                <br />
                resin.
              </h1>
            </FadeUp>
            <FadeUp delay={0.2}>
              <p className="mt-6 max-w-lg text-lg text-muted-foreground leading-relaxed">
                Personalised Initials, Anime and Photo keychains — poured, polished and packed by hand.
                Tell us your story, we&apos;ll seal it inside something beautiful.
              </p>
            </FadeUp>
            <FadeUp delay={0.3}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href={SITE.meesho} target="_blank" rel="noreferrer"
  className="inline-flex items-center gap-2 rounded-full bg-gradient-honey px-7 py-4 font-semibold text-primary-foreground shadow-glow hover:scale-105 transition-transform">
  <ShoppingBag size={18} /> Buy on Meesho
</a>
                <Link to="/gallery" className="inline-flex items-center gap-2 rounded-full glass-dark border border-honey/30 px-7 py-4 font-semibold hover:scale-105 transition-transform">
                  Browse Gallery
                </Link>
              </div>
            </FadeUp>

            <FadeUp delay={0.4}>
  <div className="mt-6">
    <VisitorCounter />
  </div>
</FadeUp>

          </div>

          <FadeUp delay={0.3} className="relative">
           <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-glow">
  <HeroSlider />
  <div className="absolute inset-0 bg-gradient-to-t from-cocoa/30 via-transparent to-transparent" />
</div>

            <motion.img
              src={logoImg}
              alt=""
              animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -left-10 h-32 w-32 md:h-44 md:w-44 drop-shadow-2xl"
            />

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -right-6 glass rounded-3xl p-5 shadow-card max-w-[16rem]"
            >
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-2xl bg-gradient-honey grid place-items-center text-primary-foreground">
                  <Heart size={20} />
                </div>
                <div>
                  <p className="font-display text-lg leading-tight">Made just for you</p>
                  <p className="text-xs text-muted-foreground">No two pieces alike</p>
                </div>
              </div>
            </motion.div>
          </FadeUp>
        </div>
      </section>

      {/* FEATURED PRODUCTS */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <Reveal>
              <div>
                <p className="font-script text-2xl text-primary">our collection</p>
                <h2 className="mt-2 text-4xl md:text-5xl font-bold">Featured keepsakes</h2>
              </div>
            </Reveal>
            <Reveal delay={0.15}>
              <Link to="/gallery" className="text-sm font-semibold text-primary hover:underline underline-offset-4">View full gallery →</Link>
            </Reveal>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, i) => (
              <Reveal key={cat.name} delay={i * 0.08}>
                <Link to={cat.link}>   
                <motion.div whileHover={{ y: -6 }} className="group relative rounded-3xl overflow-hidden bg-card shadow-card hover:shadow-glow transition-all duration-500">
                  <div className="aspect-[4/5] overflow-hidden">
                    <img src={cat.img} alt={cat.name} loading="lazy" width={800} height={800}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </div>
                  <div className="p-6">
                    <h3 className="font-display text-2xl">{cat.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{cat.desc}</p>
                  </div>
                  <div className="absolute top-4 right-4 h-10 w-10 rounded-full bg-gradient-honey grid place-items-center text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                    <Plus size={18} />
                  </div>
                </motion.div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-honey opacity-[0.06]" />
        <div className="mx-auto max-w-7xl px-6 relative">
          <Reveal className="text-center max-w-2xl mx-auto mb-16">
            <p className="font-script text-2xl text-primary">why resinbee</p>
            <h2 className="mt-2 text-4xl md:text-5xl font-bold">Crafted slowly, on purpose.</h2>
            <p className="mt-4 text-muted-foreground">Mass production has its place. This isn&apos;t it. Every piece passes through one pair of hands — patiently.</p>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.1}>
                <div className="h-full rounded-3xl glass-dark p-7 border border-honey/20 hover:shadow-glow transition-shadow">
                  <div className="h-14 w-14 rounded-2xl bg-gradient-honey grid place-items-center text-primary-foreground mb-5 shadow-glow">
                    <f.icon size={22} />
                  </div>
                  <h3 className="font-display text-xl mb-2">{f.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="relative py-24">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <Reveal>
           <div className="relative">
  <div className="aspect-[5/6] rounded-[2.5rem] overflow-hidden shadow-glow">
    <video
      src={processVideo}
      autoPlay
      muted
      loop
      playsInline
      className="h-full w-full object-cover"
    />
  </div>
  <div className="absolute -bottom-8 -left-8 hidden md:block">
    <Logo size={80} withText={false} />
  </div>
</div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="font-script text-2xl text-primary">how we craft</p>
            <h2 className="mt-2 text-4xl md:text-5xl font-bold">From your idea to your hands.</h2>
            <p className="mt-4 text-muted-foreground">A simple, transparent journey — guided personally by Monika from the first message to the moment your keepsake arrives.</p>
            <ol className="mt-10 space-y-6">
              {steps.map((s) => (
                <li key={s.n} className="flex gap-5">
                  <div className="shrink-0 h-12 w-12 rounded-2xl bg-gradient-honey text-primary-foreground grid place-items-center font-display text-lg shadow-glow">{s.n}</div>
                  <div>
                    <h3 className="font-display text-xl">{s.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>



      {/* FAQ */}
      <section className="py-24">
        <div className="mx-auto max-w-3xl px-6">
          <Reveal className="text-center mb-12">
            <p className="font-script text-2xl text-primary">good to know</p>
            <h2 className="mt-2 text-4xl md:text-5xl font-bold">Frequently asked</h2>
          </Reveal>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.05}>
                <details className="group rounded-2xl glass-dark border border-honey/20 p-6 cursor-pointer">
                  <summary className="flex items-center justify-between list-none font-display text-lg">
                    {f.q}
                    <Plus size={20} className="text-primary transition-transform group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
          <Reveal>
  <p className="text-center mt-8 text-muted-foreground text-sm">
    Your question not here?{" "}
    <Link to="/contact" className="text-primary font-semibold hover:underline underline-offset-4">
      Contact us →
    </Link>
  </p>
</Reveal>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-honey p-12 md:p-20 text-center shadow-glow">
              <HoneycombPattern className="absolute inset-0 w-full h-full text-cream/20" />
              <div className="relative">
                <MessageSquare className="mx-auto text-cream mb-4" size={36} />
                <h2 className="font-display text-4xl md:text-6xl font-bold text-cream">Let&apos;s create<br /><em className="font-serif">something for you.</em></h2>
                <p className="mt-5 max-w-xl mx-auto text-cream/90">Every ResinBee piece starts with a conversation. Send us your idea — we&apos;ll take it from there.</p>
                <div className="mt-8"><ContactButtons size="lg" /></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
