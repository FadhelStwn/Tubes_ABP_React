import { useState } from "react";
import { Plus } from "lucide-react";
import SessionTable from "../../components/tables/SessionTable";

const dummySessions = [
  {
    id: 1,
    name: "Strength Training",
    description: "Latihan kekuatan fokus otot inti",
    date: "2026-04-15",
    time: "09:00 - 10:00",
    price: 150000,
    capacity: 10,
    registered: 8,
    location: "Gym A",
    status: "Active",
    bookingOpen: true,
    isToday: true,
  },
  {
    id: 2,
    name: "HIIT Cardio",
    description: "Latihan kardio intensitas tinggi",
    date: "2026-04-16",
    time: "16:00 - 17:00",
    price: 175000,
    capacity: 12,
    registered: 12,
    location: "Gym B",
    status: "Closed",
    bookingOpen: false,
    isToday: false,
  },
  {
    id: 3,
    name: "Yoga Flow",
    description: "Latihan fleksibilitas & pernapasan",
    date: "2026-04-10",
    time: "07:00 - 08:00",
    price: 120000,
    capacity: 8,
    registered: 8,
    location: "Studio Yoga",
    status: "Finished",
    bookingOpen: false,
    isToday: false,
  },
];

export default function ManageSession() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [showPopup, setShowPopup] = useState(false);

  /* FILTER */
  const filteredSessions = dummySessions.filter((session) => {
    const matchName = session.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchStatus =
      statusFilter === "ALL" || session.status === statusFilter;

    return matchName && matchStatus;
  });

  /* SUMMARY */
  const totalActive = dummySessions.filter(
    (s) => s.status === "Active"
  ).length;

  const todaySessions = dummySessions.filter(
    (s) => s.isToday
  ).length;

  const almostFull = dummySessions.filter(
    (s) => s.capacity - s.registered <= 2 && s.status === "Active"
  ).length;

  return (
    <div className="space-y-8 relative">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Manage Session
          </h1>
          <p className="text-zinc-400 mt-1">
            Kelola jadwal dan sesi latihan
          </p>
        </div>

        <button
          onClick={() => setShowPopup(true)}
          className="flex items-center gap-2 bg-green-600 hover:bg-green-500 px-4 py-2 rounded-lg text-sm font-semibold"
        >
          <Plus className="w-4 h-4" />
          Tambah Sesi
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <SummaryCard title="Sesi Aktif" value={totalActive} color="green" />
        <SummaryCard title="Sesi Hari Ini" value={todaySessions} color="blue" />
        <SummaryCard title="Hampir Penuh" value={almostFull} color="yellow" />
      </div>

      {/* SEARCH & FILTER */}
      <div className="flex flex-col sm:flex-row gap-4">
        <input
          type="text"
          placeholder="Cari nama sesi..."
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
          <option value="Active">Active</option>
          <option value="Closed">Closed</option>
          <option value="Finished">Finished</option>
        </select>
      </div>

      {/* TABLE */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <SessionTable data={filteredSessions} />
      </div>

      {/* ===== POPUP TAMBAH SESI (OVERLAY, TIDAK MERUSAK UI) ===== */}
      {showPopup && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center">
          <div className="bg-zinc-900 w-full max-w-lg rounded-xl p-6 border border-zinc-800">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-white">
                Tambah Sesi Latihan
              </h2>
              <button
                onClick={() => setShowPopup(false)}
                className="text-zinc-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form className="space-y-4">
              <Input label="Nama Program" />
              <Textarea label="Deskripsi" />

              <div className="grid grid-cols-2 gap-4">
                <Input type="date" label="Tanggal Sesi" />
                <Input label="Waktu" placeholder="09:00 - 10:00" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Input type="number" label="Harga (Rp)" />
                <Input type="number" label="Kapasitas" />
              </div>

              <Input label="Lokasi" />

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowPopup(false)}
                  className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm text-white"
                >
                  Batal
                </button>
                <button
                  className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg text-sm font-semibold text-white"
                >
                  Simpan
                </button>
              </div>
            </form>

          </div>
        </div>
      )}
    </div>
  );
}

/* ===== COMPONENTS ===== */

function SummaryCard({ title, value, color }) {
  const colors = {
    blue: "text-blue-400",
    green: "text-green-400",
    yellow: "text-yellow-400",
  };

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
      <p className="text-sm text-zinc-400">{title}</p>
      <p className={`text-3xl font-bold mt-2 ${colors[color]}`}>
        {value}
      </p>
    </div>
  );
}

function Input({ label, ...props }) {
  return (
    <div>
      <label className="text-sm text-zinc-400 mb-1 block">
        {label}
      </label>
      <input
        {...props}
        className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
      />
    </div>
  );
}

function Textarea({ label, ...props }) {
  return (
    <div>
      <label className="text-sm text-zinc-400 mb-1 block">
        {label}
      </label>
      <textarea
        {...props}
        rows={3}
        className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-white"
      />
    </div>
  );
}