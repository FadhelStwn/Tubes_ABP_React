import { Menu, LogOut } from "lucide-react";

export default function TrainerNavbar({ onToggleSidebar }) {
  return (
    <header className="h-16 bg-zinc-900 border-b border-zinc-800 flex items-center justify-between px-6">
      {/* LEFT */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-md hover:bg-zinc-800"
        >
          <Menu className="w-5 h-5" />
        </button>

        <h1 className="text-xl font-bold text-white">
          Trainer Dashboard
        </h1>
      </div>

      {/* RIGHT */}
      <button className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white">
        <LogOut className="w-4 h-4" />
        Logout
      </button>
    </header>
  );
}