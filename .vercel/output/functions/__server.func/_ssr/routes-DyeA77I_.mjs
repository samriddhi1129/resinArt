import { o as __toESM } from "../_runtime.mjs";
import { t as logo_default } from "./logo-DdDHqXTj.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
import { i as Reveal, n as HoneyBlobs, r as HoneycombPattern, t as FadeUp } from "./Decorations-DwCt8Zwu.mjs";
import { r as SITE } from "./BrandIcons-Cxtw1Ird.mjs";
import { t as ContactButtons } from "./CTA-ChwZS8nZ.mjs";
import { h as Gift, i as ShoppingBag, l as MessageSquare, m as Heart, n as Users, o as Plus, r as Sparkles, s as Palette } from "../_libs/lucide-react.mjs";
import "../_libs/firebase.mjs";
import { d as increment, l as doc, r as getDoc, s as setDoc } from "../_libs/@firebase/firestore+[...].mjs";
import { t as db } from "./firebase-D-as6CCW.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Logo } from "./Logo-DV_zxNFl.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-DyeA77I_.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var images = [
	"/assets/hero1-Cn4S74fe.jpg",
	"/assets/hero2-BsakwaIw.jpg",
	"/assets/hero3-Cx0sZJUg.jpg",
	"/assets/hero4-BCLtO8Gh.jpg",
	"/assets/hero5-DM-JGXIp.jpg",
	"/assets/hero6-BbWtukwZ.jpg"
];
function HeroSlider() {
	const [current, setCurrent] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const timer = setInterval(() => {
			setCurrent((prev) => (prev + 1) % images.length);
		}, 2e3);
		return () => clearInterval(timer);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "relative w-full h-full rounded-3xl overflow-hidden",
		children: [images.map((img, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src: img,
			alt: `Product ${index + 1}`,
			className: `
            absolute inset-0 w-full h-full object-cover
            transition-opacity duration-500
            ${index === current ? "opacity-100" : "opacity-0"}
          `
		}, index)), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10",
			children: images.map((_, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				onClick: () => setCurrent(index),
				className: `
              h-2 rounded-full transition-all duration-300
              ${index === current ? "bg-amber-500 w-4" : "bg-white/60 w-2"}
            `
			}, index))
		})]
	});
}
var keychain_name_default = "/assets/keychain-name-D6Ph7JfM.jpg";
var keychain_photo_default = "/assets/keychain-photo-ClOGQ6V5.jpg";
var keychain_anime_default = "/assets/keychain-anime-B7IUOVfl.jpg";
var keychain_custom_default = "/assets/keychain-custom-CiH87nG3.jpg";
var process_default = "/assets/process-BUAg6jXl.mp4";
function VisitorCounter() {
	const [count, setCount] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const run = async () => {
			try {
				if (sessionStorage.getItem("counted")) {
					setCount((await getDoc(doc(db, "siteStats", "visitors"))).data()?.visitorCount ?? 0);
					return;
				}
				const ref = doc(db, "siteStats", "visitors");
				await setDoc(ref, { visitorCount: increment(1) }, { merge: true });
				setCount((await getDoc(ref)).data()?.visitorCount ?? 0);
				sessionStorage.setItem("counted", "true");
			} catch (e) {
				console.error(e);
			}
		};
		run();
	}, []);
	if (count === null) return null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "inline-flex items-center gap-2 rounded-full glass-dark border border-honey/30 px-4 py-2 text-sm text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Users, {
			size: 14,
			className: "text-primary"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", {
			className: "text-foreground",
			children: count.toLocaleString("en-IN")
		}), " visitors"] })]
	});
}
var categories = [
	{
		name: "Letter Keychains",
		img: keychain_name_default,
		desc: "Cursive letters set in golden resin",
		link: "/gallery"
	},
	{
		name: "Photo Keychains",
		img: keychain_photo_default,
		desc: "Memories sealed inside amber",
		link: "/gallery"
	},
	{
		name: "Anime Keychains",
		img: keychain_anime_default,
		desc: "Your favorite characters, eternalized",
		link: "/gallery"
	},
	{
		name: "Custom Creations",
		img: keychain_custom_default,
		desc: "Anything you can imagine",
		link: "/custom-orders"
	}
];
var features = [
	{
		icon: Heart,
		title: "100% Handmade",
		desc: "Each piece is poured, set and polished by hand — no two are ever identical."
	},
	{
		icon: Sparkles,
		title: "Premium Materials",
		desc: "Crystal-clear epoxy resin, dried botanicals and genuine gold leaf."
	},
	{
		icon: Palette,
		title: "Fully Personal",
		desc: "Names, photos, colours, charms — your story sets the design."
	},
	{
		icon: Gift,
		title: "Gift-Ready",
		desc: "Every order arrives in a soft pouch and ribboned keepsake box."
	}
];
var steps = [
	{
		n: "01",
		title: "Share Your Idea",
		desc: "Message us on WhatsApp or Instagram with what you imagine."
	},
	{
		n: "02",
		title: "We Design Together",
		desc: "Colours, names, photos, charms — we sketch it with you."
	},
	{
		n: "03",
		title: "Handcrafted For You",
		desc: "Poured, cured and polished by hand over 3–5 days."
	},
	{
		n: "04",
		title: "Delivered With Love",
		desc: "Packed in a keepsake box and shipped to your door."
	}
];
var faqs = [
	{
		q: "How long does an order take?",
		a: "Each piece takes 3–5 days to cure properly, plus 2–4 days for delivery. Rush orders may be possible — just ask!"
	},
	{
		q: "Can I send my own photo?",
		a: "Absolutely. Send a clear, high-resolution image over WhatsApp and we'll set it inside the resin for you."
	},
	{
		q: "How do I place an order?",
		a: "Click on the keychain you like — you'll be taken to our Meesho store where you can place your order directly."
	},
	{
		q: "Are the keychains durable?",
		a: "Yes — our epoxy resin sets to a hard, glossy finish that resists scratches and water."
	}
];
function HomePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HoneyBlobs, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HoneycombPattern, { className: "absolute -right-20 top-20 w-[40rem] text-honey/15" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FadeUp, {
							delay: .1,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
								className: "mt-6 text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight",
								children: [
									"Little memories,",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-gradient-honey font-serif italic",
										children: "cast in honey-gold"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									"resin."
								]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FadeUp, {
							delay: .2,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-6 max-w-lg text-lg text-muted-foreground leading-relaxed",
								children: "Personalised Initials, Anime and Photo keychains — poured, polished and packed by hand. Tell us your story, we'll seal it inside something beautiful."
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FadeUp, {
							delay: .3,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mt-8 flex flex-wrap items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: SITE.meesho,
									target: "_blank",
									rel: "noreferrer",
									className: "inline-flex items-center gap-2 rounded-full bg-gradient-honey px-7 py-4 font-semibold text-primary-foreground shadow-glow hover:scale-105 transition-transform",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShoppingBag, { size: 18 }), " Buy on Meesho"]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/gallery",
									className: "inline-flex items-center gap-2 rounded-full glass-dark border border-honey/30 px-7 py-4 font-semibold hover:scale-105 transition-transform",
									children: "Browse Gallery"
								})]
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FadeUp, {
							delay: .4,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-6",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisitorCounter, {})
							})
						})
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FadeUp, {
						delay: .3,
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative aspect-[4/5] rounded-[2.5rem] overflow-hidden shadow-glow",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeroSlider, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-cocoa/30 via-transparent to-transparent" })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.img, {
								src: logo_default,
								alt: "",
								animate: {
									y: [
										0,
										-15,
										0
									],
									rotate: [
										0,
										5,
										0
									]
								},
								transition: {
									duration: 6,
									repeat: Infinity,
									ease: "easeInOut"
								},
								className: "absolute -top-10 -left-10 h-32 w-32 md:h-44 md:w-44 drop-shadow-2xl"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
								animate: { y: [
									0,
									10,
									0
								] },
								transition: {
									duration: 5,
									repeat: Infinity,
									ease: "easeInOut"
								},
								className: "absolute -bottom-6 -right-6 glass rounded-3xl p-5 shadow-card max-w-[16rem]",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "h-12 w-12 rounded-2xl bg-gradient-honey grid place-items-center text-primary-foreground",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, { size: 20 })
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "font-display text-lg leading-tight",
										children: "Made just for you"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "No two pieces alike"
									})] })]
								})
							})
						]
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "relative py-24",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-6",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-end justify-between flex-wrap gap-6 mb-12",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-script text-2xl text-primary",
						children: "our collection"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-4xl md:text-5xl font-bold",
						children: "Featured keepsakes"
					})] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: .15,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/gallery",
							className: "text-sm font-semibold text-primary hover:underline underline-offset-4",
							children: "View full gallery →"
						})
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-6",
					children: categories.map((cat, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * .08,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: cat.link,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
								whileHover: { y: -6 },
								className: "group relative rounded-3xl overflow-hidden bg-card shadow-card hover:shadow-glow transition-all duration-500",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "aspect-[4/5] overflow-hidden",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: cat.img,
											alt: cat.name,
											loading: "lazy",
											width: 800,
											height: 800,
											className: "h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "p-6",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "font-display text-2xl",
											children: cat.name
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-1 text-sm text-muted-foreground",
											children: cat.desc
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "absolute top-4 right-4 h-10 w-10 rounded-full bg-gradient-honey grid place-items-center text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 18 })
									})
								]
							})
						})
					}, cat.name))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative py-24 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-honey opacity-[0.06]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-6 relative",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					className: "text-center max-w-2xl mx-auto mb-16",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-script text-2xl text-primary",
							children: "why resinbee"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 text-4xl md:text-5xl font-bold",
							children: "Crafted slowly, on purpose."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-muted-foreground",
							children: "Mass production has its place. This isn't it. Every piece passes through one pair of hands — patiently."
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "grid sm:grid-cols-2 lg:grid-cols-4 gap-5",
					children: features.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: i * .1,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "h-full rounded-3xl glass-dark p-7 border border-honey/20 hover:shadow-glow transition-shadow",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "h-14 w-14 rounded-2xl bg-gradient-honey grid place-items-center text-primary-foreground mb-5 shadow-glow",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(f.icon, { size: 22 })
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-xl mb-2",
									children: f.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground leading-relaxed",
									children: f.desc
								})
							]
						})
					}, f.title))
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "relative py-24",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "aspect-[5/6] rounded-[2.5rem] overflow-hidden shadow-glow",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("video", {
							src: process_default,
							autoPlay: true,
							muted: true,
							loop: true,
							playsInline: true,
							className: "h-full w-full object-cover"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute -bottom-8 -left-8 hidden md:block",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Logo, {
							size: 80,
							withText: false
						})
					})]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
					delay: .15,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-script text-2xl text-primary",
							children: "how we craft"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 text-4xl md:text-5xl font-bold",
							children: "From your idea to your hands."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-4 text-muted-foreground",
							children: "A simple, transparent journey — guided personally by Monika from the first message to the moment your keepsake arrives."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
							className: "mt-10 space-y-6",
							children: steps.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "flex gap-5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "shrink-0 h-12 w-12 rounded-2xl bg-gradient-honey text-primary-foreground grid place-items-center font-display text-lg shadow-glow",
									children: s.n
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-xl",
									children: s.title
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-sm text-muted-foreground mt-1",
									children: s.desc
								})] })]
							}, s.n))
						})
					]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-24",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-3xl px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						className: "text-center mb-12",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-script text-2xl text-primary",
							children: "good to know"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "mt-2 text-4xl md:text-5xl font-bold",
							children: "Frequently asked"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-3",
						children: faqs.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * .05,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("details", {
								className: "group rounded-2xl glass-dark border border-honey/20 p-6 cursor-pointer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("summary", {
									className: "flex items-center justify-between list-none font-display text-lg",
									children: [f.q, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, {
										size: 20,
										className: "text-primary transition-transform group-open:rotate-45"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-sm text-muted-foreground leading-relaxed",
									children: f.a
								})]
							})
						}, f.q))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-center mt-8 text-muted-foreground text-sm",
						children: [
							"Your question not here?",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/contact",
								className: "text-primary font-semibold hover:underline underline-offset-4",
								children: "Contact us →"
							})
						]
					}) })
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-24",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-5xl px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative overflow-hidden rounded-[2.5rem] bg-gradient-honey p-12 md:p-20 text-center shadow-glow",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HoneycombPattern, { className: "absolute inset-0 w-full h-full text-cream/20" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, {
								className: "mx-auto text-cream mb-4",
								size: 36
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
								className: "font-display text-4xl md:text-6xl font-bold text-cream",
								children: [
									"Let's create",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
										className: "font-serif",
										children: "something for you."
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-5 max-w-xl mx-auto text-cream/90",
								children: "Every ResinBee piece starts with a conversation. Send us your idea — we'll take it from there."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-8",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactButtons, { size: "lg" })
							})
						]
					})]
				}) })
			})
		})
	] });
}
//#endregion
export { HomePage as component };
