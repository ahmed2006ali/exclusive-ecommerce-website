import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "../features/cart/cart";
import authReducer from "../features/auth/auth";
import whislistReducer from "../features/wishlist/wishlist";
import ordersReducer from "../features/orders/orders";

export const store = configureStore({
    reducer:{
        cart: cartReducer,
        auth:authReducer,
        whishlist:whislistReducer,
        orders:ordersReducer,
    }
})