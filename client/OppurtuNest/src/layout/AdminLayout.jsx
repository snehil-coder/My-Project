// src/layout/AdminLayout.jsx
import useTheme from "../hooks/useTheme";

const AdminLayout = ({ children }) => {
  const { theme } = useTheme();

  return (
    <div
      className={
        theme === "light"
          ? "min-h-screen bg-[#F5F7FA] text-gray-900"
          : "min-h-screen bg-[#0F172A] text-white"
      }
    >
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 h-screen bg-[#1E2A78] text-white p-6 shadow-md">
          <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>

          <nav className="flex flex-col gap-4">
            <a href="/admin/listings" className="hover:text-[#00C9A7]">All Listings</a>
            <a href="/admin/verification" className="hover:text-[#00C9A7]">Verification</a>
            <a href="/admin/categories" className="hover:text-[#00C9A7]">Categories</a>
            <a href="/admin/flags" className="hover:text-[#00C9A7]">Flagged</a>
          </nav>
        </aside>

        {/* Page Content */}
        <main className="flex-1 p-8">{children}</main>
      </div>
    </div>
  );
};

export default AdminLayout;