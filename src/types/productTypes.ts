// export type Product = {
//   id: number;
//   title: string;
//   description: string;
//   category: string;
//   price: number;
//   discountPercentage :number;
//   rating : number;
//   stock:number;
//   tags : string[];
//   brand : string;
//   images: string[];
// };

export type Review = {
  rating: number;
  comment:string;
  date: Date;
  reviewerName: string;
  reviewerEmail: string;
};

export type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage?: number;
  rating: number; // keep as number if you only need average rating
  stock: number;
  brand: string;
  images: string[];
  thumbnail?: string;
  // review : Review[];
};

export type ProductState = {
  items: Product[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};
