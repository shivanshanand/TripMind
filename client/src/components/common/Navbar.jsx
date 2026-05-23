import { Link, useNavigate } from "react-router-dom";

import axiosInstance from "../../api/axios";
import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, setUser } = useAuth();

  const handleLogout = async () => {
    try {
      await axiosInstance.post("/auth/logout");
      setUser(null);
      navigate("/login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-6">
        <Link to="/dashboard" className="text-xl font-black sm:text-2xl">
          TripMind <span className="text-cyan-200">AI</span>
        </Link>

        <div className="flex items-center gap-3">
          <span className="hidden text-slate-300 sm:inline">{user?.name}</span>

          <Link
            to="/upload"
            className="rounded-xl border border-white/10 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-300/50"
          >
            Upload
          </Link>

          <button
            onClick={handleLogout}
            className="rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold transition hover:bg-white/15"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
