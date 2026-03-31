import { motion } from "framer-motion";

export default function LuxuryButton({ children, className = "", secondary = false, ...props }) {
  const base = secondary
    ? "bg-secondary text-white hover:bg-secondary/90"
    : "bg-primary text-background hover:bg-primary/90";

  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className={`rounded-pill px-6 py-3 font-medium tracking-wide transition shadow-premium ${base} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
