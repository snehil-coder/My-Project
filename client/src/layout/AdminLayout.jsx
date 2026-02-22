// src/layout/AdminLayout.jsx
import useTheme from "../hooks/useTheme";
import { Link, useLocation } from "react-router-dom";

const AdminLayout = ({ children }) => {
  const { theme } = useTheme();
  const location = useLocation();

  const navItems = [
    { name: "Listings", path: "/admin/listings", icon: "📋" },
    { name: "Verification", path: "/admin/verification", icon: "🛡️" },
    { name: "Categories", path: "/admin/categories", icon: "🏷️" },
    { name: "Flagged", path: "/admin/flags", icon: "🚩" },
  ];

  return (
    <div className={`min-h-screen relative flex ${theme === "light" ? "bg-gray-50 text-gray-900" : "bg-[#0B0F1A] text-white"}`}>
      <div className="bg-mesh opacity-30 fixed inset-0 pointer-events-none" />

      {/* Admin Sidebar */}
      <aside className="w-72 h-screen sticky top-0 glass border-r border-white/5 p-8 flex flex-col gap-10 z-20">
        <div>
          <Link to="/" className="flex items-center gap-3 no-underline group">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center text-white font-bold text-sm shadow-glow">
              A
            </div>
            <span className="text-xl font-outfit font-bold tracking-tight text-white">
              NestAdmin
            </span>
          </Link>
        </div>

        <nav className="flex flex-col gap-2">
          <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] mb-2 px-2">Management</span>
          {navItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl font-medium text-sm transition-all ${location.pathname === item.path ? 'bg-accent/20 text-accent border border-accent/20' : 'text-white/40 hover:bg-white/5 hover:text-white'}`}
            >
              <span>{item.icon}</span>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="mt-auto">
          <Link to="/dashboard" className="text-xs font-bold text-white/20 hover:text-white transition-colors flex items-center gap-2">
            ← Exit to Dashboard
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-10 relative z-10 animate-fade-in">
        <header className="flex justify-between items-center mb-10">
          <div className="h-10 px-4 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3 text-xs font-medium text-white/40">
            <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,150,0.5)]" />
            System Active: V3.2 Stable
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-xs font-bold text-white">Admin Unit 01</p>
              <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Root Access</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-xl">👤</div>
          </div>
        </header>

        {children}
      </main>
    </div>
  );
};

export default AdminLayout;