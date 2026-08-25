import { Link, Outlet } from "react-router-dom";
import SantriCard from "../components/SantriCard";

export default function Santri() {
  const dataSantri = [
    { id: "1", nama: "Ahmad" },
    { id: "2", nama: "Budi" },
    { id: "3", nama: "Citra" },
  ];

  return (
    <>
      <h2 className="mb-6 text-3xl font-extrabold text-gray-800">Santri</h2>
      <div>
        {/* Navigasi Tab */}
        <div className="mb-6 flex gap-3 font-semibold">
          <Link to="/santri/daftar">
            <button className="rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white transition hover:bg-emerald-700">
              Daftar
            </button>
          </Link>
          <Link to="/santri/nilai">
            <button className="rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white transition hover:bg-emerald-700">
              Nilai
            </button>
          </Link>
          <Link to="/santri/absensi">
            <button className="rounded-lg bg-emerald-600 px-4 py-2 text-sm text-white transition hover:bg-emerald-700">
              Absensi
            </button>
          </Link>
        </div>

        {/* 1. Tempat me-render isi Tab (daftar/nilai/absensi) */}
        <Outlet />

        {/* 2. Kartu Santri */}
        <div className="mt-6 flex flex-wrap gap-4">
          {dataSantri.map((s) => (
            <SantriCard key={s.id} id={s.id} nama={s.nama} />
          ))}
        </div>
      </div>
    </>
  );
}