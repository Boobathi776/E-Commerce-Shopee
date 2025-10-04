import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import type { Category } from "../../types/category";

type FilterCategoryState = { value: Category | null };

const initialState: FilterCategoryState = {
  value: null,
};

const filterCategorySlice = createSlice({
  name: "filterCategory",
  initialState,
  reducers: {
    addSelectedCategory: (state, action: PayloadAction<Category>) => {
      state.value = action.payload; 
    },
    removeFilterCategory: (state) => {
      state.value = null; 
    },
  },
});

export const filterCategoryReducer = filterCategorySlice.reducer;
export const { addSelectedCategory, removeFilterCategory } =
  filterCategorySlice.actions;
export const selectFilterCategories = (state: RootState) =>
  state.filterCategory.value;
