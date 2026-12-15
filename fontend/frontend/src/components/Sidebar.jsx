
import { NavLink } from "react-router-dom";

function Sidebar() {
  const links = [
    { name: "Dashboard", path: "/" },
    { name: "Transactions", path: "/transactions" },
    { name: "Budgets", path: "/budgets" },
    { name: "Goals", path: "/goals" },
    { name: "Profile", path: "/profile" },
  ];

  return (
    <aside className="fixed left-0 top-16 z-40 flex h-[calc(100vh-64px)] w-56 flex-col overflow-y-auto border-r border-white/10 bg-[#111827] p-5 text-white sm:w-64">

      <h2 className="mb-7 text-sm font-semibold tracking-widest text-slate-400">
        MENU
      </h2>

      <nav className="space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            end={link.path === "/"}
            className={({ isActive }) =>
              `block rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-blue-600 to-violet-600 text-white shadow-lg shadow-blue-900/30"
                  : "text-slate-300 hover:bg-white/10 hover:text-white"
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-white/10 pt-5">
        <p className="text-xs text-slate-400">
          WalletWise — Manage your money
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
