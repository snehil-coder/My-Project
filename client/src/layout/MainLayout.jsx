// src/layout/MainLayout.jsx
import Navbar from "../components/Navbar";
import useTheme from "../hooks/useTheme";

const MainLayout = ({ children }) => {
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen relative transition-colors duration-500 ${theme === "light" ? "bg-gray-50 text-gray-900" : "bg-[#0B0F1A] text-white"}`}>
      {/* Dynamic Background Mesh */}
      <div className="bg-mesh opacity-50 pointer-events-none" />

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        <div className="animate-fade-in">
          {children}
        </div>
      </main>

      {/* Footer / Decorative element */}
      <footer className="py-12 text-center text-white/20 text-sm font-medium tracking-widest border-t border-white/5 mt-auto">
        OPPURTUNEST © 2026 • PREMIUM SELECTION
      </footer>
    </div>
  );
};

export default MainLayout;