import { useEffect, useState } from "react";
import { api } from "../../api/client";

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.adminAnalytics().then((res) => setStats(res.data || null)).catch(() => {});
  }, []);

  const cards = [
    { label: "Total Orders", value: stats?.total_orders ?? 0 },
    { label: "Total Revenue", value: `$${Number(stats?.total_revenue ?? 0).toFixed(2)}` },
    { label: "Pending Orders", value: stats?.pending_orders ?? 0 },
    { label: "Low Stock Products", value: stats?.low_stock_products ?? 0 },
  ];

  return (
    <div>
      <h1 className="heading-display text-4xl mb-5">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {cards.map((card) => (
          <div key={card.label} className="glass-panel rounded-luxe p-5 shadow-premium">
            <p className="text-sm text-primary/70">{card.label}</p>
            <p className="heading-display text-3xl mt-2">{card.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
