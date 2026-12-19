
import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const res = await fetch("http://localhost:9000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Signup failed");
        return;
      }

      setMessage("Signup successful!");
      login(data.user);

      setTimeout(() => {
        navigate("/");
      }, 1000);

    } catch (err) {
      console.log("Signup Error:", err);
      setError("Signup request failed. Please try again.");
    }
  };

  return (
    <div className="relative flex h-dvh w-full items-center justify-center overflow-hidden bg-[#080d1c] px-3 py-2 sm:px-5 md:justify-end md:pr-[7%]">

      {/* Background Image - Lazy Loading */}
      <img
        src="./image.png"
        alt="WalletWise background"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#080d1c]/15"></div>

      {/* Background Effects */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-blue-600/15 blur-[120px]"></div>
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-indigo-600/15 blur-[120px]"></div>

      {/* Signup Card */}
      <div className="signup-card relative z-10 w-full max-w-[380px] max-h-[calc(100dvh-16px)] overflow-y-auto rounded-[20px] border border-white/15 bg-[#111a2e]/90 shadow-2xl backdrop-blur-xl">

        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 px-5 py-4 text-white">

          <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full border border-white/10"></div>

          <div className="relative z-10 mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-white/15 text-xl font-bold">
              W
            </div>

            <span className="text-lg font-bold">
              WalletWise
            </span>
          </div>

          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-[2px] text-cyan-300">
            Smart Money Management
          </p>

          <h1 className="text-xl font-bold">
            Create Your Account
          </h1>

          <p className="mt-1 text-xs leading-5 text-blue-100/80">
            Start managing your money and build better financial habits.
          </p>
        </div>

        {/* Form */}
        <div className="px-5 py-4">

          <div className="mb-3">
            <p className="mb-1 text-[11px] font-semibold uppercase tracking-widest text-cyan-400">
              Join WalletWise
            </p>

            <h2 className="text-lg font-bold text-white">
              Sign Up
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Enter your details to get started.
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-2.5">

            {/* Full Name */}
            <div>
              <label className="mb-1 block text-xs font-medium text-gray-300">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full rounded-lg border border-white/10 bg-[#1b2942] px-3 py-2 text-xs text-white outline-none transition placeholder:text-gray-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
              />
            </div>

            {/* Email */}
            <div>
              <label className="mb-1 block text-xs font-medium text-gray-300">
                Email Address
              </label>

              <input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full rounded-lg border border-white/10 bg-[#1b2942] px-3 py-2 text-xs text-white outline-none transition placeholder:text-gray-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
              />
            </div>

            {/* Password */}
            <div>
              <label className="mb-1 block text-xs font-medium text-gray-300">
                Password
              </label>

              <input
                type="password"
                placeholder="Create your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full rounded-lg border border-white/10 bg-[#1b2942] px-3 py-2 text-xs text-white outline-none transition placeholder:text-gray-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
              />

              <p className="mt-1 text-[10px] text-gray-500">
                Minimum 6 characters required.
              </p>
            </div>

            {/* Error */}
            {error && (
              <p className="rounded-lg border border-red-500/20 bg-red-500/10 px-3 py-2 text-xs text-red-400">
                {error}
              </p>
            )}

            {/* Success */}
            {message && (
              <p className="rounded-lg border border-green-500/20 bg-green-500/10 px-3 py-2 text-xs text-green-400">
                ✓ {message}
              </p>
            )}

            {/* Button */}
            <button
              type="submit"
              className="w-full rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 py-2.5 text-xs font-bold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-cyan-500/30 active:scale-[0.98]"
            >
              Create WalletWise Account →
            </button>

          </form>

          {/* Login Link */}
          <div className="my-3 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/10"></div>

            <span className="text-[9px] text-gray-500">
              ALREADY A MEMBER?
            </span>

            <div className="h-px flex-1 bg-white/10"></div>
          </div>

          <p className="text-center text-xs text-gray-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-cyan-400 hover:text-cyan-300"
            >
              Login
            </Link>
          </p>

        </div>

        {/* Footer */}
        <div className="border-t border-white/10 px-4 py-2 text-center">
          <p className="text-[9px] text-gray-500">
            © 2026 WalletWise. All rights reserved.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Signup;
