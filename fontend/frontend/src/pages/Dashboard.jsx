
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import { AuthContext } from "../context/AuthContext";

function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpenses: 0,
    balance: 0,
  });

  const [transactions, setTransactions] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
const res = await fetch("https://walletwise-fj4f.onrender.com/api/transactions");
        if (!res.ok) {
          throw new Error("Failed to fetch transactions");
        }

        const result = await res.json();
        const payload = result.data ?? result;

        setSummary({
          totalIncome:
            payload.summary?.totalIncome ?? payload.totalIncome ?? 0,
          totalExpenses:
            payload.summary?.totalExpenses ?? payload.totalExpenses ?? 0,
          balance:
            payload.summary?.balance ?? payload.balance ?? 0,
        });

        setTransactions(payload.transactions ?? []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const formatAmount = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });
  };

  const stats = [
    {
      title: "Total Income",
      amount: summary.totalIncome,
      icon: "↗",
      color: "text-emerald-400",
      bg: "bg-emerald-400/10",
    },
    {
      title: "Total Expenses",
      amount: summary.totalExpenses,
      icon: "↘",
      color: "text-rose-400",
      bg: "bg-rose-400/10",
    },
    {
      title: "Total Balance",
      amount: summary.balance,
      icon: "◈",
      color: "text-violet-400",
      bg: "bg-violet-400/10",
    },
  ];

  return (
    <div className="min-h-screen bg-[#080b18] text-white">

      <Navbar />

      {/* Sidebar and Main Content */}
      <div className="flex min-h-screen bg-[#080b18] pt-16">

        <Sidebar />

        {/* IMPORTANT: Sidebar width matching margin */}
        <main className="ml-56 min-w-0 flex-1 px-5 py-8 sm:ml-64 md:px-8 lg:px-10">

          {/* Header */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">

            <div>
              <p className="mb-2 text-sm text-slate-400">
                Your personal finance dashboard
              </p>

              <h1 className="text-3xl font-bold tracking-tight">
                Welcome back,{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                  {user?.name || "User"}
                </span>
                !
              </h1>

              <p className="mt-2 text-sm text-slate-400">
                Here's what's happening with your wallet today.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">

              <Link
                to="/transactions"
                className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3 text-sm font-semibold shadow-lg shadow-blue-900/30 transition hover:scale-105"
              >
                + Add Transaction
              </Link>

              <button
                onClick={handleLogout}
                className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm text-slate-300 transition hover:bg-rose-500/20 hover:text-rose-300"
              >
                Logout
              </button>

            </div>
          </div>

          {/* Error */}
          {error && (
            <div className="mb-5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-300">
              {error}
            </div>
          )}

          {/* Main Cards */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

            {/* Balance Overview */}
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#202d68] via-[#302d78] to-[#171b3d] p-7 shadow-2xl shadow-blue-950/30 xl:col-span-2">

              <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl"></div>

              <div className="absolute -bottom-20 left-1/3 h-52 w-52 rounded-full bg-violet-500/20 blur-3xl"></div>

              <div className="relative z-10">

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm text-blue-100/70">
                      Total Wallet Balance
                    </p>

                    <h2 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">
                      ₹{formatAmount(summary.balance)}
                    </h2>

                    <p className="mt-3 text-sm text-blue-100/60">
                      Your current financial overview
                    </p>
                  </div>

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-3xl">
                    ◈
                  </div>
                </div>

                {/* Chart */}
                <div className="mt-8">

                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-sm font-medium text-blue-100/80">
                      Balance Overview
                    </p>

                    <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs text-emerald-300">
                      ● Active
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 700 170"
                    className="h-36 w-full overflow-visible"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient
                        id="chartFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="0%"
                          stopColor="#67e8f9"
                          stopOpacity="0.35"
                        />

                        <stop
                          offset="100%"
                          stopColor="#67e8f9"
                          stopOpacity="0"
                        />
                      </linearGradient>
                    </defs>

                    <path
                      d="M0 130 C60 115 75 140 130 100 S220 115 270 75 S350 95 410 55 S500 90 550 40 S640 55 700 15 L700 170 L0 170 Z"
                      fill="url(#chartFill)"
                    />

                    <path
                      d="M0 130 C60 115 75 140 130 100 S220 115 270 75 S350 95 410 55 S500 90 550 40 S640 55 700 15"
                      fill="none"
                      stroke="#67e8f9"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  </svg>

                  <div className="flex justify-between text-xs text-blue-100/50">
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                    <span>Sun</span>
                  </div>

                </div>

                <div className="mt-8 flex flex-wrap gap-8 border-t border-white/10 pt-5">

                  <div>
                    <p className="text-xs text-blue-100/60">
                      Income
                    </p>

                    <p className="mt-1 text-lg font-semibold text-emerald-300">
                      + ₹{formatAmount(summary.totalIncome)}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-blue-100/60">
                      Expenses
                    </p>

                    <p className="mt-1 text-lg font-semibold text-rose-300">
                      - ₹{formatAmount(summary.totalExpenses)}
                    </p>
                  </div>

                </div>
              </div>
            </div>

            {/* Wallet Card */}
            <div className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#11172b] p-6 shadow-xl">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-400">
                    My Wallet
                  </p>

                  <h3 className="mt-1 text-xl font-bold">
                    WalletWise Card
                  </h3>
                </div>

                <span className="text-3xl text-cyan-400">
                  ◈
                </span>
              </div>

              <div className="my-8 rounded-2xl border border-white/10 bg-gradient-to-br from-[#273a79] via-[#4141a0] to-[#20254d] p-5">

                <div className="flex items-center justify-between">
                  <span className="text-xs tracking-widest text-blue-100/70">
                    WALLETWISE
                  </span>

                  <span className="text-2xl">◈</span>
                </div>

                <p className="mt-8 text-xs text-blue-100/60">
                  AVAILABLE BALANCE
                </p>

                <h3 className="mt-2 text-2xl font-bold">
                  ₹{formatAmount(summary.balance)}
                </h3>

                <div className="mt-6 flex items-center justify-between text-xs text-blue-100/70">
                  <span>{user?.name || "Wallet User"}</span>
                  <span>•••• 2026</span>
                </div>

              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-400">
                  Wallet Status
                </span>

                <span className="text-emerald-400">
                  ● Connected
                </span>
              </div>

            </div>
          </div>

          {/* Statistics Cards */}
          <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

            {stats.map((item, index) => (
              <div
                key={index}
                className="group rounded-2xl border border-white/10 bg-[#11172b] p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-xl hover:shadow-violet-950/20"
              >

                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-400">
                    {item.title}
                  </p>

                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl text-2xl ${item.bg} ${item.color}`}
                  >
                    {item.icon}
                  </div>
                </div>

                <h3 className="mt-5 text-2xl font-bold">
                  ₹{formatAmount(item.amount)}
                </h3>

                <p className="mt-2 text-xs text-slate-500">
                  Your financial summary
                </p>

              </div>
            ))}

          </div>

          {/* Recent Transactions */}
          <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-[#11172b]">

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-6">

              <div>
                <h2 className="text-xl font-bold">
                  Recent Transactions
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Track your latest wallet activity
                </p>
              </div>

              <Link
                to="/transactions"
                className="rounded-lg border border-violet-400/30 px-4 py-2 text-sm text-violet-300 transition hover:bg-violet-500/10"
              >
                View All →
              </Link>

            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">

                <thead className="bg-white/[0.03] text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-6 py-4">Transaction</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Type</th>
                    <th className="px-6 py-4 text-right">Amount</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/5">

                  {loading ? (
                    <tr>
                      <td
                        colSpan="4"
                        className="py-12 text-center text-slate-400"
                      >
                        Loading transactions...
                      </td>
                    </tr>
                  ) : transactions.length === 0 ? (
                    <tr>
                      <td
                        colSpan="4"
                        className="py-12 text-center text-slate-400"
                      >
                        No transactions found.
                      </td>
                    </tr>
                  ) : (
                    transactions.slice(0, 5).map((item, index) => {
                      const isIncome =
                        String(item.type || "").toLowerCase() === "income";

                      return (
                        <tr
                          key={item._id || item.id || index}
                          className="transition hover:bg-white/[0.03]"
                        >

                          <td className="px-6 py-5">
                            <div className="flex items-center gap-3">

                              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-lg text-violet-300">
                                ◈
                              </div>

                              <span className="font-medium text-slate-200">
                                {item.title ||
                                  item.description ||
                                  "Transaction"}
                              </span>

                            </div>
                          </td>

                          <td className="px-6 py-5 text-sm text-slate-400">
                            {item.category || "General"}
                          </td>

                          <td className="px-6 py-5">
                            <span
                              className={`rounded-full px-3 py-1 text-xs ${
                                isIncome
                                  ? "bg-emerald-400/10 text-emerald-400"
                                  : "bg-rose-400/10 text-rose-400"
                              }`}
                            >
                              {item.type || "Expense"}
                            </span>
                          </td>

                          <td
                            className={`px-6 py-5 text-right font-semibold ${
                              isIncome
                                ? "text-emerald-400"
                                : "text-rose-400"
                            }`}
                          >
                            {isIncome ? "+" : "-"}₹
                            {formatAmount(item.amount)}
                          </td>

                        </tr>
                      );
                    })
                  )}

                </tbody>
              </table>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-8 border-t border-white/10 py-6 text-center text-sm text-slate-500">
            © 2026 WalletWise. Your money, managed smarter.
          </footer>

        </main>
      </div>
    </div>
  );
}

export default Dashboard;
