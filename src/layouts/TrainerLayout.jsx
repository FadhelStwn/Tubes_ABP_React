import { Outlet } from "react-router-dom";
import TrainerSidebar from "../components/dashboard/TrainerSidebar";
import TrainerNavbar from "../components/navbar/TrainerNavbar";
import { useState } from "react";

export default function TrainerLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-black text-white">
      {/* SIDEBAR */}
      <TrainerSidebar isOpen={isSidebarOpen} />

      {/* MAIN AREA */}
      <div className="flex-1 flex flex-col">
        {/* NAVBAR */}
        <TrainerNavbar
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        />

        <main className="p-8 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}