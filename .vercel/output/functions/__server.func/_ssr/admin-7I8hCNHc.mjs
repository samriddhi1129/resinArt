import { o as __toESM } from "../_runtime.mjs";
import { t as logo_default } from "./logo-DdDHqXTj.mjs";
import { n as require_react, r as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import "../_libs/firebase.mjs";
import { a as orderBy, c as collection, f as serverTimestamp, i as getDocs, l as doc, n as deleteDoc, o as query, t as addDoc } from "../_libs/@firebase/firestore+[...].mjs";
import { t as db } from "./firebase-D-as6CCW.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/admin-7I8hCNHc.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function AdminPage() {
	const [products, setProducts] = (0, import_react.useState)([]);
	const [loading, setLoading] = (0, import_react.useState)(false);
	const [imageUploading, setImageUploading] = (0, import_react.useState)(false);
	const [form, setForm] = (0, import_react.useState)({
		name: "",
		price: "",
		category: "letter",
		imageUrl: "",
		meeshoLink: ""
	});
	const fetchProducts = async () => {
		setProducts((await getDocs(query(collection(db, "products"), orderBy("createdAt", "desc")))).docs.map((d) => ({
			id: d.id,
			...d.data()
		})));
	};
	(0, import_react.useEffect)(() => {
		fetchProducts();
	}, []);
	const handleImageUpload = async (e) => {
		const file = e.target.files?.[0];
		if (!file) return;
		setImageUploading(true);
		const data = new FormData();
		data.append("file", file);
		data.append("upload_preset", "resinbee_products");
		const json = await (await fetch("https://api.cloudinary.com/v1_1/dvdq6kkay/image/upload", {
			method: "POST",
			body: data
		})).json();
		setForm((f) => ({
			...f,
			imageUrl: json.secure_url
		}));
		setImageUploading(false);
	};
	const handleSubmit = async () => {
		if (!form.name || !form.price || !form.imageUrl || !form.meeshoLink) {
			alert("Please fill all fields!");
			return;
		}
		setLoading(true);
		await addDoc(collection(db, "products"), {
			...form,
			price: Number(form.price),
			createdAt: serverTimestamp()
		});
		setForm({
			name: "",
			price: "",
			category: "letter",
			imageUrl: "",
			meeshoLink: ""
		});
		await fetchProducts();
		setLoading(false);
	};
	const handleDelete = async (id) => {
		if (!confirm("Delete this product?")) return;
		await deleteDoc(doc(db, "products", id));
		await fetchProducts();
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen pt-32 pb-20 px-6 max-w-4xl mx-auto",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 mb-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: logo_default,
					alt: "",
					className: "h-12 w-12"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-4xl font-bold",
					children: "Admin Panel"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-3xl bg-card border border-honey/20 p-8 mb-12 shadow-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl font-display mb-6",
						children: "Add New Product"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "grid sm:grid-cols-2 gap-4",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								placeholder: "Product name",
								value: form.name,
								onChange: (e) => setForm((f) => ({
									...f,
									name: e.target.value
								})),
								className: "rounded-xl border border-honey/30 bg-background px-4 py-3 text-sm w-full"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								value: form.category,
								onChange: (e) => setForm((f) => ({
									...f,
									category: e.target.value
								})),
								className: "rounded-xl border border-honey/30 bg-background px-4 py-3 text-sm w-full",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "letter",
										children: "Letter Keychain"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "photo",
										children: "Photo Keychain"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "anime",
										children: "Anime Keychain"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "custom",
										children: "Custom Creation"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								placeholder: "Price (e.g. 112)",
								value: form.price,
								onChange: (e) => setForm((f) => ({
									...f,
									price: e.target.value
								})),
								className: "rounded-xl border border-honey/30 bg-background px-4 py-3 text-sm w-full sm:col-span-2"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								placeholder: "Meesho product link",
								value: form.meeshoLink,
								onChange: (e) => setForm((f) => ({
									...f,
									meeshoLink: e.target.value
								})),
								className: "rounded-xl border border-honey/30 bg-background px-4 py-3 text-sm w-full sm:col-span-2"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "sm:col-span-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
										className: "block text-sm font-medium mb-2",
										children: "Product Photo"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "file",
										accept: "image/*",
										onChange: handleImageUpload,
										className: "rounded-xl border border-honey/30 bg-background px-4 py-3 text-sm w-full"
									}),
									imageUploading && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "text-sm text-primary mt-2",
										children: "Uploading..."
									}),
									form.imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: form.imageUrl,
										alt: "Preview",
										className: "mt-3 h-32 w-32 rounded-2xl object-cover"
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: handleSubmit,
						disabled: loading || imageUploading,
						className: "mt-6 rounded-full bg-gradient-honey px-8 py-3 font-semibold text-primary-foreground shadow-glow hover:scale-105 transition-transform disabled:opacity-50",
						children: loading ? "Saving..." : "Save Product"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "text-2xl font-display mb-6",
				children: [
					"All Products (",
					products.length,
					")"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "space-y-4",
				children: products.map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-4 rounded-2xl bg-card border border-honey/20 p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: p.imageUrl,
							alt: p.name,
							className: "h-16 w-16 rounded-xl object-cover shrink-0"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-lg",
								children: p.name
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "text-sm text-muted-foreground",
								children: [
									"₹",
									p.price,
									" · ",
									p.category
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							onClick: () => handleDelete(p.id),
							className: "rounded-full border border-red-300 px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors",
							children: "Delete"
						})
					]
				}, p.id))
			})
		]
	});
}
//#endregion
export { AdminPage as component };
