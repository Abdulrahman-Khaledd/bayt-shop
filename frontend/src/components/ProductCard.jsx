import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Eye, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className="group rounded-luxe shadow-premium overflow-hidden flex flex-col glass-panel"
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image_url}
          alt={product.name}
          className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <button
          onClick={() => addToCart(product)}
          className="absolute bottom-4 right-4 bg-secondary text-white rounded-pill px-4 py-2 text-sm flex items-center gap-2 opacity-0 group-hover:opacity-100 transition duration-300 shadow-float"
        >
          <ShoppingCart size={15} />
          Quick Add
        </button>
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <h3 className="text-xl heading-display">{product.name}</h3>
        <p className="text-sm text-primary/80 flex-1 line-clamp-2">{product.description}</p>
        <p className="text-secondary font-bold">${Number(product.price).toFixed(2)}</p>
        <div className="flex gap-2">
          <Link
            to={`/products/${product.id}`}
            className="flex-1 border border-primary/40 text-primary text-center py-2 rounded-pill hover:bg-primary hover:text-white transition flex items-center justify-center gap-2"
          >
            <Eye size={15} />
            Details
          </Link>
          <button
            onClick={() => addToCart(product)}
            className="flex-1 bg-secondary text-white py-2 rounded-pill hover:opacity-90 transition flex items-center justify-center gap-2"
          >
            <ShoppingCart size={15} />
            Add
          </button>
        </div>
      </div>
    </motion.article>
  );
}
