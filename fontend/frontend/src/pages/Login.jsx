
import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch(
        "https://walletwise-fj4f.onrender.com/api/auth/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Login failed");
        return;
      }

      login(data.user);
      navigate("/");
    } catch (err) {
      console.log("Login Error:", err);
      setError("Login request failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 relative overflow-hidden bg-[#080d1c]">

      {/* Background Image */}
      <img
        src="./image.png"
        alt="WalletWise background"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#080d1c]/25"></div>

      {/* Background Effects */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/15 rounded-full blur-[120px]"></div>

      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-indigo-600/15 rounded-full blur-[120px]"></div>

      {/* Main Login Container */}
      <div className="relative z-10 w-full max-w-4xl md:translate-x-16 min-h-[500px] grid grid-cols-1 md:grid-cols-2 bg-white/5 border border-white/10 rounded-[26px] overflow-hidden shadow-2xl backdrop-blur-xl">

        {/* LEFT SIDE */}
        <div className="hidden md:flex flex-col justify-between p-8 bg-gradient-to-br from-blue-700 via-blue-800 to-indigo-950 text-white relative overflow-hidden">

          <div className="absolute -right-24 top-28 w-72 h-72 border border-white/10 rounded-full"></div>

          <div className="absolute -right-12 top-40 w-52 h-52 border border-white/10 rounded-full"></div>

          <div className="absolute bottom-16 -left-20 w-56 h-56 bg-cyan-400/10 rounded-full blur-3xl"></div>

          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center text-2xl font-bold">
                W
              </div>

              <span className="text-xl font-bold tracking-wide">
                WalletWise
              </span>
            </div>
          </div>

          <div className="relative z-10">
            <p className="text-blue-200 text-xs font-semibold tracking-[3px] uppercase mb-4">
              Smart Money Management
            </p>

            <h1 className="text-3xl lg:text-4xl font-bold leading-tight mb-5">
              Smart Choices.
              <br />
              Better Savings.
              <br />
              <span className="text-cyan-300">
                Brighter Tomorrow.
              </span>
            </h1>

            <p className="text-blue-100/80 leading-6 max-w-sm text-sm">
              Take control of your finances, track your expenses
              and make smarter financial decisions every day.
            </p>

            <div className="mt-7 flex items-center gap-3">
              <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full bg-cyan-300 border-2 border-blue-800"></div>

                <div className="w-8 h-8 rounded-full bg-indigo-300 border-2 border-blue-800"></div>

                <div className="w-8 h-8 rounded-full bg-purple-300 border-2 border-blue-800"></div>
              </div>

              <p className="text-xs text-blue-100">
                Your journey to smarter finances starts here.
              </p>
            </div>
          </div>

          <p className="relative z-10 text-blue-200/60 text-xs">
            © 2026 WalletWise. All rights reserved.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center justify-center p-6 sm:p-8 bg-[#111a2e]/75">

          <div className="w-full max-w-sm">

            {/* Mobile Logo */}
            <div className="flex md:hidden items-center justify-center gap-3 mb-7">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold">
                W
              </div>

              <span className="text-xl font-bold text-white">
                WalletWise
              </span>
            </div>

            <div className="mb-6">
              <p className="text-cyan-400 text-xs font-semibold tracking-widest uppercase mb-3">
                Welcome Back
              </p>

              <h2 className="text-3xl font-bold text-white mb-2">
                Login to your account
              </h2>

              <p className="text-gray-400 text-sm">
                Enter your details to access your dashboard.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">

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
                  className="w-full bg-[#1b2942] border border-white/10 text-white placeholder-gray-500 rounded-xl px-4 py-3 outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-[#1b2942] border border-white/10 text-white placeholder-gray-500 rounded-xl px-4 py-3 outline-none transition-all duration-300 focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/10"
                />
              </div>

              <div className="flex justify-end">
                <Link
                  to="/forgot-password"
                  className="text-cyan-400 text-sm font-medium hover:text-cyan-300 transition-colors"
                >
                  Forgot Password?
                </Link>
              </div>

              {error && (
                <p className="text-red-400 text-sm bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-600/20 hover:shadow-cyan-500/30 hover:-translate-y-1 active:scale-[0.98] transition-all duration-300"
              >
                Login to WalletWise →
              </button>

            </form>

            <div className="flex items-center gap-3 my-5">
              <div className="h-px bg-white/10 flex-1"></div>

              <span className="text-gray-500 text-xs">
                NEW TO WALLETWISE?
              </span>

              <div className="h-px bg-white/10 flex-1"></div>
            </div>

            <p className="text-center text-gray-400 text-sm">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-cyan-400 font-semibold hover:text-cyan-300 transition-colors"
              >
                Create Account
              </Link>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
