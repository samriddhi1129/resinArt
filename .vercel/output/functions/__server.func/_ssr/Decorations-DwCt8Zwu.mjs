import { r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/Decorations-DwCt8Zwu.js
var import_jsx_runtime = require_jsx_runtime();
var variants = {
	hidden: {
		opacity: 0,
		y: 30
	},
	show: {
		opacity: 1,
		y: 0,
		transition: {
			duration: .7,
			ease: [
				.22,
				1,
				.36,
				1
			]
		}
	}
};
function Reveal({ children, delay = 0, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: "hidden",
		whileInView: "show",
		viewport: {
			once: true,
			amount: .2
		},
		transition: { delay },
		variants,
		className,
		children
	});
}
function FadeUp({ children, delay = 0, className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
		initial: {
			opacity: 0,
			y: 20
		},
		whileInView: {
			opacity: 1,
			y: 0
		},
		viewport: {
			once: true,
			amount: .3
		},
		transition: {
			duration: .6,
			delay,
			ease: "easeOut"
		},
		className,
		children
	});
}
function HoneyBlobs() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "pointer-events-none absolute inset-0 overflow-hidden -z-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				animate: {
					y: [
						0,
						-30,
						0
					],
					x: [
						0,
						15,
						0
					]
				},
				transition: {
					duration: 12,
					repeat: Infinity,
					ease: "easeInOut"
				},
				className: "absolute -top-20 -left-20 h-96 w-96 rounded-full bg-honey/30 blur-3xl"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				animate: {
					y: [
						0,
						25,
						0
					],
					x: [
						0,
						-20,
						0
					]
				},
				transition: {
					duration: 14,
					repeat: Infinity,
					ease: "easeInOut"
				},
				className: "absolute top-1/3 -right-32 h-[28rem] w-[28rem] rounded-full bg-amber-deep/25 blur-3xl"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				animate: { y: [
					0,
					-20,
					0
				] },
				transition: {
					duration: 10,
					repeat: Infinity,
					ease: "easeInOut"
				},
				className: "absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-blush/40 blur-3xl"
			})
		]
	});
}
function HoneycombPattern({ className = "" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
		className: `pointer-events-none ${className}`,
		viewBox: "0 0 200 200",
		xmlns: "http://www.w3.org/2000/svg",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("defs", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pattern", {
			id: "honeycomb",
			x: "0",
			y: "0",
			width: "40",
			height: "46",
			patternUnits: "userSpaceOnUse",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("polygon", {
				points: "20,2 38,12 38,34 20,44 2,34 2,12",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "0.7"
			})
		}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("rect", {
			width: "200",
			height: "200",
			fill: "url(#honeycomb)"
		})]
	});
}
//#endregion
export { Reveal as i, HoneyBlobs as n, HoneycombPattern as r, FadeUp as t };
