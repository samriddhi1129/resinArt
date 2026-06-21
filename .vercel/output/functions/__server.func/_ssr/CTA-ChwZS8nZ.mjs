import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { i as WhatsappIcon, r as SITE, t as InstagramIcon } from "./BrandIcons-Cxtw1Ird.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/CTA-ChwZS8nZ.js
var import_jsx_runtime = require_jsx_runtime();
function ContactButtons({ size = "md" }) {
	const pad = size === "lg" ? "px-8 py-4 text-base" : size === "sm" ? "px-4 py-2 text-xs" : "px-6 py-3 text-sm";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex flex-wrap items-center justify-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href: SITE.whatsapp,
			target: "_blank",
			rel: "noreferrer",
			className: `inline-flex items-center gap-2 rounded-full bg-gradient-honey font-semibold text-primary-foreground shadow-glow hover:scale-105 transition-transform ${pad}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatsappIcon, {
				width: 18,
				height: 18
			}), " WhatsApp Us"]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
			href: SITE.instagram,
			target: "_blank",
			rel: "noreferrer",
			className: `inline-flex items-center gap-2 rounded-full glass-dark font-semibold text-foreground hover:scale-105 transition-transform border border-honey/30 ${pad}`,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InstagramIcon, {
				width: 18,
				height: 18
			}), " DM on Instagram"]
		})]
	});
}
//#endregion
export { ContactButtons as t };
