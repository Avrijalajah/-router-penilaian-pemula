import { Link, Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Sidebar() {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar Navigasi Kiri */}
      <aside className="w-48 border-r border-gray-200 bg-white p-4">
        <h3 className="mb-4 text-lg font-bold text-gray-800">App Santri</h3>
        <nav className="flex flex-col gap-2">
          <Link
            to="/"
            className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900"
          >
            Home
          </Link>
          <Link
            to="/santri"
            className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900"
          >
            Santri
          </Link>
          <Link
            to="/about"
            className="rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-gray-900"
          >
            About
          </Link>
        </nav>
      </aside>

      {/* Area Konten Utama */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <Navbar />
          <main className="my-6">
            {/* Sub-halaman dirender di sini oleh React Router */}
            <Outlet />
          </main>
        </div>
        <Footer />
      </div>
    </div>
  );
}