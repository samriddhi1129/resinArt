import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, getDocs, deleteDoc, doc, serverTimestamp, query, orderBy } from "firebase/firestore";
import logoImg from "@/assets/logo.png";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  imageUrl: string;
  meeshoLink: string;
};

function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [imageUploading, setImageUploading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "letter",
    imageUrl: "",
    meeshoLink: "",
  });

  const fetchProducts = async () => {
    const q = query(collection(db, "products"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    setProducts(snap.docs.map(d => ({ id: d.id, ...d.data() } as Product)));
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageUploading(true);
    const data = new FormData();
    data.append("file", file);
    data.append("upload_preset", "resinbee_products");
    const res = await fetch("https://api.cloudinary.com/v1_1/dvdq6kkay/image/upload", {
      method: "POST",
      body: data,
    });
    const json = await res.json();
    setForm(f => ({ ...f, imageUrl: json.secure_url }));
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
      createdAt: serverTimestamp(),
    });
    setForm({ name: "", price: "", category: "letter", imageUrl: "", meeshoLink: "" });
    await fetchProducts();
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    await deleteDoc(doc(db, "products", id));
    await fetchProducts();
  };

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-10">
        <img src={logoImg} alt="" className="h-12 w-12" />
        <h1 className="text-4xl font-bold">Admin Panel</h1>
      </div>

      {/* ADD PRODUCT FORM */}
      <div className="rounded-3xl bg-card border border-honey/20 p-8 mb-12 shadow-card">
        <h2 className="text-2xl font-display mb-6">Add New Product</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <input
            placeholder="Product name"
            value={form.name}
            onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            className="rounded-xl border border-honey/30 bg-background px-4 py-3 text-sm w-full"
          />
          <select
            value={form.category}
            onChange={e => setForm(f => ({ ...f, category: e.target.value }))}
            className="rounded-xl border border-honey/30 bg-background px-4 py-3 text-sm w-full"
          >
            <option value="letter">Letter Keychain</option>
            <option value="photo">Photo Keychain</option>
            <option value="anime">Anime Keychain</option>
            <option value="custom">Custom Creation</option>
          </select>
          <input
            placeholder="Price (e.g. 112)"
            value={form.price}
            onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
            className="rounded-xl border border-honey/30 bg-background px-4 py-3 text-sm w-full sm:col-span-2"
          />
          <input
            placeholder="Meesho product link"
            value={form.meeshoLink}
            onChange={e => setForm(f => ({ ...f, meeshoLink: e.target.value }))}
            className="rounded-xl border border-honey/30 bg-background px-4 py-3 text-sm w-full sm:col-span-2"
          />

          {/* IMAGE UPLOAD */}
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium mb-2">Product Photo</label>
            <input type="file" accept="image/*" onChange={handleImageUpload}
              className="rounded-xl border border-honey/30 bg-background px-4 py-3 text-sm w-full" />
            {imageUploading && <p className="text-sm text-primary mt-2">Uploading...</p>}
            {form.imageUrl && (
              <img src={form.imageUrl} alt="Preview" className="mt-3 h-32 w-32 rounded-2xl object-cover" />
            )}
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading || imageUploading}
          className="mt-6 rounded-full bg-gradient-honey px-8 py-3 font-semibold text-primary-foreground shadow-glow hover:scale-105 transition-transform disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Product"}
        </button>
      </div>

      {/* PRODUCTS LIST */}
      <h2 className="text-2xl font-display mb-6">All Products ({products.length})</h2>
      <div className="space-y-4">
        {products.map(p => (
          <div key={p.id} className="flex items-center gap-4 rounded-2xl bg-card border border-honey/20 p-4">
            <img src={p.imageUrl} alt={p.name} className="h-16 w-16 rounded-xl object-cover shrink-0" />
            <div className="flex-1">
              <p className="font-display text-lg">{p.name}</p>
              <p className="text-sm text-muted-foreground">₹{p.price} · {p.category}</p>
            </div>
            <button
              onClick={() => handleDelete(p.id)}
              className="rounded-full border border-red-300 px-4 py-2 text-sm text-red-500 hover:bg-red-50 transition-colors"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}