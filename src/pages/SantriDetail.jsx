import { useParams, useNavigate } from "react-router-dom";

export default function SantriDetail() {
  const { id } = useParams(); // Mengambil nilai ":id" dari URL
  const navigate = useNavigate();

  return (
    <div>
      {/* Tombol kembali menggunakan useNavigate */}
      <button onClick={() => navigate("/santri")} className="font-extrabold ">
        ← BACK
      </button>

      <h2>Detail Santri dengan ID: {id}</h2>
      <p>Ini adalah halaman profil khusus untuk santri nomor {id}.</p>
    </div>
  );
}