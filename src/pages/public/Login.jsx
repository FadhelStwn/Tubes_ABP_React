import { useState } from "react";
import { Link } from "react-router-dom";

// asset (WAJIB import di Vite)
import loginBg from "../../assets/images/login/gymapp-login.jpg";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-black p-4 font-sans">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 bg-black rounded-3xl overflow-hidden shadow-2xl">

        {/* LEFT IMAGE */}
        <div
          className="relative hidden md:block p-12 bg-cover bg-center"
          style={{ backgroundImage: `url(${loginBg})` }}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]" />
          <div className="relative z-10 h-full flex flex-col justify-center text-white">
            <p className="text-sm font-semibold tracking-widest uppercase mb-4 text-green-400">
              Join For Free
            </p>

            <h1 className="text-5xl font-bold leading-tight mb-6">
              Latihan Jadi Lebih Mudah{" "}
              <span className="text-green-400 font-black">
                Bersama GymBuddy
              </span>
            </h1>

            <p className="text-gray-300 max-w-sm">
              Temukan trainer terbaik dan wujudkan tubuh impianmu dengan sistem
              yang praktis dan terpercaya.
            </p>
          </div>
        </div>

        {/* RIGHT FORM */}
        <div className="p-8 md:p-16 flex flex-col justify-center bg-black">
          <div className="mb-10">
            <h2 className="text-4xl font-bold text-white mb-2">
              Selamat Datang<span className="text-green-500">.</span>
            </h2>
            <p className="text-gray-400">
              Silakan masukkan detail Anda untuk masuk.
            </p>
          </div>

          <form className="space-y-6">
            {/* EMAIL */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-2 ml-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#1F2937] border border-gray-700 text-white px-5 py-4 rounded-full focus:ring-2 focus:ring-green-500 outline-none transition-all"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase mb-2 ml-1">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-[#1F2937] border border-gray-700 text-white px-5 py-4 rounded-full focus:ring-2 focus:ring-green-500 outline-none transition-all"
              />
            </div>

            {/* BUTTON (UI ONLY) */}
            <button
              type="button"
              className="
                w-full bg-green-500 text-white py-4 rounded-full
                font-bold text-lg
                hover:bg-[#27AE60]
                shadow-xl shadow-green-500/20
                transition-all active:scale-[0.98]
              "
            >
              Log In
            </button>
          </form>

          {/* REGISTER LINK */}
          <p className="mt-8 text-center text-gray-400 text-sm">
            Not a Member yet?
            <Link
              to="/register"
              className="text-blue-400 font-bold hover:underline ml-1"
            >
              Join for Free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}