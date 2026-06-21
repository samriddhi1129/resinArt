import { createFileRoute } from "@tanstack/react-router";
import { Reveal, FadeUp } from "@/components/site/Reveal";
import { ContactButtons } from "@/components/site/CTA";
import { HoneyBlobs } from "@/components/site/Decorations";
import { Heart, Sparkles, Award, Leaf } from "lucide-react";
import logoImg from "@/assets/logo.png";
import tutorialVideo from "@/assets/tutorial.mp4";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — ResinBee · Crafted by Monika Chanchal" },
      { name: "description", content: "ResinBee is a small handmade resin studio by Monika Chanchal, crafting personalized keychains and keepsakes one pour at a time." },
      { property: "og:title", content: "About — ResinBee" },
      { property: "og:description", content: "Meet the maker behind ResinBee — a small handmade resin studio rooted in care, slowness and personalization." },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const commitments = [
  { icon: Heart, title: "Made by hand", desc: "Every order is personally crafted — not assembled, not outsourced." },
  { icon: Sparkles, title: "Premium resin", desc: "Crystal-clear, non-yellowing epoxy with a hard, glossy finish." },
  { icon: Leaf, title: "Real botanicals", desc: "Dried flowers and gold leaf carefully sourced and preserved." },
  { icon: Award, title: "Quality checked", desc: "Every piece is inspected, polished and packed with care." },
];

function AboutPage() {
  return (
    <>
      <section className="relative pt-36 pb-16 overflow-hidden">
        <HoneyBlobs />
        <div className="mx-auto max-w-5xl px-6 text-center">
          <FadeUp>
            <p className="font-script text-2xl text-primary">our story</p>
            <h1 className="mt-3 text-5xl md:text-7xl font-bold leading-tight">
              A studio of <span className="text-gradient-honey italic font-serif">one</span>,<br />and a thousand little memories.
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-muted-foreground leading-relaxed">
              ResinBee began on a quiet kitchen table — one mold, one pour, one name in cursive gold.
              Today it&apos;s still that: one maker, one set of hands, one promise to slow down for every order.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
           <div className="relative aspect-video rounded-[2.5rem] overflow-hidden shadow-glow">
              <video
                src={tutorialVideo}
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="font-script text-2xl text-primary">the maker</p>
            <h2 className="mt-2 text-4xl md:text-5xl font-bold">Monika Chanchal</h2>
            <div className="mt-6 space-y-4 text-muted-foreground leading-relaxed">
              <p>What started as a creative outlet during long evenings turned into a small studio dedicated entirely to handcrafted keepsakes.</p>
              <p>Each ResinBee piece is born from a conversation — a name, a memory, a shared joke between two people — and ends as something you can hold in your hand for years.</p>
              <p className="font-serif italic text-foreground text-lg">&ldquo;If I can&apos;t pour love into it, I won&apos;t make it.&rdquo;</p>
            </div>
            <div className="mt-8"><ContactButtons /></div>
          </Reveal>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-script text-2xl text-primary">our commitment</p>
            <h2 className="mt-2 text-4xl md:text-5xl font-bold">What you can count on.</h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {commitments.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="rounded-3xl glass-dark p-7 border border-honey/20 h-full">
                  <div className="h-14 w-14 rounded-2xl bg-gradient-honey grid place-items-center text-primary-foreground shadow-glow mb-5"><c.icon size={22} /></div>
                  <h3 className="font-display text-xl">{c.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <img src={logoImg} alt="" className="mx-auto h-32 w-32" />
            <h2 className="mt-6 font-display text-4xl md:text-5xl">Why customers love ResinBee</h2>
            <p className="mt-4 text-muted-foreground">Not because we&apos;re fast. Because we&apos;re yours, for a few days, completely.</p>
            <div className="mt-8"><ContactButtons size="lg" /></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}