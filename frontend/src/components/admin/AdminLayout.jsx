import { LogOut, MessageSquare, Package, ShoppingBag, LayoutDashboard } from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { useAdminAuth } from "../../context/AdminAuthContext";

const links = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/products", label: "Products", icon: Package },
  { to: "/admin/orders", label: "Orders", icon: ShoppingBag },
  { to: "/admin/messages", label: "Messages", icon: MessageSquare },
];

export default function AdminLayout() {
  const { admin, logout } = useAdminAuth();

  return (
    <div className="container-shell py-10">
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6">
        <aside className="glass-panel rounded-luxe p-4 h-fit">
          <p className="heading-display text-2xl">Admin</p>
          <p className="text-xs text-primary/70 mt-1">{admin?.email}</p>
          <nav className="mt-4 space-y-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3 py-2 rounded-luxe transition ${
                    isActive ? "bg-primary text-background" : "hover:bg-white/60"
                  }`
                }
              >
                <link.icon size={16} />
                <span>{link.label}</span>
              </NavLink>
            ))}
          </nav>
          <button
            onClick={logout}
            className="mt-5 w-full rounded-pill bg-secondary text-white py-2.5 inline-flex items-center justify-center gap-2"
          >
            <LogOut size={15} />
            Logout
          </button>
        </aside>
        <section>
          <Outlet />
        </section>
      </div>
    </div>
  );
}
