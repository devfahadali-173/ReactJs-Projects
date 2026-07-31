import { configureStore } from "@reduxjs/toolkit";
import FavouriteReducer from "../Slice/FavouriteSlice.js"
export const store=configureStore({
    reducer :{
         favourite:FavouriteReducer
    }
})