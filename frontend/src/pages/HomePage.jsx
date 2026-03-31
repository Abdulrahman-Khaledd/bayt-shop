import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { motion } from "framer-motion";
import { api } from "../api/client";
import ProductCard from "../components/ProductCard";
import LoadingSkeleton from "../components/LoadingSkeleton";
import LuxuryButton from "../components/LuxuryButton";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getProducts()
      .then((res) => {
        setProducts((res.data || []).filter((item) => Number(item.featured) === 1).slice(0, 3));
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="container-shell py-14 space-y-20">
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-[2rem] bg-primary text-background p-10 md:p-16 shadow-float"
      >
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-secondary/20 to-transparent" />
        <p className="relative text-sm uppercase tracking-[0.25em] text-secondary">Simple Luxury Furniture</p>
        <h1 className="relative heading-display text-4xl md:text-6xl font-semibold mt-3 max-w-4xl leading-tight">
          Curated pieces for timeless, elevated interiors.
        </h1>
        <p className="relative mt-6 text-base md:text-lg max-w-2xl text-background/90">
          Discover timeless furniture pieces that balance comfort, craftsmanship, and premium aesthetics.
        </p>
        <div className="relative mt-8 flex flex-wrap gap-4">
          <Link to="/products">
            <LuxuryButton secondary className="inline-flex items-center gap-2">
              Shop Collection <ArrowRight size={17} />
            </LuxuryButton>
          </Link>
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.45 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-4"
      >
        {[
          { icon: Sparkles, title: "Premium Craft", text: "Materials selected for elegance and durability." },
          { icon: Truck, title: "Nationwide Delivery", text: "Reliable furniture delivery across major cities." },
          { icon: ShieldCheck, title: "Quality Promise", text: "Designed with lasting comfort and style in mind." },
        ].map((feature) => (
          <div key={feature.title} className="glass-panel rounded-luxe p-5 shadow-premium">
            <feature.icon className="text-secondary" size={20} />
            <h3 className="heading-display text-xl mt-3">{feature.title}</h3>
            <p className="text-sm text-primary/75 mt-2">{feature.text}</p>
          </div>
        ))}
      </motion.section>

      <section>
        <div className="flex items-center justify-between mb-7">
          <h2 className="heading-display text-4xl">Featured Products</h2>
          <Link to="/products" className="text-secondary font-medium">
            View all
          </Link>
        </div>
        {loading && <LoadingSkeleton cards={3} />}
        {error && <p className="text-red-700">{error}</p>}
        {!loading && !error && (
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.1 } },
            }}
          >
            {products.map((product) => (
              <motion.div
                key={product.id}
                variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
                transition={{ duration: 0.35 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        )}
      </section>
    </div>
  );
}
