import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { ShoppingBag } from "lucide-react";
import { motion } from "framer-motion";
// import logo from "../../../logo-removebg-preview.png";
import logo from "../../../logo-big-off-removebg-preview.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const { items } = useCart();
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <motion.header
      initial={{ y: -18, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 bg-background/75 backdrop-blur-xl border-b border-primary/10 shadow-premium"
    >
      <nav className="container-shell py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 font-semibold tracking-wide">
          <img src={logo} alt="Bayt Shop Logo" width={75} height={75} className="object-cover " />
          {/* <span className="heading-display text-2xl">Bayt Shop</span> */}
        </Link>
        <div className="flex items-center gap-6 text-sm md:text-base">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                isActive ? "text-secondary font-semibold" : "hover:text-secondary transition-colors"
              }
            >
              {link.label}
            </NavLink>
          ))}
          <NavLink
            to="/cart"
            className="bg-primary text-background px-4 py-2 rounded-pill flex items-center gap-2 hover:scale-[1.02] transition"
          >
            <ShoppingBag size={17} />
            <span>Cart</span>
            <span className="bg-secondary text-white text-xs w-5 h-5 rounded-full inline-flex items-center justify-center">
              {cartCount}
            </span>
          </NavLink>
        </div>
      </nav>
    </motion.header>
  );
}
