import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal, FadeUp } from "@/components/site/Reveal";
import { ContactButtons } from "@/components/site/CTA";
import { HoneyBlobs, HoneycombPattern } from "@/components/site/Decorations";
import { MessageSquare, Palette, CheckCircle, Sparkles, Package } from "lucide-react";


export const Route = createFileRoute("/custom-orders")({
  head: () => ({
    meta: [
      { title: "Custom Orders — ResinBee" },
      { name: "description", content: "How to order a fully custom handmade resin keychain from ResinBee — from idea to delivery." },
      { property: "og:title", content: "Custom Orders — ResinBee" },
      { property: "og:description", content: "Share your idea, we design together, we pour by hand. Here's how it works." },
      { property: "og:url", content: "/custom-orders" },
    ],
    links: [{ rel: "canonical", href: "/custom-orders" }],
  }),
  component: CustomOrdersPage,
});

const journey = [
  { icon: MessageSquare, title: "Share Your Idea", desc: "Drop us a message on WhatsApp or Instagram with the keychain you imagine — a name, a photo, a feeling.", color: "from-honey to-amber-deep" },
  { icon: Palette, title: "Design Discussion", desc: "We help you choose colors, shapes, inclusions and chains. We may share a mood-board or sketch.", color: "from-amber-deep to-cocoa" },
  { icon: CheckCircle, title: "Approval", desc: "You confirm the final design. We send a quote and timeline before any work begins.", color: "from-honey to-blush" },
  { icon: Sparkles, title: "Handmade Creation", desc: "We mix, pour, set inclusions and cure your piece over 3–5 days. Sanded and polished by hand.", color: "from-amber-deep to-honey" },
  { icon: Package, title: "Delivery", desc: "Packaged in a soft pouch, ribboned keepsake box, and shipped to your doorstep.", color: "from-honey to-amber-deep" },
];

function CustomOrdersPage() {
  return (
    <>
      <section className="relative pt-36 pb-16 overflow-hidden">
        <HoneyBlobs />
        <div className="mx-auto max-w-5xl px-6 text-center">
          <FadeUp>
            <p className="font-script text-2xl text-primary">custom orders</p>
            <h1 className="mt-3 text-5xl md:text-7xl font-bold">Your idea, <span className="text-gradient-honey italic font-serif">our craft</span></h1>
            <p className="mt-5 max-w-2xl mx-auto text-muted-foreground text-lg">
              Every ResinBee piece is unique — but a custom order is something else entirely.
              Here&apos;s the journey from first message to keepsake-in-hand.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="relative">
            <div className="absolute left-9 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-honey/40 to-transparent" />
            <div className="space-y-12">
              {journey.map((step, i) => (
                <Reveal key={step.title} delay={i * 0.1}>
                  <div className={`relative flex flex-col md:flex-row items-start gap-6 md:gap-12 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
                    <div className="md:w-1/2 flex md:justify-end">
                      <div className={`flex items-start gap-5 ${i % 2 === 1 ? "md:flex-row-reverse md:text-right" : ""}`}>
                        <div className={`shrink-0 h-18 w-18 md:absolute md:left-1/2 md:-translate-x-1/2 grid place-items-center`}>
                          <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${step.color} text-primary-foreground grid place-items-center shadow-glow z-10`}>
                            <step.icon size={26} />
                          </div>
                        </div>
                        <div className="md:hidden">
                          <p className="text-xs uppercase tracking-widest text-primary font-semibold">Step 0{i + 1}</p>
                          <h3 className="font-display text-2xl mt-1">{step.title}</h3>
                        </div>
                      </div>
                    </div>
                    <div className="md:w-1/2 pl-22 md:pl-0">
                      <div className={`rounded-3xl glass-dark p-7 border border-honey/20 shadow-card ${i % 2 === 1 ? "md:mr-12" : "md:ml-12"}`}>
                        <p className="hidden md:block text-xs uppercase tracking-widest text-primary font-semibold">Step 0{i + 1}</p>
                        <h3 className="hidden md:block font-display text-2xl mt-1">{step.title}</h3>
                        <p className="md:mt-3 text-muted-foreground leading-relaxed">{step.desc}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>


      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-honey p-12 md:p-16 text-center shadow-glow">
              <HoneycombPattern className="absolute inset-0 w-full h-full text-cream/20" />
              <div className="relative">
               <h2 className="font-display text-4xl md:text-5xl text-cream">Have an idea in mind?</h2>
<p className="mt-4 text-cream/90 max-w-xl mx-auto">
  Share your idea with us on WhatsApp or Instagram — we'll design and craft it just for you. 
  Or visit our <Link to="/contact" className="underline underline-offset-2">Contact page</Link> to reach out.
</p>
                <div className="mt-8"><ContactButtons size="lg" /></div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
