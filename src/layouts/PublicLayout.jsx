import { Outlet } from "react-router-dom";
import PublicNavbar from "../components/navbar/PublicNavbar";
import PublicFooter from "../components/footer/PublicFooter";

export default function PublicLayout() {
  return (
    <>
      <PublicNavbar />

      {/* konten halaman */}
      <main className="min-h-screen">
        <Outlet />
      </main>

      <PublicFooter />
    </>
  );
}
``