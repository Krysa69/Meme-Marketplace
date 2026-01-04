import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gray-950 text-white grid place-items-center p-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold">404</h1>
        <p className="text-gray-300 mt-2">Tady není nic.</p>
        <Link to="/dashboard" className="inline-block mt-6 rounded-xl bg-white text-gray-950 font-semibold px-4 py-2">
          Dashboard
        </Link>
      </div>
    </div>
  );
}
