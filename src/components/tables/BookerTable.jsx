import { Check, X, Eye } from "lucide-react";

export default function BookerTable({ data = [] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="text-left text-zinc-400 uppercase text-xs">
          <tr>
            <th className="py-3">User</th>
            <th>Email</th>
            <th>Lokasi</th>
            <th>Sesi</th>
            <th>Tgl Booking</th>
            <th>Tgl Sesi</th>
            <th>Waktu</th>
            <th>Harga</th>
            <th>Status</th>
            <th className="text-right">Aksi</th>
          </tr>
        </thead>

        <tbody>
          {data.length === 0 ? (
            <tr>
              <td
                colSpan="10"
                className="text-center py-6 text-zinc-500"
              >
                Data tidak ditemukan
              </td>
            </tr>
          ) : (
            data.map((item) => (
              <tr
                key={item.id}
                className="border-t border-zinc-800 hover:bg-zinc-800/40 text-zinc-300"
              >
                <td className="py-4 font-medium text-white">
                  {item.name}
                </td>
                <td>{item.email}</td>
                <td>{item.location}</td>
                <td>{item.session}</td>
                <td>{item.bookingDate}</td>
                <td>{item.sessionDate}</td>
                <td>{item.time}</td>
                <td className="font-semibold">
                  {formatRupiah(item.price)}
                </td>
                <td>
                  <StatusBadge status={item.status} />
                </td>

                {/* AKSI */}
                <td className="text-right space-x-3">
                  {/* CONFIRM */}
                  <button
                    title="Confirm Booking"
                    className="text-green-400 hover:text-green-300"
                  >
                    <Check className="w-5 h-5" />
                  </button>

                  {/* CANCEL */}
                  <button
                    title="Cancel Booking"
                    className="text-red-400 hover:text-red-300"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  {/* DETAIL */}
                  <button
                    title="View Detail"
                    className="text-blue-400 hover:text-blue-300"
                  >
                    <Eye className="w-5 h-5" />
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
/* FORMAT RUPIAH */
function formatRupiah(value) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);
}

/* ===================== */
/* STATUS BADGE */
function StatusBadge({ status }) {
  const styles = {
    Pending: "bg-yellow-500/20 text-yellow-400",
    Confirmed: "bg-green-500/20 text-green-400",
    Completed: "bg-blue-500/20 text-blue-400",
    Cancel: "bg-red-500/20 text-red-400",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status]}`}
    >
      {status}
    </span>
  );
}