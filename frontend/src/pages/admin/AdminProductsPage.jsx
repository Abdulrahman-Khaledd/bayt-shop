import { useEffect, useState } from "react";
import { api } from "../../api/client";

const initialForm = {
  name: "",
  slug: "",
  description: "",
  price: "",
  image_url: "",
  material: "",
  color: "",
  dimensions: "",
  stock: "",
  featured: false,
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);

  const load = async () => {
    const res = await api.adminProducts();
    setProducts(res.data || []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  const submit = async (event) => {
    event.preventDefault();
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock) };
    if (editingId) {
      await api.adminUpdateProduct(editingId, payload);
    } else {
      await api.adminCreateProduct(payload);
    }
    setForm(initialForm);
    setEditingId(null);
    await load();
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm({
      name: item.name,
      slug: item.slug,
      description: item.description,
      price: item.price,
      image_url: item.image_url,
      material: item.material || "",
      color: item.color || "",
      dimensions: item.dimensions || "",
      stock: item.stock,
      featured: Number(item.featured) === 1,
    });
  };

  return (
    <div className="space-y-6">
      <h1 className="heading-display text-4xl">Products</h1>
      <form onSubmit={submit} className="glass-panel rounded-luxe p-4 shadow-premium grid md:grid-cols-2 gap-3">
        {["name", "slug", "price", "image_url", "material", "color", "dimensions", "stock"].map((key) => (
          <input
            key={key}
            required={["name", "slug", "price", "image_url", "stock"].includes(key)}
            className="border border-primary/20 rounded px-3 py-2 bg-white/70"
            placeholder={key}
            value={form[key]}
            onChange={(e) => setForm((prev) => ({ ...prev, [key]: e.target.value }))}
          />
        ))}
        <textarea
          className="md:col-span-2 border border-primary/20 rounded px-3 py-2 bg-white/70 h-24"
          required
          placeholder="description"
          value={form.description}
          onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
        />
        <label className="inline-flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => setForm((prev) => ({ ...prev, featured: e.target.checked }))}
          />
          Featured product
        </label>
        <div className="md:col-span-2 flex gap-2">
          <button className="rounded-pill bg-primary text-background px-5 py-2.5">
            {editingId ? "Update Product" : "Create Product"}
          </button>
          {editingId ? (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(initialForm);
              }}
              className="rounded-pill border border-primary/30 px-5 py-2.5"
            >
              Cancel
            </button>
          ) : null}
        </div>
      </form>

      <div className="glass-panel rounded-luxe p-4 shadow-premium overflow-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left">
              <th className="pb-2">Name</th>
              <th className="pb-2">Price</th>
              <th className="pb-2">Stock</th>
              <th className="pb-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((item) => (
              <tr key={item.id} className="border-t border-primary/10">
                <td className="py-2">{item.name}</td>
                <td className="py-2">${Number(item.price).toFixed(2)}</td>
                <td className="py-2">{item.stock}</td>
                <td className="py-2 space-x-2">
                  <button onClick={() => startEdit(item)} className="text-secondary">Edit</button>
                  <button
                    onClick={async () => {
                      await api.adminDeleteProduct(item.id);
                      await load();
                    }}
                    className="text-red-700"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
