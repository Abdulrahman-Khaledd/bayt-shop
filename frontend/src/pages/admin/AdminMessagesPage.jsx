import { useEffect, useState } from "react";
import { api } from "../../api/client";

const statuses = ["new", "in_progress", "resolved"];

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState([]);

  const load = async () => {
    const res = await api.adminMessages();
    setMessages(res.data || []);
  };

  useEffect(() => {
    load().catch(() => {});
  }, []);

  return (
    <div>
      <h1 className="heading-display text-4xl mb-5">Messages</h1>
      <div className="space-y-3">
        {messages.map((msg) => (
          <article key={msg.id} className="glass-panel rounded-luxe p-4 shadow-premium">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold">{msg.name} ({msg.email})</p>
                <p className="text-sm text-primary/70">{msg.phone || "No phone"}</p>
              </div>
              <select
                value={msg.status}
                onChange={async (e) => {
                  await api.adminUpdateMessageStatus(msg.id, e.target.value);
                  await load();
                }}
                className="border border-primary/20 rounded px-2 py-1 bg-white/70 text-sm"
              >
                {statuses.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
            <p className="mt-3 text-sm">{msg.message}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
