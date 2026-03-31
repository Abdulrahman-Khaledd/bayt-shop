import { useEffect, useState } from "react";
import { api } from "../../api/client";

const statuses = ["pending", "confirmed", "shipped", "delivered"];

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);

  const load = async () => {
    const res = await api.adminOrders();
    setOrders(res.data || []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  return (
    <div>
      <h1 className="heading-display text-4xl mb-5">Orders</h1>
      <div className="glass-panel rounded-luxe p-4 shadow-premium overflow-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left">
              <th className="pb-2">Order</th>
              <th className="pb-2">Customer</th>
              <th className="pb-2">Total</th>
              <th className="pb-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-t border-primary/10">
                <td className="py-2">#{order.id}</td>
                <td className="py-2">{order.customer_name}</td>
                <td className="py-2">${Number(order.total).toFixed(2)}</td>
                <td className="py-2">
                  <select
                    value={order.status}
                    onChange={async (e) => {
                      await api.adminUpdateOrderStatus(order.id, e.target.value);
                      await load();
                    }}
                    className="border border-primary/20 rounded px-2 py-1 bg-white/70"
                  >
                    {statuses.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
