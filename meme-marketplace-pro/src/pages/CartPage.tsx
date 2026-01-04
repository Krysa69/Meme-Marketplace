import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

function stars(rating: number) {
  return "⭐".repeat(rating);
}

export default function CartPage() {
  const { items, addItem, decreaseCount, removeItem, clearCart, getTotalPrice } = useCart();

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-3xl font-bold">Košík</h1>
          <div className="flex gap-2">
            <Link to="/memes" className="rounded-xl border border-gray-800 px-4 py-2 hover:bg-gray-900">
              Memy
            </Link>
            <button onClick={clearCart} className="rounded-xl bg-white text-gray-950 font-semibold px-4 py-2">
              Vyčistit
            </button>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-gray-800 bg-gray-900 p-6">
            Košík je prázdný.
          </div>
        ) : (
          <>
            <div className="mt-6 space-y-4">
              {items.map(({ meme, count }) => (
                <div key={meme.id} className="rounded-2xl border border-gray-800 bg-gray-900 p-4 flex gap-4">
                  <img
                    src={meme.url}
                    alt={meme.name}
                    className="w-24 h-24 object-cover rounded-xl border border-gray-800"
                  />

                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-semibold">{meme.name}</p>
                        <p className="text-sm text-gray-300">
                          {meme.category} • {stars(meme.rating)} ({meme.rating})
                        </p>
                        <p className="text-sm text-gray-400">Cena: {meme.rating * 25} Kč / ks</p>
                      </div>

                      <button
                        onClick={() => removeItem(meme.id)}
                        className="rounded-xl border border-gray-800 px-3 py-2 hover:bg-gray-950"
                      >
                        Odebrat
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => decreaseCount(meme.id)}
                          className="w-10 h-10 rounded-xl border border-gray-800 hover:bg-gray-950"
                        >
                          –
                        </button>
                        <div className="min-w-10 text-center font-semibold">{count}</div>
                        <button
                          onClick={() => addItem(meme)}
                          className="w-10 h-10 rounded-xl border border-gray-800 hover:bg-gray-950"
                        >
                          +
                        </button>
                      </div>

                      <p className="font-semibold">
                        Mezisoučet: {meme.rating * 25 * count} Kč
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-gray-800 bg-gray-900 p-6 flex items-center justify-between">
              <p className="text-xl font-bold">Celkem</p>
              <p className="text-xl font-bold">{getTotalPrice()} Kč</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
