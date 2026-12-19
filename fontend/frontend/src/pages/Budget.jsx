
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const API_URL = "https://walletwise-fj4f.onrender.com/api/budgets";
const budgetCategories = [
  "Food",
  "Rent",
  "Travel",
  "Shopping",
  "Bills",
  "Health",
  "Education",
  "Entertainment",
  "Other",
];

function Budget() {
  const [budgets, setBudgets] = useState([]);
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const fetchBudgets = async () => {
    try {
      setError("");

      const response = await fetch(API_URL);
      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Failed to fetch budgets");
      }

      setBudgets(data.budgets || []);
    } catch (err) {
      setError(err.message || "Could not connect to the server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (!category || !amount || Number(amount) <= 0) {
      setError("Please select a category and enter a valid amount.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          category,
          amount: Number(amount),
          userId: 1,
        }),
      });

      const data = await response.json();

      if (!response.ok || data.success === false) {
        throw new Error(data.message || "Failed to add budget");
      }

      setMessage("Budget added successfully!");
      setCategory("");
      setAmount("");

      await fetchBudgets();
    } catch (err) {
      setError(err.message || "Could not add budget");
    } finally {
      setSubmitting(false);
    }
  };

  const formatAmount = (value) =>
    Number(value || 0).toLocaleString("en-IN", {
      maximumFractionDigits: 2,
    });

  const totalBudget = budgets.reduce(
    (total, budget) => total + Number(budget.amount || 0),
    0
  );

  const getCategoryIcon = (name) => {
    const icons = {
      Food: "🍔",
      Rent: "🏠",
      Travel: "🚗",
      Shopping: "🛍️",
      Bills: "🧾",
      Health: "🏥",
      Education: "📚",
      Entertainment: "🎬",
      Other: "💳",
    };

    return icons[name] || "💰";
  };

  return (
    <div className="min-h-screen bg-[#080b18] text-white">
      <Navbar />

      <div className="flex min-h-screen bg-[#080b18] pt-16">
        <Sidebar />

        <main className="ml-56 min-w-0 flex-1 px-4 py-8 sm:ml-64 sm:px-6 lg:px-8">

          <div className="mx-auto max-w-6xl">

            {/* Page Heading */}
            <div className="mb-8">
              <p className="mb-3 text-sm font-semibold tracking-wider">
                <span className="text-cyan-400">WALLETWISE</span>
                <span className="mx-2 text-slate-600">/</span>
                <span className="text-slate-400">BUDGETS</span>
              </p>

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Budget{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                  Management
                </span>
              </h1>

              <p className="mt-2 text-sm text-slate-400 sm:text-base">
                Plan your spending, manage your money, and stay on track.
              </p>
            </div>

            {/* Gradient Banner */}
            <section className="relative mb-8 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[#172b63] via-[#303477] to-[#452c82] p-6 shadow-xl sm:p-8">

              <div className="relative z-10 flex items-center justify-between gap-5">

                <div>
                  <p className="text-sm font-medium tracking-wider text-cyan-200">
                    SMART MONEY MANAGEMENT
                  </p>

                  <h2 className="mt-3 max-w-xl text-2xl font-bold sm:text-3xl">
                    Give every rupee a purpose.
                  </h2>

                  <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100/70 sm:text-base">
                    Create category-wise budgets and make more confident
                    financial decisions.
                  </p>
                </div>

                <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-4xl sm:flex">
                  🎯
                </div>

              </div>

              <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full border-[25px] border-white/10" />
              <div className="pointer-events-none absolute -bottom-16 right-40 h-32 w-32 rounded-full bg-white/5" />

            </section>

            {/* Summary Cards */}
            <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2">

              {/* Total Budgets */}
              <div className="rounded-2xl border border-white/10 bg-[#11172b] p-6 shadow-xl transition duration-200 hover:-translate-y-1 hover:border-violet-400/30">

                <div className="flex items-start justify-between">

                  <div>
                    <p className="text-sm font-medium text-slate-400">
                      Total Budgets
                    </p>

                    <h3 className="mt-3 text-3xl font-extrabold text-cyan-400">
                      {budgets.length}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      Categories planned
                    </p>
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-2xl">
                    📊
                  </div>

                </div>
              </div>

              {/* Total Budget Amount */}
              <div className="rounded-2xl border border-white/10 bg-[#11172b] p-6 shadow-xl transition duration-200 hover:-translate-y-1 hover:border-emerald-400/30">

                <div className="flex items-start justify-between">

                  <div>
                    <p className="text-sm font-medium text-slate-400">
                      Total Budget Amount
                    </p>

                    <h3 className="mt-3 break-words text-3xl font-extrabold text-emerald-400">
                      ₹{formatAmount(totalBudget)}
                    </h3>

                    <p className="mt-2 text-sm text-slate-500">
                      Combined planned budget
                    </p>
                  </div>

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-2xl">
                    💰
                  </div>

                </div>
              </div>

            </section>

            {/* Add Budget Form */}
            <section className="mb-8 rounded-3xl border border-white/10 bg-[#11172b] p-5 shadow-xl sm:p-8">

              <div className="mb-7 flex items-center gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/10 text-2xl">
                  ✨
                </div>

                <div>
                  <h2 className="text-xl font-bold text-white">
                    Create a Budget
                  </h2>

                  <p className="mt-1 text-sm text-slate-400">
                    Choose a category and set your spending limit.
                  </p>
                </div>

              </div>

              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 items-end gap-5 md:grid-cols-3"
              >

                {/* Category */}
                <div>
                  <label
                    htmlFor="budget-category"
                    className="mb-2 block text-sm font-semibold text-slate-300"
                  >
                    Budget Category
                  </label>

                  <select
                    id="budget-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-white/10 bg-[#080e20] px-4 py-3.5 text-slate-200 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                    required
                  >
                    <option value="">Select a category</option>

                    {budgetCategories.map((item) => (
                      <option
                        key={item}
                        value={item}
                        className="bg-[#11172b]"
                      >
                        {getCategoryIcon(item)} {item}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Amount */}
                <div>
                  <label
                    htmlFor="budget-amount"
                    className="mb-2 block text-sm font-semibold text-slate-300"
                  >
                    Budget Amount (₹)
                  </label>

                  <div className="flex overflow-hidden rounded-xl border border-white/10 bg-[#080e20] transition focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-500/10">

                    <span className="flex items-center border-r border-white/10 bg-white/[0.03] px-4 font-bold text-cyan-400">
                      ₹
                    </span>

                    <input
                      id="budget-amount"
                      type="number"
                      placeholder="e.g. 5000"
                      min="1"
                      step="0.01"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full bg-transparent px-4 py-3.5 text-white outline-none placeholder:text-slate-500"
                      required
                    />

                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-5 py-3.5 font-bold text-white shadow-lg shadow-blue-950/30 transition hover:-translate-y-0.5 hover:from-blue-500 hover:to-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    "Adding Budget..."
                  ) : (
                    <>
                      <span className="text-xl">+</span>
                      Add Budget
                    </>
                  )}
                </button>

              </form>

              {/* Success Message */}
              {message && (
                <div
                  role="status"
                  className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm font-medium text-emerald-300"
                >
                  ✓ {message}
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div
                  role="alert"
                  className="mt-5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm font-medium text-rose-300"
                >
                  {error}
                </div>
              )}

            </section>

            {/* Budget List */}
            <section className="rounded-3xl border border-white/10 bg-[#11172b] p-5 shadow-xl sm:p-8">

              <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">

                <div>
                  <h2 className="text-xl font-bold text-white">
                    Your Budgets
                  </h2>

                  <p className="mt-1 text-sm text-slate-400">
                    Your saved category-wise spending plans.
                  </p>
                </div>

                <span className="self-start rounded-full border border-violet-400/20 bg-violet-500/10 px-4 py-2 text-sm font-semibold text-violet-300 sm:self-auto">
                  {budgets.length} {budgets.length === 1 ? "Budget" : "Budgets"}
                </span>

              </div>

              {loading ? (

                <div className="py-12 text-center">

                  <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-violet-500/20 border-t-violet-500" />

                  <p className="mt-4 text-sm text-slate-400">
                    Loading your budgets...
                  </p>

                </div>

              ) : budgets.length === 0 ? (

                <div className="rounded-2xl border-2 border-dashed border-white/10 bg-[#080e20] px-5 py-12 text-center">

                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/10 text-3xl">
                    🎯
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-white">
                    No budgets yet
                  </h3>

                  <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-400">
                    Start planning your finances by creating your first
                    category-wise budget above.
                  </p>

                </div>

              ) : (

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                  {budgets.map((budget) => (

                    <article
                      key={budget._id}
                      className="group rounded-2xl border border-white/10 bg-[#080e20] p-5 transition duration-200 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-xl hover:shadow-violet-950/20"
                    >

                      <div className="flex items-start justify-between gap-3">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-violet-400/10 bg-violet-500/10 text-2xl transition group-hover:bg-violet-500/20">
                          {getCategoryIcon(budget.category)}
                        </div>

                        <span className="rounded-full border border-emerald-400/20 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                          ● Active
                        </span>

                      </div>

                      <p className="mt-5 text-sm text-slate-500">
                        Budget Category
                      </p>

                      <h3 className="mt-1 break-words text-xl font-bold text-white">
                        {budget.category}
                      </h3>

                      <div className="mt-5 border-t border-white/10 pt-4">

                        <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                          Planned Amount
                        </p>

                        <p className="mt-2 break-words text-2xl font-extrabold text-cyan-400">
                          ₹{formatAmount(budget.amount)}
                        </p>

                      </div>

                      <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10">
                        <div className="h-full w-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
                      </div>

                      <p className="mt-2 text-xs text-slate-500">
                        Budget created successfully
                      </p>

                    </article>

                  ))}

                </div>

              )}

            </section>

            {/* Footer */}
            <footer className="mt-8 border-t border-white/10 py-6 text-center text-xs text-slate-500">
              WalletWise · Plan smarter. Spend wiser. 💙
            </footer>

          </div>
        </main>
      </div>
    </div>
  );
}

export default Budget;
