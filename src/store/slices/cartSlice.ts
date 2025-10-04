import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { CartState, SelectedProduct } from "../../types/cartTypes";
import type { RootState } from "../store";

const initialState : CartState = {
    cartItems :[]
}

const cartSlice = createSlice({
    name:"cart",
    initialState : initialState,
    reducers : {
        addCartItem : (state,action : PayloadAction<SelectedProduct>)=>{
            const existingProduct = state.cartItems.find(ci=>ci.product.id===action.payload.product.id);
            if(existingProduct)
            {   
                existingProduct.quantity += action.payload.quantity;
            }
            else
            {
                state.cartItems.push(action.payload);
            }
        },
        reduceQuantity : (state,action : PayloadAction<number>)=>{
            const existingProduct = state.cartItems.find(ci=>ci.product.id===action.payload);
            if(existingProduct && existingProduct.quantity>1)
            {   
                existingProduct.quantity--;
            }
            else
            {
                state.cartItems = state.cartItems.filter(ci=>ci.product.id!==action.payload);
            }
        },
        removeCartItem : (state,action)=>{
            const existingProduct = state.cartItems.find(ci=>ci.product.id===action.payload);
            if(existingProduct)
            {   
                state.cartItems = state.cartItems.filter(ci=>ci.product.id!==action.payload);
            }
        }
    }
});

export const {addCartItem,reduceQuantity,removeCartItem} = cartSlice.actions;
export const cartReducer = cartSlice.reducer;
export const selectCartItems = (state:RootState)=>state.cart.cartItems