import { o as __toESM } from "../_runtime.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { i as Reveal, n as HoneyBlobs, t as FadeUp } from "./Decorations-DwCt8Zwu.mjs";
import { i as WhatsappIcon, r as SITE, t as InstagramIcon } from "./BrandIcons-Cxtw1Ird.mjs";
import { a as Send, d as MapPin, f as Mail } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-GkRzNLrg.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		email: "",
		type: "Name Keychain",
		message: ""
	});
	function handleSubmit(e) {
		e.preventDefault();
		const text = `Hi ResinBee! ✨%0A%0AName: ${form.name}%0AEmail: ${form.email}%0AInterested in: ${form.type}%0A%0A${form.message}`;
		const url = SITE.whatsapp.split("?")[0] + `?text=${text}`;
		window.open(url, "_blank");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "relative pt-36 pb-12 overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HoneyBlobs, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto max-w-4xl px-6 text-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(FadeUp, { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-script text-2xl text-primary",
					children: "say hello"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "mt-3 text-5xl md:text-7xl font-bold",
					children: ["Let's ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-gradient-honey italic font-serif",
						children: "talk"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-5 text-muted-foreground max-w-xl mx-auto",
					children: "The fastest way to order is a quick WhatsApp message. Or fill the form below — it'll open WhatsApp pre-filled."
				})
			] })
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-16",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl px-6 grid lg:grid-cols-5 gap-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				className: "lg:col-span-2",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: SITE.whatsapp,
							target: "_blank",
							rel: "noreferrer",
							className: "group block rounded-3xl bg-gradient-honey p-7 text-primary-foreground shadow-glow hover:scale-[1.02] transition-transform",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsappIcon, {
									width: 32,
									height: 32
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-2xl mt-4",
									children: "WhatsApp"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-cream/90 text-sm",
									children: "Fastest reply — usually under an hour."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-4 font-semibold",
									children: [SITE.whatsappPretty, " →"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: SITE.instagram,
							target: "_blank",
							rel: "noreferrer",
							className: "group block rounded-3xl glass-dark border border-honey/30 p-7 hover:scale-[1.02] transition-transform",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstagramIcon, {
									width: 32,
									height: 32,
									className: "text-primary"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-2xl mt-4",
									children: "Instagram"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-muted-foreground text-sm",
									children: "DM us with reference pictures."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-4 font-semibold text-primary",
									children: [SITE.instagramHandle, " →"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-3xl bg-card border border-honey/20 p-7 shadow-card",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mail, {
									className: "text-primary",
									size: 24
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-display text-xl mt-3",
									children: "Email"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: `mailto:${SITE.email}`,
									className: "text-sm text-muted-foreground hover:text-primary",
									children: SITE.email
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-5 flex items-center gap-2 text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
										size: 16,
										className: "text-primary"
									}), " Crafted in India · Ships pan-India"]
								})
							]
						})
					]
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: .15,
				className: "lg:col-span-3",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "rounded-3xl bg-card border border-honey/20 p-8 md:p-10 shadow-card space-y-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-3xl",
							children: "Business inquiry"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm text-muted-foreground mt-1",
							children: "For bulk, wedding favors, corporate gifting or one-off orders."
						})] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid md:grid-cols-2 gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-medium",
									children: "Your name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									required: true,
									value: form.name,
									onChange: (e) => setForm({
										...form,
										name: e.target.value
									}),
									className: "mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								className: "block",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-sm font-medium",
									children: "Email"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									required: true,
									type: "email",
									value: form.email,
									onChange: (e) => setForm({
										...form,
										email: e.target.value
									}),
									className: "mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-medium",
								children: "What are you looking for?"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								value: form.type,
								onChange: (e) => setForm({
									...form,
									type: e.target.value
								}),
								className: "mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50",
								children: [
									"Name Keychain",
									"Photo Keychain",
									"Couple Keychain",
									"Anime Keychain",
									"Gift Set",
									"Bulk / Wedding Favors",
									"Something Custom"
								].map((o) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: o }, o))
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "block",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm font-medium",
								children: "Tell us your idea"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								required: true,
								rows: 5,
								value: form.message,
								onChange: (e) => setForm({
									...form,
									message: e.target.value
								}),
								placeholder: "Describe colors, names, occasion, quantity, timeline...",
								className: "mt-1.5 w-full rounded-xl border border-input bg-background px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "submit",
							className: "w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-honey px-7 py-4 font-semibold text-primary-foreground shadow-glow hover:scale-[1.02] transition-transform",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { size: 18 }), " Send via WhatsApp"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-center text-muted-foreground",
							children: "Submitting opens WhatsApp with your message pre-filled."
						})
					]
				})
			})]
		})
	})] });
}
//#endregion
export { ContactPage as component };
