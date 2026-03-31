import { Mail, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { api } from "../api/client";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ error: "", success: "" });

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus({ error: "", success: "" });
    setLoading(true);
    try {
      await api.submitContact(form);
      setForm({ name: "", email: "", phone: "", message: "" });
      setStatus({ error: "", success: "Message sent successfully. We will contact you soon." });
    } catch (err) {
      setStatus({ error: err.message, success: "" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-shell py-14">
      <h1 className="heading-display text-5xl mb-6">Contact</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-8 rounded-[1.4rem] shadow-premium leading-7 text-primary/90 space-y-4"
        >
          <p className="inline-flex items-center gap-3"><Mail size={18} className="text-secondary" /> support@baytshop.com</p><br />
          <p className="inline-flex items-center gap-3"><Phone size={18} className="text-secondary" /> +201000000000</p><br />
          <p className="inline-flex items-center gap-3"><MapPin size={18} className="text-secondary" /> Cairo, Egypt</p>
          <p className="mt-4 text-sm text-primary/70">
            Use this form for product inquiries and support requests.
          </p>
        </motion.div>
        <form onSubmit={onSubmit} className="glass-panel p-8 rounded-[1.4rem] shadow-premium space-y-3">
          <input
            required
            placeholder="Name"
            className="w-full border border-primary/20 rounded px-3 py-2 bg-white/70"
            value={form.name}
            onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
          />
          <input
            required
            type="email"
            placeholder="Email"
            className="w-full border border-primary/20 rounded px-3 py-2 bg-white/70"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          />
          <input
            placeholder="Phone (optional)"
            className="w-full border border-primary/20 rounded px-3 py-2 bg-white/70"
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
          />
          <textarea
            required
            placeholder="Message"
            className="w-full border border-primary/20 rounded px-3 py-2 bg-white/70 h-28"
            value={form.message}
            onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
          />
          {status.error ? <p className="text-red-700 text-sm">{status.error}</p> : null}
          {status.success ? <p className="text-green-700 text-sm">{status.success}</p> : null}
          <button disabled={loading} className="rounded-pill bg-secondary text-white px-6 py-2.5">
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </div>
  );
}
