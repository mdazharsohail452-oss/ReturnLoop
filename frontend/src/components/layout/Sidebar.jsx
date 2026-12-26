
import { Link, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  ShoppingBag,
  RefreshCcw,
  Wallet,
  Settings,
  LogOut,
  ClipboardList,
} from "lucide-react";
import api from "../../services/api";

export default function Sidebar() {
  const navigate = useNavigate();

  const user = JSON.parse(sessionStorage.getItem("user") || "null");
  const isAdmin = user?.role === "ADMIN";

  const menuItems = isAdmin
    ? [
        { label: "Dashboard", path: "/", icon: LayoutDashboard },
        { label: "Return Management", path: "/admin/returns", icon: ClipboardList },
      ]
    : [
        { label: "Dashboard", path: "/", icon: LayoutDashboard },
        { label: "My Orders", path: "/orders", icon: ShoppingBag },
        { label: "My Returns", path: "/returns", icon: RefreshCcw },
        { label: "Refunds", path: "/refunds", icon: Wallet },
      ];

  const handleLogout = async () => {
    try {
      await api.post("/logout");
      sessionStorage.removeItem("user");
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white flex flex-col p-5">
      <div className="text-2xl font-bold px-3 py-4">
        Return<span className="text-green-500">Loop</span>
      </div>

      <p className="text-xs uppercase tracking-wider text-slate-500 mt-8 mb-4 px-3">
        Workspace
      </p>

      <nav className="space-y-2">
        {menuItems.map(({ label, path, icon: Icon }) => (
          <Link
            key={path}
            to={path}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
              window.location.pathname === path
                ? "bg-green-600 text-white"
                : "text-slate-400 hover:bg-slate-800 hover:text-white"
            }`}
          >
            <Icon size={19} />
            {label}
          </Link>
        ))}
      </nav>

      <div className="mt-auto border-t border-slate-800 pt-5 space-y-2">
        <button className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white">
          <Settings size={19} />
          Settings
        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-slate-800 hover:text-white rounded-lg"
        >
          <LogOut size={19} />
          Logout
        </button>
      </div>
    </aside>
  );
}


