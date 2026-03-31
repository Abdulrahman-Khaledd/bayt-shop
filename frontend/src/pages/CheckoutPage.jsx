import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { useCart } from "../context/CartContext";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const { items, subtotal, updateQuantity } = useCart();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const shippingFee = subtotal >= 1000 ? 0 : 45;
  const total = subtotal + shippingFee;

  const onChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const clearServerCart = async () => {
    await Promise.all(items.map((item) => updateQuantity(item.id, 0)));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccessMessage("");

    if (items.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setLoading(true);
    try {
      const result = await api.checkout({
        customer: formData,
        items,
      });
      await clearServerCart();
      setSuccessMessage(`Order #${result.data.order_id} confirmed.`);
      navigate("/thank-you", {
        replace: true,
        state: {
          orderId: result.data.order_id,
          total: result.data.total ?? total,
        },
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-shell py-10">
      <h1 className="text-3xl font-semibold mb-6">Checkout</h1>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
        <form onSubmit={onSubmit} className="bg-white p-6 rounded-luxe shadow-premium space-y-4">
          {["name", "email", "phone"].map((field) => (
            <input
              key={field}
              name={field}
              required
              type={field === "email" ? "email" : "text"}
              placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
              value={formData[field]}
              onChange={onChange}
              className="w-full border border-gray-300 rounded px-3 py-2 outline-none focus:border-secondary"
            />
          ))}
          <textarea
            required
            name="address"
            placeholder="Shipping Address"
            value={formData.address}
            onChange={onChange}
            className="w-full border border-gray-300 rounded px-3 py-2 h-24 outline-none focus:border-secondary"
          />
          <textarea
            name="notes"
            placeholder="Order notes (optional)"
            value={formData.notes}
            onChange={onChange}
            className="w-full border border-gray-300 rounded px-3 py-2 h-20 outline-none focus:border-secondary"
          />
          {error && <p className="text-red-700 text-sm">{error}</p>}
          {successMessage && <p className="text-green-700 text-sm">{successMessage}</p>}
          <button
            disabled={loading}
            className="bg-secondary text-white px-6 py-3 rounded-luxe disabled:opacity-60"
          >
            {loading ? "Placing order..." : "Place Order"}
          </button>
        </form>

        <aside className="bg-white p-5 rounded-luxe shadow-premium h-fit">
          <h2 className="text-xl font-semibold">Payment Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping</span>
              <span>${shippingFee.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold pt-2 border-t">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
