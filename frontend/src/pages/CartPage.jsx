import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import LuxuryButton from "../components/LuxuryButton";

export default function CartPage() {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();

  return (
    <div className="container-shell py-14">
      <h1 className="heading-display text-5xl mb-8">Your Cart</h1>

      {items.length === 0 ? (
        <div className="glass-panel p-10 rounded-[1.6rem] shadow-premium text-center">
          <ShoppingBag size={28} className="mx-auto text-secondary" />
          <p className="mt-4 text-lg heading-display">Your curated cart is still empty.</p>
          <p className="text-primary/70 mt-2">Explore our collection and add your favorite pieces.</p>
          <Link className="inline-block mt-6" to="/products">
            <LuxuryButton secondary>Browse Products</LuxuryButton>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
          <div className="space-y-4">
            {items.map((item) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-panel p-4 rounded-luxe shadow-premium flex gap-4 items-center"
              >
                <img src={item.image_url} alt={item.name} className="w-24 h-24 rounded object-cover" />
                <div className="flex-1">
                  <h3 className="heading-display text-xl">{item.name}</h3>
                  <p className="text-secondary font-bold mt-1">${Number(item.price).toFixed(2)}</p>
                  <div className="mt-3 flex items-center gap-2">
                    <button
                      className="w-8 h-8 rounded-pill bg-primary text-background inline-flex items-center justify-center"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus size={14} />
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="w-8 h-8 rounded-pill bg-primary text-background inline-flex items-center justify-center"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus size={14} />
                    </button>
                    <button
                      className="ml-4 text-red-700 text-sm inline-flex items-center gap-1"
                      onClick={() => removeFromCart(item.id)}
                    >
                      <Trash2 size={14} />
                      Remove
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          <aside className="glass-panel p-5 rounded-luxe shadow-premium h-fit">
            <h2 className="heading-display text-2xl">Order Summary</h2>
            <div className="mt-4 flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <p className="text-xs mt-2 text-primary/70">Shipping is calculated at checkout.</p>
            <Link to="/checkout" className="block mt-6">
              <LuxuryButton secondary className="w-full">Proceed to Checkout</LuxuryButton>
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
