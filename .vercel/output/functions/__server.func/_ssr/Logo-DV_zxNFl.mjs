import { t as logo_default } from "./logo-DdDHqXTj.mjs";
import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Logo-DV_zxNFl.js
var import_jsx_runtime = require_jsx_runtime();
function Logo({ size = 44, withText = true }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex items-center gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative shrink-0",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 rounded-full blur-xl opacity-60 bg-gradient-honey" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: logo_default,
				alt: "ResinBee logo",
				width: size,
				height: size,
				className: "relative drop-shadow-[0_4px_10px_rgba(184,115,31,0.35)]",
				style: {
					width: size,
					height: size,
					objectFit: "contain"
				}
			})]
		}), withText && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "leading-tight",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-display text-xl font-bold text-gradient-honey",
				children: "ResinBee"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-[10px] uppercase tracking-[0.18em] text-muted-foreground",
				children: "Handcrafted"
			})]
		})]
	});
}
//#endregion
export { Logo as t };
