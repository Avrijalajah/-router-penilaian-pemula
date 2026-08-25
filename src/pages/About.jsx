import { Mail, Phone, MapPin } from "lucide-react"; // opsional jika pakai lucide-react, atau bisa ganti dengan emoji

export default function About() {
  return (
    <div className="max-w-md rounded-2xl border border-gray-200 bg-white p-6 text-gray-800 shadow-sm">
      <h3 className="mb-6 text-xl font-semibold">Kontak</h3>

      <div className="flex flex-col gap-4">
        {/* Email */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <Mail className="h-5 w-5" />
          </div>
          <span className="text-sm">
            <strong className="font-semibold text-gray-900">Email:</strong> info@pesantren.sch.id
          </span>
        </div>

        {/* Telepon */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <Phone className="h-5 w-5" />
          </div>
          <span className="text-sm">
            <strong className="font-semibold text-gray-900">Telepon:</strong> +62 812-3456-7890
          </span>
        </div>

        {/* Alamat */}
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
            <MapPin className="h-5 w-5" />
          </div>
          <span className="text-sm">
            <strong className="font-semibold text-gray-900">Alamat:</strong> Jl. Pesantren No. 1, Bandung, Jawa Barat
          </span>
        </div>
      </div>
    </div>
  );
}