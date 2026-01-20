import { configureStore } from "@reduxjs/toolkit";
import wishlistSlice from "./slices/wishListSlice";
import cartSlice from './slices/cartSlice'
const store=configureStore({
    reducer:{
        wishlist:wishlistSlice,
        cart:cartSlice
    }
})
export default store