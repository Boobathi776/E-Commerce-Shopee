import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";


const searchFilterSlice = createSlice({
    name :"searchFilter",
    initialState:"",
    reducers : {
        addSearchFilter :(state,action:PayloadAction<string>)=>
        {
            state = action.payload;
        }
    }
});

export const {addSearchFilter} = searchFilterSlice.actions;
export const searchReducer = searchFilterSlice.reducer;
export const selectSearchFilter = (state:RootState)=>state.searchFilter;
