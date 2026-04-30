import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    setStats([
      { label: "Sesi Aktif", value: 3 },
      { label: "Booker Hari Ini", value: 8 },
      { label: "Pendapatan Bulan Ini", value: "Rp 2.300.000" },
      { label: "Rating Rata-rata", value: "4.9 ⭐" },
    ]);
  }, []);

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold">Dashboard Trainer</h1>
        <p className="text-zinc-400">
          Ringkasan aktivitas kamu hari ini
        </p>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map((item) => (
          <div
            key={item.label}
            className="bg-zinc-900 border border-zinc-800 rounded-xl p-6"
          >
            <p className="text-zinc-400 text-sm">{item.label}</p>
            <h2 className="text-3xl font-bold mt-2">
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      {/* MY SESSIONS */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Sesi Saya</h2>

        <ul className="space-y-3 text-sm">
          <li className="flex justify-between">
            <span>Strength Training</span>
            <span className="text-zinc-400">8 / 10 booker</span>
          </li>
          <li className="flex justify-between">
            <span>HIIT Workout</span>
            <span className="text-zinc-400">6 / 8 booker</span>
          </li>
          <li className="flex justify-between">
            <span>Weight Loss Program</span>
            <span className="text-zinc-400">5 / 10 booker</span>
          </li>
        </ul>
      </div>

      {/* RECENT BOOKERS */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">
          Booker Terbaru
        </h2>

        <ul className="space-y-3 text-sm">
          <li>Alex Johnson – Strength Training</li>
          <li>Sarah Chen – HIIT Workout</li>
          <li>Michael Brown – Weight Loss Program</li>
        </ul>
      </div>
    </div>
  );
}
