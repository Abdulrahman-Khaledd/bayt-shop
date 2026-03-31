import { Link, Navigate, useLocation } from "react-router-dom";
import { CheckCircle2, PackageCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function ThankYouPage() {
  const { state } = useLocation();

  if (!state?.orderId) {
    return <Navigate to="/products" replace />;
  }

  return (
    <div className="container-shell py-14">
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="glass-panel rounded-[1.8rem] shadow-float p-8 md:p-12 max-w-3xl mx-auto text-center"
      >
        <CheckCircle2 className="mx-auto text-secondary" size={42} />
        <p className="mt-5 uppercase text-xs tracking-[0.24em] text-secondary">Order Confirmed</p>
        <h1 className="heading-display text-4xl md:text-5xl mt-3">Thank you for your order</h1>
        <p className="mt-4 text-primary/80">
          Your purchase has been placed successfully. We are preparing your furniture with care.
        </p>

        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
          <div className="rounded-luxe bg-white/70 border border-white/40 p-4">
            <p className="text-xs text-primary/60 uppercase tracking-[0.14em]">Order ID</p>
            <p className="heading-display text-2xl mt-1">#{state.orderId}</p>
          </div>
          <div className="rounded-luxe bg-white/70 border border-white/40 p-4">
            <p className="text-xs text-primary/60 uppercase tracking-[0.14em]">Total Paid</p>
            <p className="heading-display text-2xl mt-1">${Number(state.total || 0).toFixed(2)}</p>
          </div>
        </div>

        <div className="soft-divider my-8" />

        <div className="flex flex-wrap justify-center gap-3">
          <Link
            to="/products"
            className="rounded-pill bg-primary text-background px-6 py-3 font-medium hover:scale-[1.02] transition"
          >
            Continue Shopping
          </Link>
          <Link
            to="/contact"
            className="rounded-pill border border-primary/30 text-primary px-6 py-3 font-medium inline-flex items-center gap-2 hover:bg-white/60 transition"
          >
            <PackageCheck size={16} />
            Contact Support
          </Link>
        </div>
      </motion.section>
    </div>
  );
}
