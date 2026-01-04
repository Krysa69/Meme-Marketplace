export type MemeCategory = "animals" | "celebrities" | "gaming" | "school" | "random";

export type Meme = {
  id: string;
  name: string;
  url: string;
  width: number;
  height: number;
  box_count: number;

  rating: 1 | 2 | 3 | 4 | 5;
  category: MemeCategory;
};
