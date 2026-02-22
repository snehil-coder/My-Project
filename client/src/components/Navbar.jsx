import { Link } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="glass sticky top-0 z-50 h-[72px] px-6 md:px-12 flex items-center justify-between border-b border-white/10 shadow-lg">
      <div className="flex items-center">
        <Link to="/" className="flex items-center gap-3 no-underline group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-teal-600 flex items-center justify-center text-white font-bold text-lg shadow-glow group-hover:scale-110 transition-transform duration-300">
            O
          </div>
          <span className="text-2xl font-outfit font-bold tracking-tight bg-gradient-to-r from-white to-white/70 bg-clip-text text-transparent">
            OppurtuNest
          </span>
        </Link>
      </div>

      <div className="flex items-center gap-6">
        <Link to="/explore" className="text-sm font-medium text-white/80 hover:text-accent transition-colors">
          Explore
        </Link>

        {user ? (
          <>
            <Link to="/dashboard" className="text-sm font-medium text-white/80 hover:text-accent transition-colors">
              Dashboard
            </Link>
            <button
              onClick={logout}
              className="text-sm font-medium text-white/60 hover:text-error transition-colors bg-white/5 px-4 py-2 rounded-lg border border-white/10"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="text-sm font-medium text-white/80 hover:text-accent transition-colors">
              Login
            </Link>
            <Link to="/register">
              <button className="btn-premium btn-accent shadow-lg shadow-accent/20">
                Get Started
              </button>
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}