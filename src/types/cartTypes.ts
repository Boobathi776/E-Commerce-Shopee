import type { Product } from "./productTypes";

export type SelectedProduct = {
    product : Product,
    quantity : number,
}

export type CartState = {
    cartItems : SelectedProduct[],
};

