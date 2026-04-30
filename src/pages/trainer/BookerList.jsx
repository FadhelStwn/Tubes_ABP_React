import { useState } from "react";
import BookerTable from "../../components/tables/BookerTable";

// DUMMY DATA (NANTI DARI API)
const dummyBookers = [
  {
    id: 1,
    name: "Andi Wijaya",
    email: "andi@email.com",
    location: "Jakarta",
    session: "HIIT Cardio",
    bookingDate: "2026-04-10",
    sessionDate: "2026-04-15",
    time: "09:00 - 10:00",
    price: 150000,
    status: "Pending",
    isToday: false,
  },
  {
    id: 2,
    name: "Siti Rahma",
    email: "siti@email.com",
    location: "Bandung",
    session: "Weight Lifting",
    bookingDate: "2026-04-12",
    sessionDate: "2026-04-15",
    time: "10:00 - 11:00",
    price: 175000,
    status: "Confirmed",
    isToday: true,
  },
];

export default function BookerList() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  /* ===================== */
  /* SUMMARY (GLOBAL) */
  /* ===================== */
  const totalBooker = dummyBookers.length;
  const pendingCount = dummyBookers.filter(
    (b) => b.status === "Pending"
  ).length;
  const activeToday = dummyBookers.filter(
    (b) => b.isToday && b.status === "Confirmed"
  ).length;

  /* ===================== */
  /* FILTERED TABLE DATA */
  /* ===================== */
  const filteredBookers = dummyBookers.filter((item) => {
    const matchName = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchStatus =
      statusFilter === "ALL" || item.status === statusFilter;

    return matchName && matchStatus;
  });

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div>
        <h1 className="text-2xl font-bold text-white">
          Booker List
        </h1>
        <p className="text-zinc-400 mt-1">
          Daftar klien yang melakukan booking sesi latihan
        </p>
      </div>

      {/* SUMMARY CARDS (TETAP ADA ✅) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <SummaryCard
          title="Total Booker"
          value={totalBooker}
          subtitle="Klien keseluruhan"
          color="blue"
        />
        <SummaryCard
          title="Menunggu Konfirmasi"
          value={pendingCount}
          subtitle="Pending Requests"
          color="yellow"
        />
        <SummaryCard
          title="Sesi Aktif Hari Ini"
          value={activeToday}
          subtitle="Active Sessions"
          color="green"
        />
      </div>

      {/* SEARCH & FILTER */}
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Cari nama klien..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white placeholder-zinc-500 w-full sm:w-1/2"
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-2 text-white w-full sm:w-1/4"
        >
          <option value="ALL">All Status</option>
          <option value="Pending">Pending</option>
          <option value="Confirmed">Confirmed</option>
          <option value="Completed">Completed</option>
          <option value="Cancel">Cancel</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <BookerTable data={filteredBookers} />
      </div>
    </div>
  );
}

/* ===================== */
/* SUMMARY CARD */
function SummaryCard({ title, value, subtitle, color }) {
  const colors = {
    blue: "text-blue-400 bg-blue-500/20",
    yellow: "text-yellow-400 bg-yellow-500/20",
    green: "text-green-400 bg-green-500/20",
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
      <p className="text-sm text-zinc-400">{title}</p>
      <p className={`text-3xl font-bold mt-2 ${colors[color]}`}>
        {value}
      </p>
      <p className="text-xs text-zinc-500 mt-2">
        {subtitle}
      </p>
    </div>
  );
}