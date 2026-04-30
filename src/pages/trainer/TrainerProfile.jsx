import { Pencil } from "lucide-react";
export default function TrainerProfile() {
  const trainer = {
    firstName: "Andi",
    lastName: "Pratama",
    email: "andi.trainer@gymbuddy.com",
    role: "Trainer",
    province: "Jawa Tengah",
    city: "Purwokerto",
  };

  return (
    <div className="space-y-6">
      {/* ===== PROFILE CARD ===== */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        
        {/* HEADER */}  
        <div className="flex items-center gap-6 mb-6">
          {/* AVATAR */}
          <div className="w-20 h-20 rounded-full bg-zinc-700 flex items-center justify-center text-2xl font-bold text-white">
            {trainer.firstName.charAt(0)}
          </div>

          {/* INFO */}
          <div>
            {/* NAMA + BUTTON EDIT (SATU FLEX) */}
            <div className="flex items-center gap-3">
              <h2 className="text-xl font-bold text-white">
                {trainer.firstName} {trainer.lastName}
              </h2>

              <button
                onClick={() => console.log("Edit profile")}
                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-zinc-700 hover:bg-zinc-800 text-sm text-white"
              >
                <Pencil className="w-4 h-4" />
                Edit
              </button>
            </div>

            {/* ROLE & LOCATION */}
            <p className="text-zinc-400 text-sm mt-1">
              {trainer.role} · {trainer.city}, {trainer.province}
            </p>
          </div>
        </div>

        {/* DETAIL INFO (GRID) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
          <div>
            <p className="text-zinc-400">First Name</p>
            <p className="text-white font-medium">
              {trainer.firstName}
            </p>
          </div>

          <div>
            <p className="text-zinc-400">Last Name</p>
            <p className="text-white font-medium">
              {trainer.lastName}
            </p>
          </div>

          <div>
            <p className="text-zinc-400">Email address</p>
            <p className="text-white font-medium">
              {trainer.email}
            </p>
          </div>

          <div>
            <p className="text-zinc-400">Role</p>
            <p className="text-white font-medium">
              {trainer.role}
            </p>
          </div>
        </div>
      </div>

      {/* ===== ADDRESS CARD ===== */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">
          Address
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
          <div>
            <p className="text-zinc-400">Province</p>
            <p className="text-white font-medium">
              {trainer.province}
            </p>
          </div>

          <div>
            <p className="text-zinc-400">City</p>
            <p className="text-white font-medium">
              {trainer.city}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}