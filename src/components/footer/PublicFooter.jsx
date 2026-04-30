import { Link } from "react-router-dom";

export default function PublicFooter() {
  return (
    <footer className="bg-[#121212] text-gray-400 pt-16 pb-8">
      <div className="max-w-6xl mx-auto px-6">

        {/* TOP GRID */}
        <div className="grid md:grid-cols-4 gap-10 mb-10">

          {/* BRAND */}
          <div>
            <h2 className="text-white text-lg font-bold mb-4">
              GYMBUDDY
            </h2>
            <p className="text-sm">
              Temukan partner gym dan tingkatkan konsistensi latihan kamu.
            </p>
          </div>

          {/* MENU */}
          <div>
            <h3 className="text-white font-semibold mb-4">Menu</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link to="/trainer" className="hover:text-white">
                  Trainer
                </Link>
              </li>
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li>Find Gym Partner</li>
              <li>Personal Trainer</li>
              <li>Workout Program</li>
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>Email: gymbuddy@email.com</li>
              <li>Phone: +62 812 3456 7890</li>
            </ul>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 pt-6 text-center text-sm">
          © 2026 GymBuddy. All rights reserved.
        </div>

      </div>
    </footer>
  );
}