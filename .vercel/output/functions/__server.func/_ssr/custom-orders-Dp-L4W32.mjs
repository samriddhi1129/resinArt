import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { i as Reveal, n as HoneyBlobs, r as HoneycombPattern, t as FadeUp } from "./Decorations-DwCt8Zwu.mjs";
import { t as ContactButtons } from "./CTA-ChwZS8nZ.mjs";
import { c as Package, g as CircleCheckBig, l as MessageSquare, r as Sparkles, s as Palette } from "../_libs/lucide-react.mjs";
import { g as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/custom-orders-Dp-L4W32.js
var import_jsx_runtime = require_jsx_runtime();
var journey = [
	{
		icon: MessageSquare,
		title: "Share Your Idea",
		desc: "Drop us a message on WhatsApp or Instagram with the keychain you imagine — a name, a photo, a feeling.",
		color: "from-honey to-amber-deep"
	},
	{
		icon: Palette,
		title: "Design Discussion",
		desc: "We help you choose colors, shapes, inclusions and chains. We may share a mood-board or sketch.",
		color: "from-amber-deep to-cocoa"
	},
	{
		icon: CircleCheckBig,
		title: "Approval",
		desc: "You confirm the final design. We send a quote and timeline before any work begins.",
		color: "from-honey to-blush"
	},
	{
		icon: Sparkles,
		title: "Handmade Creation",
		desc: "We mix, pour, set inclusions and cure your piece over 3–5 days. Sanded and polished by hand.",
		color: "from-amber-deep to-honey"
	},
	{
		icon: Package,
		title: "Delivery",
		desc: "Packaged in a soft pouch, ribboned keepsake box, and shipped to your doorstep.",
		color: "from-honey to-amber-deep"
	}
];
function CustomOrdersPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative pt-36 pb-16 overflow-hidden",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HoneyBlobs, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-5xl px-6 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FadeUp, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-script text-2xl text-primary",
						children: "custom orders"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "mt-3 text-5xl md:text-7xl font-bold",
						children: ["Your idea, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-gradient-honey italic font-serif",
							children: "our craft"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 max-w-2xl mx-auto text-muted-foreground text-lg",
						children: "Every ResinBee piece is unique — but a custom order is something else entirely. Here's the journey from first message to keepsake-in-hand."
					})
				] })
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-16",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-5xl px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-9 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-honey/40 to-transparent" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "space-y-12",
						children: journey.map((step, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
							delay: i * .1,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: `relative flex flex-col md:flex-row items-start gap-6 md:gap-12 ${i % 2 === 1 ? "md:flex-row-reverse" : ""}`,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "md:w-1/2 flex md:justify-end",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `flex items-start gap-5 ${i % 2 === 1 ? "md:flex-row-reverse md:text-right" : ""}`,
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `shrink-0 h-18 w-18 md:absolute md:left-1/2 md:-translate-x-1/2 grid place-items-center`,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: `h-16 w-16 rounded-2xl bg-gradient-to-br ${step.color} text-primary-foreground grid place-items-center shadow-glow z-10`,
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(step.icon, { size: 26 })
											})
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "md:hidden",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "text-xs uppercase tracking-widest text-primary font-semibold",
												children: ["Step 0", i + 1]
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "font-display text-2xl mt-1",
												children: step.title
											})]
										})]
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "md:w-1/2 pl-22 md:pl-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: `rounded-3xl glass-dark p-7 border border-honey/20 shadow-card ${i % 2 === 1 ? "md:mr-12" : "md:ml-12"}`,
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
												className: "hidden md:block text-xs uppercase tracking-widest text-primary font-semibold",
												children: ["Step 0", i + 1]
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "hidden md:block font-display text-2xl mt-1",
												children: step.title
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
												className: "md:mt-3 text-muted-foreground leading-relaxed",
												children: step.desc
											})
										]
									})
								})]
							})
						}, step.title))
					})]
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-24",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mx-auto max-w-5xl px-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative overflow-hidden rounded-[2.5rem] bg-gradient-honey p-12 md:p-16 text-center shadow-glow",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HoneycombPattern, { className: "absolute inset-0 w-full h-full text-cream/20" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "font-display text-4xl md:text-5xl text-cream",
								children: "Have an idea in mind?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "mt-4 text-cream/90 max-w-xl mx-auto",
								children: [
									"Share your idea with us on WhatsApp or Instagram — we'll design and craft it just for you. Or visit our ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
										to: "/contact",
										className: "underline underline-offset-2",
										children: "Contact page"
									}),
									" to reach out."
								]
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
export { CustomOrdersPage as component };
