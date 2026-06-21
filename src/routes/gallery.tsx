import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, getDocs, query, orderBy } from "firebase/firestore";
import { Reveal, FadeUp } from "@/components/site/Reveal";
import { ContactButtons } from "@/components/site/CTA";
import { HoneyBlobs } from "@/components/site/Decorations";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — ResinBee Handcrafted Keychains" },
      { name: "description", content: "Browse ResinBee's handcrafted resin keychains — shop the full collection on Meesho." },
      { property: "og:title", content: "Gallery — ResinBee" },
      { property: "og:description", content: "A growing collection of resin keychains, handcrafted and shipped pan-India via Meesho." },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

type Product = { id: string; name: string; price: number; category: string; imageUrl: string; meeshoLink: string; };

const hardcodedItems = [
  { id: "h1", name: "Letter T — Red Flowers & Gold Flakes", price: 112, imageUrl: "https://images.meesho.com/images/products/597162386/vj8ig_512.webp", meeshoLink: "https://www.meesho.com/resin-letter-t-keychain-red-flowers-gold-flakes-embedded/p/9vj9g2?ms=2" },
  { id: "h2", name: "Letter K — Gold & Orange Foil", price: 116, imageUrl: "https://images.meesho.com/images/products/597162395/ejfro_512.webp", meeshoLink: "https://www.meesho.com/resin-letter-k-keychain-gold-orange-foil-embedded/p/9vj9gb?ms=2" },
  { id: "h3", name: "N & S Set — Gold Flake Initials", price: 154, imageUrl: "https://images.meesho.com/images/products/801917003/lpy7b_512.webp", meeshoLink: "https://www.meesho.com/gold-flake-resin-initial-keychains-n-s-set/p/d9fv4b?ms=2" },
  { id: "h4", name: "Letter J — Black & Gold Flakes", price: 118, imageUrl: "https://images.meesho.com/images/products/597162390/kfgs3_512.webp", meeshoLink: "https://www.meesho.com/two-tone-resin-letter-j-keychain-black-gold-flakes/p/9vj9g6?ms=2" },
  { id: "h5", name: "Personalized Initial Letter Keychain", price: 121, imageUrl: "https://images.meesho.com/images/products/770236255/njb6l_512.webp", meeshoLink: "https://www.meesho.com/personalized-initial-letter-resin-keychain-gift-for-friends/p/cqku3j?ms=2" },
  { id: "h6", name: "Letters C, D & A Set — Black & Gold", price: 206, imageUrl: "https://images.meesho.com/images/products/914657113/6jtua_512.webp", meeshoLink: "https://www.meesho.com/resin-letters-c-d-a-keychains-black-resin-with-gold-flakes-and-translucent-detailing-premium-alphabet-keychain-set/p/f4k9y1?ms=2" },
  { id: "h7", name: "High Gloss Resin Letter Keyring", price: 121, imageUrl: "https://images.meesho.com/images/products/770236263/jxqsr_512.webp", meeshoLink: "https://www.meesho.com/high-gloss-resin-letter-keyring-personalized-gift-collection/p/cqku3r?ms=2" },
  { id: "h8", name: "Letter D — Flowers & Shiny Finish", price: 116, imageUrl: "https://images.meesho.com/images/products/617568377/hknw7_512.webp", meeshoLink: "https://www.meesho.com/aesthetic-handmade-resin-keychain-d-alphabet-initial-with-flowers-shiny-finish/p/a7omt5?ms=2" },
  { id: "h9", name: "H & J Set — Purple Gradient & Gold Flakes", price: 145, imageUrl: "https://images.meesho.com/images/products/944506913/hfbhl_512.webp", meeshoLink: "https://www.meesho.com/resin-letters-h-j-keychains-purple-gradient-resin-with-clear-gold-flakes-leaf-charm/p/fmc275?ms=2" },
  { id: "h10", name: "Letter T — Black to Clear Gradient", price: 120, imageUrl: "https://images.meesho.com/images/products/945100493/3bra2_512.webp", meeshoLink: "https://www.meesho.com/resin-alphabet-keychain-letter-t-with-black-to-clear-gradient-gold-foil-detailing/p/fmos7h?ms=2" },
  { id: "h11", name: "Cute Mini Resin Alphabet Keyring", price: 121, imageUrl: "https://images.meesho.com/images/products/770236256/4xhoc_512.webp", meeshoLink: "https://www.meesho.com/cute-mini-resin-alphabet-keyring-stylish-handbag-accessory/p/cqku3k?ms=2" },
  { id: "h12", name: "Letter A — Gold Flakes & Blue Gradient", price: 112, imageUrl: "https://images.meesho.com/images/products/597162389/v75zl_512.webp", meeshoLink: "https://www.meesho.com/custom-resin-alphabet-keychain-letter-a-with-gold-flakes-blue-gradient/p/9vj9g5?ms=2" },
  { id: "h13", name: "White & Transparent Letter H Keychain", price: 121, imageUrl: "https://images.meesho.com/images/products/581361793/nv6lb_512.webp", meeshoLink: "https://www.meesho.com/white-transparent-resin-letter-keychain-alphabet-h-with-gold-flakes/p/9m4lmp?ms=2" },
];

function GalleryPage() {
  const [firebaseProducts, setFirebaseProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
      const snap = await getDocs(q);
      setFirebaseProducts(snap.docs.map(d => ({ id: d.id, ...d.data() } as Product)));
      setLoading(false);
    };
    fetchProducts();
  }, []);

  const allProducts = [...firebaseProducts, ...hardcodedItems];

  return (
    <>
      <section className="relative pt-36 pb-12 overflow-hidden">
        <HoneyBlobs />
        <div className="mx-auto max-w-5xl px-6 text-center">
          <FadeUp>
            <p className="font-script text-2xl text-primary">our collection</p>
            <h1 className="mt-3 text-5xl md:text-7xl font-bold">Our <span className="text-gradient-honey italic font-serif">keychains</span></h1>
            <p className="mt-5 max-w-xl mx-auto text-muted-foreground">
              Handcrafted one at a time — shop directly on Meesho.
            </p>
          </FadeUp>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-7xl px-6">
          {loading ? (
            <div className="text-center py-20 text-muted-foreground">Loading...</div>
          ) : (
            <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {allProducts.map((item, i) => (
                <Reveal key={item.id} delay={i * 0.06}>
                  <a
                    href={item.meeshoLink}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative block rounded-3xl overflow-hidden bg-card shadow-card hover:shadow-glow transition-shadow"
                  >
                    <div className="aspect-square overflow-hidden bg-cream">
                      <img
                        src={item.imageUrl}
                        alt={item.name}
                        loading="lazy"
                        width={512}
                        height={512}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-cocoa/90 via-cocoa/40 to-transparent">
                      <div className="flex items-end justify-between gap-3">
                        <div>
                          <h3 className="font-display text-lg text-cream leading-snug">{item.name}</h3>
                          <p className="mt-0.5 text-sm text-cream/80">₹{item.price}</p>
                        </div>
                        <div className="shrink-0 h-10 w-10 rounded-full bg-gradient-honey grid place-items-center text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                          <ArrowUpRight size={18} />
                        </div>
                      </div>
                    </div>
                  </a>
                </Reveal>
              ))}
              <Reveal delay={allProducts.length * 0.06}>
                <a
                  href={SITE.meesho}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex h-full min-h-[220px] flex-col items-center justify-center gap-3 rounded-3xl border-2 border-dashed border-honey/40 bg-card/50 p-8 text-center hover:border-honey hover:bg-card transition-colors"
                >
                  <div className="h-12 w-12 rounded-2xl bg-gradient-honey grid place-items-center text-primary-foreground">
                    <ShoppingBag size={22} />
                  </div>
                  <div>
                    <p className="font-display text-xl">Shop all designs on Meesho</p>
                    <p className="mt-1 text-sm text-muted-foreground">146+ keychains available →</p>
                  </div>
                </a>
              </Reveal>
            </motion.div>
          )}
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <h2 className="font-display text-4xl">Want something custom?</h2>
            <p className="mt-4 text-muted-foreground">Contact us on WhatsApp or Instagram!</p>
            <div className="mt-8"><ContactButtons size="lg" /></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}