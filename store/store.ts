import { configureStore } from "@reduxjs/toolkit";
import { authReducer } from "@/features/auth/store/auth.slice";
import { AuthState } from "@/features/auth/store/auth.slice";
import { CartState } from "@/features/cart/store/cart.slice";
import { cartReducer } from "@/features/cart/store/cart.slice";
import { wishlistReducer } from "@/features/wishlist/store/wishlist.slice";
import { WishlistState } from "@/features/wishlist/store/wishlist.slice";
export type preloadedState = {
    auth: AuthState,
    cart:CartState,
    wishlist:WishlistState
}
export function createStore(preloadedState:preloadedState){
    const store = configureStore({
    reducer:{
       auth:authReducer,
       cart:cartReducer,
       wishlist:wishlistReducer 
    },
    preloadedState
})
 return store;
}

export type appStore = ReturnType<typeof createStore>;
export type AppState = ReturnType<appStore["getState"]>