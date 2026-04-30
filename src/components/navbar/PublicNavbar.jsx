import { Link, useLocation } from "react-router-dom";

export default function PublicNavbar() {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? "text-green-400 font-semibold"
      : "hover:text-gray-300 transition";

  return (
    <header className="fixed top-6 left-0 w-full z-50">
      <div className="max-w-6xl mx-auto px-6">
        <nav
          className="
            flex items-center justify-between
            px-6 py-3
            bg-white/10 backdrop-blur-md
            border border-white/20
            rounded-full shadow-md
          "
        >
          {/* LOGO */}
          <h1 className="text-white font-semibold text-lg tracking-wide">
            GYMBUDDY
          </h1>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-2">
            {/* MENU */}
            <ul className="flex gap-8 text-white text-sm mr-4">
              <li>
                <Link to="/" className={isActive("/")}>
                  Beranda
                </Link>
              </li>

              <li>
                <Link to="/about" className={isActive("/about")}>
                  Tentang Kami
                </Link>
              </li>

              <li>
                <Link to="/trainer" className={isActive("/trainer")}>
                  Personal Trainer
                </Link>
              </li>
            </ul>

            {/* LOGIN BUTTON */}
            <Link
              to="/login"
              className="
                px-4 py-1
                border border-white
                rounded-full
                text-white text-sm
                hover:bg-white hover:text-black
                transition
                inline-block text-center
              "
            >
              Log in
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
