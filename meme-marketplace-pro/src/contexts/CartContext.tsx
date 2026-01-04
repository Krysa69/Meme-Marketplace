import { createContext, useMemo } from "react";
import type { Meme } from "../types/meme";
import type { CartItem } from "../types/cart";
import { useLocalStorage } from "../hooks/useLocalStorage";

type CartContextValue = {
  items: CartItem[];
  addItem: (meme: Meme) => void;
  removeItem: (id: string) => void;
  decreaseCount: (id: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalCount: () => number;
};

export const CartContext = createContext<CartContextValue | undefined>(undefined);

const KEY = "meme_cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useLocalStorage<CartItem[]>(KEY, []);

  const addItem = (meme: Meme) => {
    setItems((prev) => {
      const ex = prev.find((x) => x.meme.id === meme.id);
      if (ex) {
        return prev.map((x) => (x.meme.id === meme.id ? { ...x, count: x.count + 1 } : x));
      }
      return [...prev, { meme, count: 1 }];
    });
  };

  const removeItem = (id: string) => setItems((prev) => prev.filter((x) => x.meme.id !== id));

  const decreaseCount = (id: string) => {
    setItems((prev) => {
      const ex = prev.find((x) => x.meme.id === id);
      if (!ex) return prev;
      if (ex.count <= 1) return prev.filter((x) => x.meme.id !== id);
      return prev.map((x) => (x.meme.id === id ? { ...x, count: x.count - 1 } : x));
    });
  };

  const clearCart = () => setItems([]);

  const getTotalPrice = () =>
    items.reduce((sum, it) => sum + it.meme.rating * 25 * it.count, 0);

  const getTotalCount = () => items.reduce((sum, it) => sum + it.count, 0);

  const value = useMemo(
    () => ({ items, addItem, removeItem, decreaseCount, clearCart, getTotalPrice, getTotalCount }),
    [items]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
