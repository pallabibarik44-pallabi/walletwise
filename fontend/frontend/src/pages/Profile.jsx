
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function Profile() {
  const { user, login, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleEdit = () => {
    setName(user.name);
    setEmail(user.email);
    setError("");
    setMessage("");
    setIsEditing(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!name.trim() || !email.trim()) {
      setError("Name and email are required");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
`https://walletwise-fj4f.onrender.com/api/auth/profile/${user.id}`,        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
          }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Profile update failed");
        return;
      }

      login(data.user);
      setIsEditing(false);
      setMessage("Profile updated successfully!");
    } catch (err) {
      console.log("Profile Update Error:", err);
      setError("Unable to update profile. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-gray-600">
          Please login to view your profile.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f7fc]">
      <Navbar />

      <div className="flex pt-16">
        <Sidebar />

        <main className="ml-56 min-w-0 flex-1 px-4 pb-8 pt-8 sm:ml-64 sm:px-6 lg:px-10">
          <div className="mx-auto max-w-3xl">

            {/* Page Heading */}
            <div className="mb-6">
              <p className="mb-1 text-xs font-bold tracking-[3px] text-indigo-600">
                WALLETWISE / ACCOUNT
              </p>

              <h1 className="text-3xl font-extrabold text-slate-900">
                My Profile
              </h1>

              <p className="mt-1 text-sm text-slate-500">
                Manage your personal information and account settings.
              </p>
            </div>

            {/* Single Profile Card */}
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">

              {/* Combined Welcome + Member Banner */}
              <div className="relative overflow-hidden bg-gradient-to-r from-indigo-900 via-indigo-700 to-violet-600 px-6 py-6 text-white sm:px-7">

                <div className="relative z-10 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold tracking-[3px] text-indigo-200">
                      WALLETWISE MEMBER
                    </p>

                    <h2 className="mt-2 text-xl font-extrabold sm:text-2xl">
                      Welcome to Your Profile!
                    </h2>

                    <p className="mt-2 max-w-md text-xs leading-5 text-indigo-100 sm:text-sm">
                      Keep your account information updated and
                      manage your personal details with ease.
                    </p>
                  </div>

                  <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-3xl sm:flex">
                    👤
                  </div>
                </div>

                {/* Background Decoration */}
                <div className="pointer-events-none absolute -right-12 -top-20 h-52 w-52 rounded-full border-[25px] border-white/10" />
                <div className="pointer-events-none absolute -bottom-16 right-36 h-32 w-32 rounded-full bg-white/5 blur-xl" />
              </div>

              {/* Profile Content */}
              <div className="px-5 py-5 sm:px-7">

                {/* User Details */}
                <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                  <div className="flex min-w-0 items-center gap-4">

                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-gradient-to-br from-indigo-100 to-violet-200 text-3xl font-extrabold uppercase text-indigo-700 shadow-md">
                      {user.name?.charAt(0) || "U"}
                    </div>

                    <div className="min-w-0">
                      <h2 className="break-words text-xl font-extrabold text-slate-900">
                        {user.name}
                      </h2>

                      <p className="mt-1 break-all text-xs text-slate-500">
                        {user.email}
                      </p>

                      <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        Active Account
                      </span>
                    </div>
                  </div>

                  {!isEditing && (
                    <button
                      onClick={handleEdit}
                      className="w-fit rounded-lg bg-indigo-600 px-4 py-2.5 text-xs font-bold text-white shadow-md transition hover:bg-indigo-700"
                    >
                      ✏️ Edit Profile
                    </button>
                  )}
                </div>

                <div className="mb-5 border-t border-slate-100" />

                {/* Success Message */}
                {message && (
                  <div
                    role="status"
                    className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-700"
                  >
                    ✓ {message}
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div
                    role="alert"
                    className="mb-4 rounded-lg border border-rose-200 bg-rose-50 p-3 text-sm font-semibold text-rose-700"
                  >
                    {error}
                  </div>
                )}

                {/* Edit Form */}
                {isEditing ? (
                  <div className="mx-auto max-w-xl">
                    <form onSubmit={handleUpdate}>
                      <div className="mb-5">
                        <h3 className="text-lg font-extrabold text-slate-900">
                          Edit Personal Information
                        </h3>

                        <p className="mt-1 text-xs text-slate-500">
                          Update your account details below.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label className="mb-2 block text-xs font-bold text-slate-700">
                            Full Name
                          </label>

                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Enter your name"
                            required
                            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                          />
                        </div>

                        <div>
                          <label className="mb-2 block text-xs font-bold text-slate-700">
                            Email Address
                          </label>

                          <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Enter your email"
                            required
                            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                          />
                        </div>
                      </div>

                      <div className="mt-5 flex flex-wrap gap-3">
                        <button
                          type="submit"
                          disabled={loading}
                          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-indigo-700 disabled:opacity-60"
                        >
                          {loading ? "Saving..." : "✓ Save Changes"}
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setIsEditing(false);
                            setName(user.name);
                            setEmail(user.email);
                            setError("");
                          }}
                          className="rounded-lg border border-slate-200 px-5 py-2.5 text-xs font-bold text-slate-600 transition hover:bg-slate-50"
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  </div>
                ) : (
                  <>
                    {/* Personal Information */}
                    <div className="mb-5">
                      <h3 className="text-lg font-extrabold text-slate-900">
                        Personal Information
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        Your registered account details.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                      <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:border-indigo-200 hover:bg-indigo-50/50">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-lg">
                            👤
                          </span>

                          <div className="min-w-0">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              Full Name
                            </p>

                            <p className="mt-1 break-words text-sm font-bold text-slate-800">
                              {user.name}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:border-violet-200 hover:bg-violet-50/50">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-lg">
                            ✉️
                          </span>

                          <div className="min-w-0">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              Email Address
                            </p>

                            <p className="mt-1 break-all text-sm font-bold text-slate-800">
                              {user.email}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:border-sky-200 hover:bg-sky-50/50">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-lg">
                            🆔
                          </span>

                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              User ID
                            </p>

                            <p className="mt-1 break-all text-sm font-bold text-slate-800">
                              #{user.id}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl border border-slate-100 bg-slate-50 p-4 transition hover:border-emerald-200 hover:bg-emerald-50/50">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-lg">
                            🛡️
                          </span>

                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                              Account Status
                            </p>

                            <p className="mt-1 text-sm font-bold text-emerald-600">
                              Active
                            </p>
                          </div>
                        </div>
                      </div>

                    </div>
                  </>
                )}

                {/* Logout */}
                <div className="mt-7 flex flex-col gap-3 rounded-xl border border-rose-100 bg-rose-50/70 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-800">
                      Sign out of your account
                    </h3>

                    <p className="mt-1 text-xs text-slate-500">
                      You can log in again whenever you want.
                    </p>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="w-fit rounded-lg bg-rose-600 px-5 py-2.5 text-xs font-bold text-white transition hover:bg-rose-700"
                  >
                    ↪ Logout
                  </button>
                </div>

              </div>
            </section>

            {/* Footer */}
            <footer className="mt-6 pb-4 text-center text-xs text-slate-400">
              WalletWise · Your money, managed smarter. 💙
            </footer>

          </div>
        </main>
      </div>
    </div>
  );
}

export default Profile;
