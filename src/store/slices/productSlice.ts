import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Product, ProductState } from "../../types/productTypes";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";

const initialState:ProductState = {
    items : [],
    status :"idle",
    error : null,
};

export const fetchProducts = createAsyncThunk<Product[],string>(
  "products/fetchProducts",
  async (url) => {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch product details");

    const data = await res.json();

    return data.products.map((p: any) => ({
      id: p.id,
      title: p.title,
      description: p.description,
      category: p.category,
      price: p.price,
      discountPercentage: p.discountPercentage,
      rating: typeof p.rating === "number" ? p.rating : p.rating.rate ?? 0,
      stock: p.stock,
      brand: p.brand,
      images: p.images,
      thumbnail: p.thumbnail,
    //   Reviews : p.reviews
    }));
  }
);

const productSlice = createSlice({
    name:"products",
    initialState : initialState,
    reducers : {
        addItem : (state,action:PayloadAction<Product>)=>{
            state.items.push(action.payload);
        }
    },
    extraReducers : (builder)=>{
        builder.addCase(fetchProducts.pending,(state)=>{
            state.status = "loading";
            state.error = null;
        })
        .addCase(fetchProducts.fulfilled,(state,action)=>{
            state.status = "succeeded";
            state.items = action.payload;
            state.error = null;
        })
        .addCase(fetchProducts.rejected,(state,action)=>{
            state.status = "failed";
            state.error = action.error.message ?? "Something went wrong";
        })
    }
}
)

export const productReducer =  productSlice.reducer;
export const {addItem} = productSlice.actions;
export const products = (state : RootState)=>state.products.items;
export const productStatus = (state : RootState)=>state.products.status;
export const productError = (state: RootState)=>state.products.error;


