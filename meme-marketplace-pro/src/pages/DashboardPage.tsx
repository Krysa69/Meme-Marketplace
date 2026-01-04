import { Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useCart } from "../hooks/useCart";

type CachedMeme = { rating: number; category: string; name: string };
const MEMES_CACHE_KEY = "memes_cache";

function getCachedStats() {
  try {
    const raw = localStorage.getItem(MEMES_CACHE_KEY);
    if (!raw) return { memeCount: 0, categoryCount: 0, topName: "—" };
    const memes = JSON.parse(raw) as CachedMeme[];
    const memeCount = memes.length;
    const categoryCount = new Set(memes.map((m) => m.category)).size;
    const top = [...memes].sort((a, b) => b.rating - a.rating)[0];
    return { memeCount, categoryCount, topName: top?.name ?? "—" };
  } catch {
    return { memeCount: 0, categoryCount: 0, topName: "—" };
  }
}

export default function DashboardPage() {
  const { user, logout } = useAuth();
  const { getTotalCount } = useCart();

  const stats = getCachedStats();

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Meme Admin Panel</h1>
            <p className="text-gray-300 mt-1">
              Přihlášen jako: <span className="font-semibold">{user?.username}</span>
            </p>
          </div>

          <button
            onClick={logout}
            className="rounded-xl border border-gray-800 px-4 py-2 hover:bg-gray-900"
          >
            Logout
          </button>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-4">
            <p className="text-gray-300 text-sm">Počet meme obrázků</p>
            <p className="text-2xl font-bold mt-1">{stats.memeCount}</p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-4">
            <p className="text-gray-300 text-sm">Počet kategorií</p>
            <p className="text-2xl font-bold mt-1">{stats.categoryCount}</p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-4">
            <p className="text-gray-300 text-sm">Položky v košíku</p>
            <p className="text-2xl font-bold mt-1">{getTotalCount()}</p>
          </div>

          <div className="rounded-2xl border border-gray-800 bg-gray-900 p-4">
            <p className="text-gray-300 text-sm">Nejoblíbenější meme</p>
            <p className="text-base font-semibold mt-2">{stats.topName}</p>
          </div>
        </div>

        <div className="mt-8 flex gap-3">
          <Link
            to="/memes"
            className="rounded-xl bg-white text-gray-950 font-semibold px-4 py-2"
          >
            Přejít na memy
          </Link>

          <Link to="/cart" className="rounded-xl border border-gray-800 px-4 py-2 hover:bg-gray-900">
            Košík
          </Link>
        </div>

        <p className="text-xs text-gray-400 mt-4">
          Pozn.: Statistiky se počítají z cache, která se naplní po návštěvě stránky /memes.
        </p>
      </div>
    </div>
  );
}
