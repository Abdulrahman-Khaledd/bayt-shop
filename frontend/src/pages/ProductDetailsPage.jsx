import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { BadgeCheck, Box, Palette, Ruler, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import { api } from "../api/client";
import { useCart } from "../context/CartContext";
import LuxuryButton from "../components/LuxuryButton";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    api
      .getProduct(id)
      .then((res) => setProduct(res.data || null))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="container-shell py-12">Loading product...</div>;
  }

  if (error || !product) {
    return <div className="container-shell py-10 text-red-700">{error || "Product not found"}</div>;
  }

  const specs = [
    { icon: Box, label: "Material", value: product.material || "N/A" },
    { icon: Palette, label: "Color", value: product.color || "N/A" },
    { icon: Ruler, label: "Dimensions", value: product.dimensions || "N/A" },
    { icon: BadgeCheck, label: "In Stock", value: `${product.stock}` },
  ];

  return (
    <motion.div
      className="container-shell py-14 grid grid-cols-1 lg:grid-cols-2 gap-10"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="rounded-[1.6rem] overflow-hidden shadow-float">
        <img src={product.image_url} alt={product.name} className="w-full h-[560px] object-cover" />
      </div>
      <div className="glass-panel rounded-[1.6rem] p-8 shadow-premium h-fit">
        <h1 className="heading-display text-5xl leading-tight">{product.name}</h1>
        <p className="text-secondary text-3xl font-bold mt-4">${Number(product.price).toFixed(2)}</p>
        <p className="mt-6 leading-8 text-primary/80">{product.description}</p>
        <div className="mt-8 grid sm:grid-cols-2 gap-3 text-sm">
          {specs.map((spec) => (
            <div key={spec.label} className="rounded-luxe bg-white/70 p-3 border border-white/30">
              <spec.icon size={15} className="text-secondary mb-1" />
              <p className="text-primary/70">{spec.label}</p>
              <p className="font-medium mt-0.5">{spec.value}</p>
            </div>
          ))}
        </div>
        <LuxuryButton
          secondary
          onClick={() => addToCart(product)}
          className="mt-8 inline-flex items-center gap-2"
        >
          <ShoppingCart size={16} />
          Add to Cart
        </LuxuryButton>
      </div>
    </motion.div>
  );
}
