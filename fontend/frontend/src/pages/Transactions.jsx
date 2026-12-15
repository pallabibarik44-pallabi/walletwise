
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Transactions() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const categories =
    type === "income"
      ? [
          { value: "Salary", label: "💼 Salary" },
          { value: "Business", label: "🏢 Business" },
          { value: "Investment", label: "📈 Investment" },
          { value: "Other Income", label: "💰 Other Income" },
        ]
      : [
          { value: "Food", label: "🍔 Food" },
          { value: "Rent", label: "🏠 Rent" },
          { value: "Travel", label: "🚗 Travel" },
          { value: "Shopping", label: "🛍️ Shopping" },
          { value: "Bills", label: "🧾 Bills" },
          { value: "Health", label: "🏥 Health" },
          { value: "Education", label: "📚 Education" },
          { value: "Other Expense", label: "📦 Other Expense" },
        ];

  const handleTypeChange = (newType) => {
    setType(newType);
    setCategory("");
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    if (
      !title.trim() ||
      !amount ||
      Number(amount) <= 0 ||
      !category
    ) {
      setMessage("Please fill in all fields correctly.");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        "http://localhost:9000/api/transactions",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: title.trim(),
            amount: Number(amount),
            type,
            category,
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Transaction could not be added."
        );
      }

      setMessage("success");

      setTitle("");
      setAmount("");
      setType("expense");
      setCategory("");

      setTimeout(() => {
        navigate("/");
      }, 1200);
    } catch (error) {
      console.error("Transaction error:", error);
      setMessage(error.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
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
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <span className="text-cyan-400">WALLETWISE</span>
                <span className="text-slate-600">/</span>
                <span className="text-slate-400">Transactions</span>
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Add{" "}
                <span className="bg-gradient-to-r from-cyan-400 to-violet-400 bg-clip-text text-transparent">
                  Transaction
                </span>
              </h1>

              <p className="mt-2 text-sm leading-6 text-slate-400 sm:text-base">
                Every rupee counts. Record your money and stay
                in control of your finances.
              </p>
            </div>

            {/* Gradient Banner */}
            <section className="relative mb-8 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-r from-[#172b63] via-[#303477] to-[#452c82] p-6 shadow-xl sm:p-8">

              <div className="relative z-10 flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium tracking-wider text-cyan-200">
                    YOUR MONEY, YOUR CONTROL
                  </p>

                  <h2 className="mt-3 max-w-lg text-2xl font-bold sm:text-3xl">
                    Make every transaction count.
                  </h2>

                  <p className="mt-3 max-w-lg text-sm leading-6 text-blue-100/70">
                    Track your income, manage expenses and build
                    healthier financial habits.
                  </p>
                </div>

                <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-4xl shadow-inner sm:flex">
                  💳
                </div>
              </div>

              <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full border-[25px] border-white/10" />
              <div className="pointer-events-none absolute -bottom-16 right-40 h-32 w-32 rounded-full bg-white/5" />
            </section>

            {/* Form Layout */}
            <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-5">

              {/* Main Form */}
              <section className="rounded-3xl border border-white/10 bg-[#11172b] p-5 shadow-xl sm:p-8 lg:col-span-3">

                <div className="mb-7 flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/10 text-2xl">
                    ✨
                  </div>

                  <div>
                    <h2 className="text-xl font-bold text-white">
                      Transaction Details
                    </h2>

                    <p className="mt-1 text-sm text-slate-400">
                      Fill in the details below.
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">

                  {/* Transaction Type */}
                  <div>
                    <label className="mb-3 block text-sm font-semibold text-slate-300">
                      Transaction Type
                    </label>

                    <div className="grid grid-cols-2 gap-3">

                      <button
                        type="button"
                        onClick={() => handleTypeChange("expense")}
                        className={`flex items-center justify-center gap-2 rounded-2xl border-2 p-4 font-semibold transition duration-200 ${
                          type === "expense"
                            ? "border-rose-500 bg-rose-500/10 text-rose-300 shadow-lg shadow-rose-950/20"
                            : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-rose-500/40 hover:bg-rose-500/5"
                        }`}
                      >
                        <span className="text-xl">↘</span>
                        Expense
                      </button>

                      <button
                        type="button"
                        onClick={() => handleTypeChange("income")}
                        className={`flex items-center justify-center gap-2 rounded-2xl border-2 p-4 font-semibold transition duration-200 ${
                          type === "income"
                            ? "border-emerald-500 bg-emerald-500/10 text-emerald-300 shadow-lg shadow-emerald-950/20"
                            : "border-white/10 bg-white/[0.02] text-slate-400 hover:border-emerald-500/40 hover:bg-emerald-500/5"
                        }`}
                      >
                        <span className="text-xl">↗</span>
                        Income
                      </button>

                    </div>
                  </div>

                  {/* Title */}
                  <div>
                    <label
                      htmlFor="transaction-title"
                      className="mb-2 block text-sm font-semibold text-slate-300"
                    >
                      Transaction Name
                    </label>

                    <input
                      id="transaction-title"
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder={
                        type === "income"
                          ? "e.g. Monthly Salary"
                          : "e.g. Grocery Shopping"
                      }
                      maxLength={100}
                      className="w-full rounded-xl border border-white/10 bg-[#080e20] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-500 focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                      required
                    />
                  </div>

                  {/* Amount */}
                  <div>
                    <label
                      htmlFor="transaction-amount"
                      className="mb-2 block text-sm font-semibold text-slate-300"
                    >
                      Amount
                    </label>

                    <div className="flex overflow-hidden rounded-xl border border-white/10 bg-[#080e20] transition focus-within:border-violet-500 focus-within:ring-4 focus-within:ring-violet-500/10">

                      <div className="flex items-center border-r border-white/10 bg-white/[0.03] px-4 text-lg font-bold text-cyan-400">
                        ₹
                      </div>

                      <input
                        id="transaction-amount"
                        type="number"
                        min="0.01"
                        step="0.01"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="w-full bg-transparent px-4 py-3.5 text-lg font-semibold text-white outline-none placeholder:text-slate-500"
                        required
                      />

                    </div>

                    <p className="mt-2 text-xs text-slate-500">
                      Enter the amount in Indian Rupees (INR).
                    </p>
                  </div>

                  {/* Category */}
                  <div>
                    <label
                      htmlFor="transaction-category"
                      className="mb-2 block text-sm font-semibold text-slate-300"
                    >
                      Category
                    </label>

                    <select
                      id="transaction-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-full rounded-xl border border-white/10 bg-[#080e20] px-4 py-3.5 text-slate-200 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-500/10"
                      required
                    >
                      <option value="">Choose a category</option>

                      {categories.map((item) => (
                        <option
                          key={item.value}
                          value={item.value}
                          className="bg-[#11172b]"
                        >
                          {item.label}
                        </option>
                      ))}
                    </select>

                    <p className="mt-2 text-xs text-slate-500">
                      Choose the category that best describes
                      this transaction.
                    </p>
                  </div>

                  {/* Success / Error */}
                  {message && (
                    <div
                      role="status"
                      className={`rounded-xl border p-4 text-sm font-medium ${
                        message === "success"
                          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                          : "border-rose-500/30 bg-rose-500/10 text-rose-300"
                      }`}
                    >
                      {message === "success"
                        ? "✓ Transaction added successfully! Redirecting to Dashboard..."
                        : message}
                    </div>
                  )}

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className={`flex w-full items-center justify-center gap-2 rounded-xl px-5 py-4 font-bold text-white shadow-lg transition duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 ${
                      type === "income"
                        ? "bg-gradient-to-r from-emerald-600 to-teal-600 shadow-emerald-950/30 hover:from-emerald-500 hover:to-teal-500"
                        : "bg-gradient-to-r from-blue-600 to-violet-600 shadow-blue-950/30 hover:from-blue-500 hover:to-violet-500"
                    }`}
                  >
                    {loading ? (
                      <>
                        <span className="animate-spin">⏳</span>
                        Saving Transaction...
                      </>
                    ) : (
                      <>
                        <span className="text-xl">+</span>
                        Add {type === "income" ? "Income" : "Expense"}
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("/")}
                    className="w-full rounded-xl border border-white/10 px-5 py-3 font-semibold text-slate-300 transition hover:border-violet-400/40 hover:bg-white/5 hover:text-white"
                  >
                    ← Back to Dashboard
                  </button>

                </form>
              </section>

              {/* Right Information Panel */}
              <aside className="space-y-5 lg:col-span-2">

                {/* Preview Card */}
                <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#11172b] shadow-xl">

                  <div
                    className={`p-6 text-white ${
                      type === "income"
                        ? "bg-gradient-to-br from-emerald-600 to-teal-700"
                        : "bg-gradient-to-br from-[#273a79] via-[#4141a0] to-[#30245f]"
                    }`}
                  >
                    <p className="text-sm font-medium tracking-wider text-white/70">
                      TRANSACTION PREVIEW
                    </p>

                    <div className="mt-5 flex items-center justify-between gap-3">

                      <div className="min-w-0">
                        <p className="break-words text-sm text-white/80">
                          {title.trim() || "Your transaction"}
                        </p>

                        <h3 className="mt-2 break-all text-3xl font-extrabold">
                          {type === "income" ? "+" : "−"}₹
                          {Number(amount || 0).toLocaleString(
                            "en-IN",
                            { maximumFractionDigits: 2 }
                          )}
                        </h3>
                      </div>

                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-3xl">
                        {type === "income" ? "💰" : "💸"}
                      </div>

                    </div>
                  </div>

                  <div className="space-y-4 p-6">

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-slate-400">
                        Transaction type
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${
                          type === "income"
                            ? "bg-emerald-500/10 text-emerald-400"
                            : "bg-rose-500/10 text-rose-400"
                        }`}
                      >
                        {type}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-slate-400">
                        Category
                      </span>

                      <span className="max-w-[60%] break-words text-right text-sm font-semibold text-slate-200">
                        {categories.find(
                          (item) => item.value === category
                        )?.label || "Not selected"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm text-slate-400">
                        Currency
                      </span>

                      <span className="text-sm font-semibold text-slate-200">
                        INR (₹)
                      </span>
                    </div>

                  </div>
                </div>

                {/* Smart Money Tip */}
                <div className="rounded-3xl border border-amber-400/20 bg-gradient-to-br from-[#292319] to-[#171923] p-6">

                  <div className="flex items-start gap-3">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-400/10 text-2xl">
                      💡
                    </div>

                    <div>
                      <h3 className="font-bold text-amber-300">
                        Smart Money Tip
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-slate-400">
                        Record transactions regularly to understand
                        your spending habits and make better financial
                        decisions.
                      </p>
                    </div>

                  </div>
                </div>

                {/* Privacy Card */}
                <div className="rounded-3xl border border-white/10 bg-[#11172b] p-5">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-500/10 text-xl">
                      🔒
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-white">
                        Stay Organized
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-slate-400">
                        Keep your income and expenses categorized
                        for clearer financial tracking.
                      </p>
                    </div>

                  </div>
                </div>

              </aside>
            </div>

            {/* Footer */}
            <footer className="mt-10 border-t border-white/10 py-6 text-center text-xs text-slate-500">
              WalletWise · Your money, managed smarter. 💙
            </footer>

          </div>
        </main>
      </div>
    </div>
  );
}

export default Transactions;
