import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useAdminAuth } from "../../context/AdminAuthContext";

export default function AdminLoginPage() {
  const { admin, login } = useAdminAuth();
  const [form, setForm] = useState({ email: "admin@baytshop.com", password: "admin123" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (admin) {
    return <Navigate to="/admin" replace />;
  }

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(form.email, form.password);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-shell py-14">
      <div className="max-w-md mx-auto glass-panel rounded-luxe p-6 shadow-premium">
        <h1 className="heading-display text-4xl">Admin Login</h1>
        <p className="text-primary/70 mt-2 text-sm">Use the seeded admin account to access dashboard.</p>
        <form onSubmit={onSubmit} className="mt-5 space-y-3">
          <input
            className="w-full border border-primary/20 rounded px-3 py-2 bg-white/70"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
          />
          <input
            className="w-full border border-primary/20 rounded px-3 py-2 bg-white/70"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))}
          />
          {error ? <p className="text-red-700 text-sm">{error}</p> : null}
          <button disabled={loading} className="w-full rounded-pill bg-primary text-background py-2.5">
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
