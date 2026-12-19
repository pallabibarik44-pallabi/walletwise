
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const API_URL = "https://walletwise-fj4f.onrender.com/api/goal";
function Goal() {
  const [goals, setGoals] = useState([]);
  const [title, setTitle] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [savedAmount, setSavedAmount] = useState("");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const userId = 1;

  const formatCurrency = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(amount) || 0);

  const fetchGoals = async () => {
    try {
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to load goals.");
      }

      const data = await response.json();
      setGoals(data.goals || []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  const handleAddGoal = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    const target = Number(targetAmount);
    const saved = Number(savedAmount || 0);

    if (!title.trim()) {
      setError("Please enter a goal name.");
      return;
    }

    if (!Number.isFinite(target) || target <= 0) {
      setError("Target amount must be greater than zero.");
      return;
    }

    if (
      !Number.isFinite(saved) ||
      saved < 0 ||
      saved > target
    ) {
      setError(
        "Saved amount must be between zero and the target amount."
      );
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
          userId,
          title: title.trim(),
          targetAmount: target,
          savedAmount: saved,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to add goal.");
      }

      setGoals((previousGoals) => [
        data.goal,
        ...previousGoals,
      ]);

      setTitle("");
      setTargetAmount("");
      setSavedAmount("");

      setMessage("Goal added successfully!");
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  };

  const totalTarget = goals.reduce(
    (total, goal) =>
      total + Number(goal.targetAmount || 0),
    0
  );

  const totalSaved = goals.reduce(
    (total, goal) =>
      total + Number(goal.savedAmount || 0),
    0
  );

  const overallProgress =
    totalTarget > 0
      ? Math.min((totalSaved / totalTarget) * 100, 100)
      : 0;

  const remainingAmount = Math.max(
    totalTarget - totalSaved,
    0
  );

  return (
    <div className="min-h-screen bg-[#080b18] text-white">
      <Navbar />
      <Sidebar />

      <main className="ml-0 min-w-0 px-4 pb-10 pt-24 sm:px-6 lg:ml-64 lg:px-8">
        <div className="mx-auto max-w-6xl">

          {/* Page Heading */}
          <header className="mb-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
              WALLETWISE / FINANCIAL PLANNING
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              My Financial{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
                Goals
              </span>
            </h1>

            <p className="mt-3 text-sm leading-6 text-slate-400 sm:text-base">
              Plan your savings, track your progress, and turn
              your financial dreams into achievable goals.
            </p>
          </header>

          {/* Hero Banner */}
          <section className="relative mb-8 overflow-hidden rounded-3xl border border-indigo-400/20 bg-gradient-to-r from-[#252b70] via-[#343a91] to-[#542e9b] p-6 shadow-xl shadow-indigo-950/30 sm:p-8">
            <div className="relative z-10 flex items-center justify-between gap-5">
              <div>
                <p className="text-sm font-semibold tracking-wider text-cyan-200">
                  SMART MONEY MANAGEMENT
                </p>

                <h2 className="mt-3 max-w-xl text-2xl font-bold sm:text-3xl">
                  Make your dreams a financial reality.
                </h2>

                <p className="mt-3 max-w-xl text-sm leading-6 text-indigo-100">
                  Set your savings targets, monitor your progress
                  and achieve your financial goals step by step.
                </p>
              </div>

              <div className="hidden h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-4xl sm:flex">
                🎯
              </div>
            </div>

            <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full border-[25px] border-white/10" />
            <div className="pointer-events-none absolute -bottom-16 right-40 h-32 w-32 rounded-full bg-cyan-300/10" />
          </section>

          {/* Summary Cards */}
          <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

            <div className="rounded-2xl border border-slate-700/60 bg-[#11182b] p-6 shadow-lg transition hover:-translate-y-1 hover:border-blue-500/50">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-400">
                  Total Goals
                </p>

                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/15 text-2xl">
                  🎯
                </span>
              </div>

              <h2 className="mt-4 text-3xl font-extrabold text-white">
                {goals.length}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Your savings goals
              </p>
            </div>

            <div className="rounded-2xl border border-slate-700/60 bg-[#11182b] p-6 shadow-lg transition hover:-translate-y-1 hover:border-emerald-500/50">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-400">
                  Total Saved
                </p>

                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-2xl">
                  💰
                </span>
              </div>

              <h2 className="mt-4 break-words text-3xl font-extrabold text-emerald-400">
                {formatCurrency(totalSaved)}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Total amount saved
              </p>
            </div>

            <div className="rounded-2xl border border-slate-700/60 bg-[#11182b] p-6 shadow-lg transition hover:-translate-y-1 hover:border-violet-500/50 sm:col-span-2 xl:col-span-1">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-slate-400">
                  Overall Progress
                </p>

                <span className="text-sm font-bold text-cyan-400">
                  {Math.round(overallProgress)}%
                </span>
              </div>

              <h2 className="mt-4 break-words text-3xl font-extrabold text-white">
                {formatCurrency(remainingAmount)}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Amount remaining to save
              </p>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-500"
                  style={{
                    width: `${overallProgress}%`,
                  }}
                />
              </div>
            </div>
          </section>

          {/* Create Goal Form */}
          <section className="mb-10 rounded-3xl border border-slate-700/60 bg-[#11182b] p-5 shadow-xl sm:p-8">
            <div className="mb-7 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/15 text-2xl">
                ✨
              </div>

              <div>
                <h2 className="text-xl font-bold text-white">
                  Create a New Goal
                </h2>

                <p className="mt-1 text-sm text-slate-400">
                  Set a target and start planning your savings.
                </p>
              </div>
            </div>

            <form onSubmit={handleAddGoal}>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">

                <div>
                  <label
                    htmlFor="goalTitle"
                    className="mb-2 block text-sm font-semibold text-slate-300"
                  >
                    Goal Name
                  </label>

                  <input
                    id="goalTitle"
                    type="text"
                    placeholder="e.g. Buy a Laptop"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="w-full rounded-xl border border-slate-700 bg-[#0b1120] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="targetAmount"
                    className="mb-2 block text-sm font-semibold text-slate-300"
                  >
                    Target Amount (₹)
                  </label>

                  <input
                    id="targetAmount"
                    type="number"
                    min="1"
                    placeholder="80000"
                    value={targetAmount}
                    onChange={(e) =>
                      setTargetAmount(e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-700 bg-[#0b1120] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="savedAmount"
                    className="mb-2 block text-sm font-semibold text-slate-300"
                  >
                    Already Saved (₹)
                  </label>

                  <input
                    id="savedAmount"
                    type="number"
                    min="0"
                    placeholder="10000"
                    value={savedAmount}
                    onChange={(e) =>
                      setSavedAmount(e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-700 bg-[#0b1120] px-4 py-3.5 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10"
                  />
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="mt-5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-400"
                >
                  {error}
                </p>
              )}

              {message && (
                <p
                  role="status"
                  className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400"
                >
                  ✓ {message}
                </p>
              )}

              <div className="mt-6">
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-950/40 transition hover:-translate-y-0.5 hover:from-blue-500 hover:to-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? "Adding Goal..." : "+ Add Goal"}
                </button>
              </div>
            </form>
          </section>

          {/* Goals List */}
          <section>
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-white">
                  Your Goals
                </h2>

                <p className="mt-2 text-sm text-slate-400">
                  Track your progress towards each financial target.
                </p>
              </div>

              <span className="rounded-full border border-violet-500/20 bg-violet-500/10 px-4 py-2 text-sm font-semibold text-violet-300">
                {goals.length} Goals
              </span>
            </div>

            {loading ? (
              <div className="rounded-2xl border border-slate-700 bg-[#11182b] p-12 text-center">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-700 border-t-cyan-400" />
                <p className="mt-4 text-sm text-slate-400">
                  Loading your goals...
                </p>
              </div>
            ) : goals.length === 0 ? (
              <div className="rounded-2xl border-2 border-dashed border-slate-700 bg-[#11182b] px-6 py-14 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/15 text-3xl">
                  🎯
                </div>

                <h3 className="mt-5 text-lg font-bold text-white">
                  No goals yet
                </h3>

                <p className="mt-2 text-sm text-slate-400">
                  Add your first financial goal using the form above.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {goals.map((goal) => {
                  const target = Number(
                    goal.targetAmount || 0
                  );

                  const saved = Number(
                    goal.savedAmount || 0
                  );

                  const progress =
                    target > 0
                      ? Math.min((saved / target) * 100, 100)
                      : 0;

                  const remaining = Math.max(
                    target - saved,
                    0
                  );

                  const completed =
                    target > 0 && saved >= target;

                  return (
                    <article
                      key={goal._id}
                      className="rounded-2xl border border-slate-700/60 bg-[#11182b] p-6 shadow-lg transition duration-200 hover:-translate-y-1 hover:border-violet-500/50 hover:shadow-violet-950/20"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/15 text-xl">
                            🎯
                          </div>

                          <div className="min-w-0">
                            <h3 className="break-words text-lg font-bold text-white">
                              {goal.title}
                            </h3>

                            <p className="mt-1 text-xs text-slate-500">
                              Financial savings goal
                            </p>
                          </div>
                        </div>

                        <span
                          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                            completed
                              ? "bg-emerald-500/15 text-emerald-400"
                              : "bg-amber-500/15 text-amber-400"
                          }`}
                        >
                          {completed ? "Completed" : "In Progress"}
                        </span>
                      </div>

                      <div className="mt-7 flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs text-slate-400">
                            Amount Saved
                          </p>

                          <p className="mt-1 break-words text-xl font-bold text-emerald-400 sm:text-2xl">
                            {formatCurrency(saved)}
                          </p>
                        </div>

                        <div className="min-w-0 text-right">
                          <p className="text-xs text-slate-400">
                            Target Amount
                          </p>

                          <p className="mt-1 break-words font-semibold text-white">
                            {formatCurrency(target)}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-xs font-medium text-slate-400">
                            Savings Progress
                          </span>

                          <span className="text-sm font-bold text-cyan-400">
                            {Math.round(progress)}%
                          </span>
                        </div>

                        <div className="h-2.5 overflow-hidden rounded-full bg-slate-800">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 transition-all duration-500"
                            style={{
                              width: `${progress}%`,
                            }}
                          />
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-700/70 pt-4">
                        <span className="text-sm text-slate-400">
                          {completed ? "Goal achieved!" : "Still needed"}
                        </span>

                        <span className="text-sm font-bold text-white">
                          {formatCurrency(remaining)}
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Footer */}
          <footer className="mt-10 border-t border-slate-800 pt-5 text-center text-xs text-slate-500">
            WalletWise · Plan smarter. Save better. 💙
          </footer>
        </div>
      </main>
    </div>
  );
}

export default Goal;
