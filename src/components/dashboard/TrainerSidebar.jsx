import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  ClipboardList,
  Calendar,
  User,
} from "lucide-react";

const menus = [
  {
    label: "Dashboard",
    path: "/trainer/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Booker List",
    path: "/trainer/bookerlist",
    icon: ClipboardList,
  },
  {
    label: "Manage Session",
    path: "/trainer/managesession",
    icon: Calendar,
  },
  {
    label: "Profile",
    path: "/trainer/profile",
    icon: User,
  },
];


export default function TrainerSidebar({ isOpen }) {
  return (
    <aside
      className={`${
        isOpen ? "w-64" : "w-0"
      } bg-zinc-900 border-r border-zinc-800
      min-h-screen overflow-hidden transition-all duration-300`}
    >
      {/* LOGO */}
      <div className="px-6 py-5 flex flex-row items-center gap-3">
        <img
          src="/favicon.ico"
          alt="GymBuddy Logo"
          className="w-8 h-8"
        />

        {isOpen && (
          <span className="text-lg font-bold text-white whitespace-nowrap">
            GymBuddy
          </span>
        )}
      </div>


      {/* MENU */}
      <nav className="px-3 space-y-1">
        {menus.map((menu) => {
          const Icon = menu.icon;

          return (
            <NavLink
              key={menu.path}
              to={menu.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition
                ${
                  isActive
                    ? "bg-green-500 text-black font-semibold"
                    : "text-zinc-300 hover:bg-zinc-800 hover:text-white"
                }`
              }
            >
              <Icon className="w-5 h-5" />
              {menu.label}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
``