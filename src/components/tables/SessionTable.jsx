import { Edit, Trash2, Power } from "lucide-react";

export default function SessionTable({ data = [] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="text-left text-zinc-400 uppercase text-xs">
          <tr>
            <th className="py-3">Sesi</th>
            <th>Jadwal</th>
            <th>Kapasitas</th>
            <th>Harga</th>
            <th>Lokasi</th>
            <th>Status</th>
            <th className="text-right">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan="7"
                className="text-center py-6 text-zinc-500"
              >
                Tidak ada sesi
              </td>
            </tr>
          ) : (
            data.map((item) => (
              <tr
                key={item.id}
                className="border-t border-zinc-800 hover:bg-zinc-800/40 text-zinc-300"
              >
                <td className="py-4">
                  <p className="text-white font-semibold">
                    {item.name}
                  </p>
                  <p className="text-xs text-zinc-400">
                    {item.description}
                  </p>
                </td>

                <td>
                  {item.date}
                  <br />
                  <span className="text-xs text-zinc-400">
                    {item.time}
                  </span>
                </td>

                <td>
                  <span className="font-semibold">
                    {item.registered}
                  </span>{" "}
                  / {item.capacity}
                </td>

                <td>{formatRupiah(item.price)}</td>

                <td>{item.location}</td>

                <td>
                  <StatusBadge open={item.bookingOpen} />
                </td>

                <td className="text-right space-x-3">
                  {/* TOGGLE BOOKING */}
                  <button
                    title="Buka / Tutup Booking"
                    className="text-yellow-400 hover:text-yellow-300"
                  >
                    <Power className="w-5 h-5" />
                  </button>

                  {/* EDIT */}
                  <button
                    title="Edit Sesi"
                    className="text-blue-400 hover:text-blue-300"
                  >
                    <Edit className="w-5 h-5" />
                  </button>

                  {/* DELETE */}
                  <button
                    title="Batalkan Sesi"
                    className="text-red-400 hover:text-red-300"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

/* ===================== */
/* HELPERS */

function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);
}

function StatusBadge({ open }) {
  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${
        open
          ? "bg-green-500/20 text-green-400"
          : "bg-red-500/20 text-red-400"
      }`}
    >
      {open ? "Open" : "Closed"}
    </span>
  );
}