import { configureStore } from "@reduxjs/toolkit";
import {productReducer} from "./slices/productSlice";
import { cartReducer } from "./slices/cartSlice";
import { categoryReducer } from "./slices/categorySlice";
import { filterCategoryReducer } from "./slices/filterCategorySlice";
import { searchReducer } from "./slices/searchFilterSlice";


export const store = configureStore({
    reducer : {
        products: productReducer,
        cart : cartReducer,
        categories : categoryReducer,
        filterCategory:filterCategoryReducer,
        searchFilter : searchReducer,
    }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;