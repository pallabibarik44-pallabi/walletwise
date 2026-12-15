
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
    <div className="min-h-screen flex items-center justify-center md:justify-end p-3 sm:p-5 md:pr-[7%] relative overflow-hidden bg-[#080d1c]">

      {/* Background Image */}
      <img
        src="./image.png"
        alt="WalletWise background"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-[#080d1c]/15"></div>

      {/* Background Effects */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/15 rounded-full blur-[120px]"></div>
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-[120px]"></div>

      {/* Signup Card */}
      <div className="relative z-10 w-full max-w-[420px] max-h-[calc(100vh-24px)] overflow-y-auto bg-[#111a2e]/90 border border-white/15 rounded-[24px] shadow-2xl backdrop-blur-xl">

        {/* Header */}
        <div className="relative overflow-hidden px-7 py-6 bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 text-white">

          <div className="absolute -right-16 -top-16 w-40 h-40 border border-white/10 rounded-full"></div>

          <div className="relative z-10 flex items-center gap-3 mb-4">
            <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-2xl font-bold">
              W
            </div>

            <span className="text-xl font-bold">
              WalletWise
            </span>
          </div>

          <p className="text-cyan-300 text-[10px] font-semibold tracking-[2.5px] uppercase mb-2">
            Smart Money Management
          </p>

          <h1 className="text-2xl font-bold">
            Create Your Account
          </h1>

          <p className="mt-2 text-blue-100/80 text-sm leading-5">
            Start managing your money and build better financial habits.
          </p>
        </div>

        {/* Form */}
        <div className="px-7 py-6">

          <div className="mb-5">
            <p className="text-cyan-400 text-xs font-semibold tracking-widest uppercase mb-1">
              Join WalletWise
            </p>

            <h2 className="text-xl font-bold text-white">
              Sign Up
            </h2>

            <p className="mt-1 text-gray-400 text-sm">
              Enter your details to get started.
            </p>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">

          
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Full Name
              </label>

              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full bg-[#1b2942] border border-white/10 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Email Address
              </label>

              <input
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-[#1b2942] border border-white/10 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Password
              </label>

              <input
                type="password"
                placeholder="Create your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full bg-[#1b2942] border border-white/10 text-white placeholder-gray-500 rounded-xl px-4 py-3 text-sm outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10"
              />

              <p className="mt-2 text-[11px] text-gray-500">
                Minimum 6 characters required.
              </p>
            </div>

            {/* Error */}
            {error && (
              <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                {error}
              </p>
            )}

            {/* Success */}
            {message && (
              <p className="text-green-400 text-sm bg-green-500/10 border border-green-500/20 rounded-xl px-4 py-3">
                ✓ {message}
              </p>
            )}

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-3.5 rounded-xl text-sm shadow-lg shadow-blue-600/20 hover:shadow-cyan-500/30 hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-300"
            >
              Create WalletWise Account →
            </button>

          </form>

          {/* Login Link */}
          <div className="flex items-center gap-3 my-5">
            <div className="h-px bg-white/10 flex-1"></div>
            <span className="text-gray-500 text-[10px]">
              ALREADY A MEMBER?
            </span>
            <div className="h-px bg-white/10 flex-1"></div>
          </div>

          <p className="text-center text-gray-400 text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-cyan-400 font-semibold hover:text-cyan-300"
            >
              Login
            </Link>
          </p>
        </div>

        {/* Footer */}
        <div className="border-t border-white/10 px-5 py-3 text-center">
          <p className="text-gray-500 text-[10px]">
            © 2026 WalletWise. All rights reserved.
          </p>
        </div>

      </div>
    </div>
  );
}

export default Signup;
