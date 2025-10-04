export type Category = {
  slug: string;
  name: string;
  url: string;
};

export type CategoryState ={
  categories: Category[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};