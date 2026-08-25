import { Link } from "react-router-dom";

export default function SantriCard({ id, nama }) {
  return (
    <div className="border p-4 rounded shadow-md w-1/4">
      <h4>{nama}</h4>
      <Link to={`/santri/${id}`}>Lihat Detail</Link>
    </div>
  );
}