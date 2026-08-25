import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Home from "../pages/Home";
import About from "../pages/About";
import Santri from "../pages/Santri";
import SantriDetail from "../pages/SantriDetail";

export default function AppRoutes() {
  return (
    <Routes>
      {/* 1. SHARED LAYOUT: Sidebar jadi pembungkus luar */}
      <Route path="/" element={<Sidebar />}>
        {/* Halaman Utama */}
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />

        {/* 2. NESTED ROUTES: /santri punya anak di dalamnya */}
        <Route path="santri" element={<Santri />}>
          {/* Otomatis lempar ke /santri/daftar */}
          <Route index element={<Navigate to="daftar" replace />} />
          <Route
            path="daftar"
            element={
              <p className="text-gray-600">
                Daftar Santri: Klik kartu di bawah untuk detail
              </p>
            }
          />
          <Route
            path="nilai"
            element={
              <p className="text-gray-600">
                Daftar Nilai: Ahmad (85), Budi (90), Citra (78)
              </p>
            }
          />
          <Route
            path="absensi"
            element={
              <p className="text-gray-600">
                Daftar Absensi: Ahmad (Hadir), Budi (Hadir), Citra (Izin)
              </p>
            }
          />
        </Route>

        {/* 3. DYNAMIC ROUTE: :id untuk halaman detail */}
        <Route path="santri/:id" element={<SantriDetail />} />

        {/* Halaman Error 404 */}
        <Route
          path="*"
          element={
            <h2 className="text-xl font-bold text-red-500">
              404 - Halaman Tidak Ditemukan
            </h2>
          }
        />
      </Route>
    </Routes>
  );
}
