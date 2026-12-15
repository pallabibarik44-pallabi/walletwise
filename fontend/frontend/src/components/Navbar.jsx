
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="fixed left-0 top-0 z-50 flex h-16 w-full items-center justify-between border-b border-white/10 bg-[#111827] px-6 shadow-lg">

      <Link
        to="/"
        className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-2xl font-bold text-transparent"
      >
        WalletWise
      </Link>

      <div className="flex items-center gap-3">
        <Link
          to="/login"
          className="rounded-xl border border-blue-500 px-5 py-2 text-sm font-medium text-blue-400 transition hover:bg-blue-500 hover:text-white"
        >
          Login
        </Link>

        <Link
          to="/signup"
          className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-900/30 transition hover:scale-105"
        >
          Signup
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
