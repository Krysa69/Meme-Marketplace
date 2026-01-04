import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import type { Meme } from "../types/meme";
import { getMemes, CATEGORIES } from "../services/memesApi";
import { useDebounce } from "../hooks/useDebounce";
import { useCart } from "../hooks/useCart";

const MEMES_CACHE_KEY = "memes_cache";

type SortMode = "name" | "rating" | "size";

function stars(r: number) {
  return "⭐".repeat(r);
}

function SkeletonCard() {
  return (
    <div className="rounded-2xl border border-gray-800 bg-gray-900 overflow-hidden">
      <div className="h-40 bg-gray-800 animate-pulse" />
      <div className="p-4 space-y-2">
        <div className="h-4 w-3/4 bg-gray-800 animate-pulse rounded" />
        <div className="h-3 w-1/2 bg-gray-800 animate-pulse rounded" />
        <div className="h-9 w-full bg-gray-800 animate-pulse rounded-xl mt-3" />
      </div>
    </div>
  );
}

export default function MemesPage() {
  const { addItem } = useCart();

  const [memes, setMemes] = useState<Meme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // filtry
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);

  const [category, setCategory] = useState<string>("all");
  const [sort, setSort] = useState<SortMode>("name");

  async function load() {
    try {
      setLoading(true);
      setError(null);
      const data = await getMemes();
      setMemes(data);

      // cache pro dashboard + detail
      localStorage.setItem(MEMES_CACHE_KEY, JSON.stringify(data));
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Unknown error";
      setError(msg);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    let arr = memes;

    // search
    const q = debouncedSearch.trim().toLowerCase();
    if (q) arr = arr.filter((m) => m.name.toLowerCase().includes(q));

    // category
    if (category !== "all") arr = arr.filter((m) => m.category === category);

    // sort
    arr = [...arr];
    if (sort === "name") arr.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "rating") arr.sort((a, b) => b.rating - a.rating);
    if (sort === "size") arr.sort((a, b) => b.width * b.height - a.width * a.height);

    return arr;
  }, [memes, debouncedSearch, category, sort]);

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold">Memes</h1>
            <p className="text-gray-300 mt-1">Filtry + košík. Žádný cirkus navíc.</p>
          </div>
          <Link to="/dashboard" className="rounded-xl border border-gray-800 px-4 py-2 hover:bg-gray-900">
            Dashboard
          </Link>
        </div>

        {/* Controls */}
        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <input
            className="rounded-xl bg-gray-950 border border-gray-800 px-3 py-2 outline-none focus:border-gray-600"
            placeholder="Search (debounce 300ms)…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            disabled={loading}
          />

          <select
            className="rounded-xl bg-gray-950 border border-gray-800 px-3 py-2"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            disabled={loading}
          >
            <option value="all">All</option>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            className="rounded-xl bg-gray-950 border border-gray-800 px-3 py-2"
            value={sort}
            onChange={(e) => setSort(e.target.value as SortMode)}
            disabled={loading}
          >
            <option value="name">Název A–Z</option>
            <option value="rating">Rating (desc)</option>
            <option value="size">Velikost (desc)</option>
          </select>
        </div>

        {/* Error */}
        {error && (
          <div className="mt-6 rounded-2xl border border-red-800 bg-red-950/40 p-4">
            <p className="text-red-200 font-semibold">Nepodařilo se načíst memy 😢</p>
            <p className="text-red-200/80 text-sm mt-1">{error}</p>
            <button
              onClick={load}
              className="mt-3 rounded-xl bg-white text-gray-950 font-semibold px-4 py-2"
            >
              Zkusit znovu
            </button>
          </div>
        )}

        {/* Grid */}
        <div className="mt-6 grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {loading ? (
            <>
              <SkeletonCard />
              <SkeletonCard />
              <SkeletonCard />
            </>
          ) : (
            filtered.map((m) => (
              <div key={m.id} className="rounded-2xl border border-gray-800 bg-gray-900 overflow-hidden">
                <img src={m.url} alt={m.name} className="w-full h-40 object-cover" loading="lazy" />
                <div className="p-4">
                  <h3 className="font-semibold">{m.name}</h3>
                  <p className="text-sm text-gray-300 mt-1">
                    {m.category} • {stars(m.rating)} ({m.rating})
                  </p>

                  <div className="mt-4 flex gap-2">
                    <Link
                      to={`/memes/${m.id}`}
                      className="flex-1 text-center rounded-xl border border-gray-800 px-3 py-2 hover:bg-gray-950"
                    >
                      Detail
                    </Link>
                    <button
                      onClick={() => addItem(m)}
                      className="flex-1 rounded-xl bg-white text-gray-950 font-semibold px-3 py-2"
                    >
                      Přidat
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
