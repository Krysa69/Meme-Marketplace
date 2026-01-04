import { Link, useParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import type { Meme } from "../types/meme";
import { getMemes } from "../services/memesApi";
import { useCart } from "../hooks/useCart";

const MEMES_CACHE_KEY = "memes_cache";

function stars(r: number) {
  return "⭐".repeat(r);
}

export default function MemeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { addItem } = useCart();

  const [memes, setMemes] = useState<Meme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        setError(null);

        // 1) zkus cache
        const raw = localStorage.getItem(MEMES_CACHE_KEY);
        if (raw) {
          const cached = JSON.parse(raw) as Meme[];
          setMemes(cached);
          setLoading(false);
          return;
        }

        // 2) fallback fetch
        const data = await getMemes();
        setMemes(data);
        localStorage.setItem(MEMES_CACHE_KEY, JSON.stringify(data));
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "Unknown error";
        setError(msg);
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const meme = useMemo(() => memes.find((m) => m.id === id), [memes, id]);

  const related = useMemo(() => {
    if (!meme) return [];
    return memes
      .filter((m) => m.category === meme.category && m.id !== meme.id)
      .slice(0, 3);
  }, [memes, meme]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 text-white p-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-gray-300">Loading…</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-950 text-white p-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-red-200 font-semibold">Nepodařilo se načíst detail 😢</p>
          <p className="text-red-200/80 text-sm mt-1">{error}</p>
          <Link to="/memes" className="inline-block mt-4 rounded-xl bg-white text-gray-950 font-semibold px-4 py-2">
            Zpět na memy
          </Link>
        </div>
      </div>
    );
  }

  if (!meme) {
    return (
      <div className="min-h-screen bg-gray-950 text-white p-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-gray-200 font-semibold">Meme nenalezeno.</p>
          <Link to="/memes" className="inline-block mt-4 rounded-xl bg-white text-gray-950 font-semibold px-4 py-2">
            Zpět na memy
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-3xl font-bold">Detail</h1>
          <Link to="/memes" className="rounded-xl border border-gray-800 px-4 py-2 hover:bg-gray-900">
            Zpět na seznam
          </Link>
        </div>

        <div className="mt-6 rounded-2xl border border-gray-800 bg-gray-900 overflow-hidden">
          <img src={meme.url} alt={meme.name} className="w-full max-h-[520px] object-contain bg-black" />
          <div className="p-4">
            <h2 className="text-xl font-bold">{meme.name}</h2>
            <p className="text-gray-300 mt-1">
              {meme.category} • {stars(meme.rating)} ({meme.rating})
            </p>
            <p className="text-gray-400 mt-1">
              Rozměry: {meme.width} × {meme.height}
            </p>

            <button
              onClick={() => addItem(meme)}
              className="mt-4 rounded-xl bg-white text-gray-950 font-semibold px-4 py-2"
            >
              Přidat do košíku
            </button>
          </div>
        </div>

        <h3 className="text-xl font-bold mt-8">Related memes</h3>
        <div className="mt-4 grid gap-4 grid-cols-1 sm:grid-cols-3">
          {related.map((r) => (
            <Link
              key={r.id}
              to={`/memes/${r.id}`}
              className="rounded-2xl border border-gray-800 bg-gray-900 overflow-hidden hover:bg-gray-950"
            >
              <img src={r.url} alt={r.name} className="w-full h-32 object-cover" loading="lazy" />
              <div className="p-3">
                <p className="font-semibold text-sm">{r.name}</p>
                <p className="text-xs text-gray-300 mt-1">{stars(r.rating)}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
