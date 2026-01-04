import type { Meme, MemeCategory } from "../types/meme";

export const API_URL = "https://api.imgflip.com/get_memes";
export const CATEGORIES: MemeCategory[] = ["animals", "celebrities", "gaming", "school", "random"];

type ImgFlipResponse = {
  success: boolean;
  data: {
    memes: Array<{
      id: string;
      name: string;
      url: string;
      width: number;
      height: number;
      box_count: number;
    }>;
  };
};

function randomRating(): 1 | 2 | 3 | 4 | 5 {
  return (Math.floor(Math.random() * 5) + 1) as 1 | 2 | 3 | 4 | 5;
}

function randomCategory(): MemeCategory {
  return CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
}

export async function getMemes(): Promise<Meme[]> {
  const res = await fetch(API_URL);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);

  const json = (await res.json()) as ImgFlipResponse;
  if (!json.success) throw new Error("API failed");

  return json.data.memes.map((m) => ({
    ...m,
    rating: randomRating(),
    category: randomCategory(),
  }));
}
