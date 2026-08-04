import { configureStore } from "@reduxjs/toolkit";
import FavouriteReducer from "../Slice/FavouriteSlice.js"
import CartReducer from "../Slice/CartSlice.js"
import { combineReducers } from "@reduxjs/toolkit";
import storage from "redux-persist/es/storage";
import { persistReducer, persistStore } from "redux-persist";
const rootReducer = combineReducers({
    favourite: FavouriteReducer,
    cart: CartReducer
})

const persisconfig = {
    key: "root",
    storage,
    version: 1,
}

const persistedState = persistReducer(persisconfig, rootReducer);
export const store = configureStore({
    reducer: persistedState,
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        serializableCheck: false
    })
})
export const persistor = persistStore(store);