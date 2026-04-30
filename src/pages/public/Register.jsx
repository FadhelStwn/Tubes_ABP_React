import { useState } from "react";
import { Link } from "react-router-dom";

// ✅ IMPORT IMAGE (WAJIB DI VITE)
import registerBg from "../../assets/images/register/gymapp-register.jpg";

export default function Register() {
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    password: "",
    propinsi: "",
    kota: "",
    role: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 font-sans">
      <div className="max-w-5xl w-full mx-auto flex justify-center mt-20 mb-12">
        <div className="w-full grid grid-cols-1 md:grid-cols-2 bg-[#111111] rounded-[2.5rem] overflow-hidden shadow-2xl">

          {/* LEFT IMAGE */}
          <div className="relative hidden md:block overflow-hidden">
            <img
              src={registerBg}
              alt="Register"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
            <div className="relative z-10 p-12 h-full flex flex-col justify-center text-white">
              <p className="text-green-400 font-bold uppercase tracking-widest text-xs mb-3">
                Bergabung dengan GymBuddy
              </p>
              <h1 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
                Mulai Perjalanan Fitness‑mu{" "}
                <span className="text-green-500">Hari ini</span>, Jadilah versi
                Terbaik Dirimu!
              </h1>
              <p className="text-gray-300 text-sm mb-8 max-w-xs">
                Daftar sekarang dan temukan cara termudah serta aman untuk
                memesan personal trainer sesuai kebutuhanmu.
              </p>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="p-10 md:p-14 bg-black flex flex-col justify-center">
            <div className="mb-10">
              <h2 className="text-4xl font-bold text-white mb-2">
                Daftar Akun<span className="text-green-500">.</span>
              </h2>
              <p className="text-gray-400">
                Silakan lengkapi detail data diri Anda.
              </p>
            </div>

            {/* FORM (UI ONLY) */}
            <form className="space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-500 uppercase ml-1">
                  Nama Lengkap
                </label>
                <input
                  name="nama"
                  value={formData.nama}
                  onChange={handleChange}
                  type="text"
                  placeholder="Masukkan nama lengkap"
                  className="w-full bg-[#1A1A1A] text-white px-6 py-4 rounded-full
                  focus:ring-2 focus:ring-green-500 outline-none placeholder-gray-600"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-500 uppercase ml-1">
                  Email Address
                </label>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  placeholder="nama@email.com"
                  className="w-full bg-[#1A1A1A] text-white px-6 py-4 rounded-full
                  focus:ring-2 focus:ring-green-500 outline-none placeholder-gray-600"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-gray-500 uppercase ml-1">
                  Password
                </label>
                <input
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-[#1A1A1A] text-white px-6 py-4 rounded-full
                  focus:ring-2 focus:ring-green-500 outline-none placeholder-gray-600"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase ml-1">
                    Provinsi
                  </label>
                  <input
                    name="propinsi"
                    value={formData.propinsi}
                    onChange={handleChange}
                    type="text"
                    placeholder="Jawa Tengah"
                    className="w-full bg-[#1A1A1A] text-white px-6 py-4 rounded-full
                    focus:ring-2 focus:ring-green-500 outline-none placeholder-gray-600"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-gray-500 uppercase ml-1">
                    Kota
                  </label>
                  <input
                    name="kota"
                    value={formData.kota}
                    onChange={handleChange}
                    type="text"
                    placeholder="Purwokerto"
                    className="w-full bg-[#1A1A1A] text-white px-6 py-4 rounded-full
                    focus:ring-2 focus:ring-green-500 outline-none placeholder-gray-600"
                  />
                </div>
              </div>

              <div className="space-y-2 relative">
                <label className="text-xs font-semibold text-gray-500 uppercase ml-1">
                  Daftar Sebagai
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full bg-[#1A1A1A] text-white px-6 py-4 rounded-full
                  focus:ring-2 focus:ring-green-500 outline-none appearance-none cursor-pointer"
                >
                  <option value="">Pilih peran Anda</option>
                  <option value="customer">Customer (Member)</option>
                  <option value="trainer">Trainer (Pelatih)</option>
                </select>
                <span className="absolute right-6 top-1/2 -translate-y-1/2 text-green-500 text-xs pointer-events-none">
                  ▼
                </span>
              </div>

              {/* BUTTON UI ONLY */}
              <button
                type="button"
                className="w-full bg-green-500 text-white py-4 rounded-full
                font-bold text-lg hover:bg-green-600 shadow-xl
                shadow-green-500/20 transition-all mt-4 active:scale-[0.97]"
              >
                Buat Akun
              </button>
            </form>

            <p className="mt-8 text-center text-gray-400 text-sm">
              Sudah punya akun?{" "}
              <Link
                to="/login"
                className="text-blue-400 font-bold hover:underline"
              >
                Log in di sini
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
``