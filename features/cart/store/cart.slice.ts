import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem, CartResponse } from "../types/cart.type";


export interface CartState {
    numOfCartItems: number;
    cartId: string | null;
    products: CartItem[];
    totalCartPrice: number;
    isLoading: boolean;
    error: string | null;
}
const initialState: CartState = {
    numOfCartItems: 0,
    cartId: null,
    products: [],
    totalCartPrice: 0,
    isLoading: false,
    error: null
}

const cartSlice = createSlice({


    name: "cart",
    initialState: initialState,
    reducers: {
        setCartCount: (state, action) => {
            state.numOfCartItems = action.payload;
        },
        setCartId: (state, action) => {
            state.cartId = action.payload;
        },
        setCartProducts: (state, action) => {
            state.products = action.payload;
        },
        setCartPrice: (state, action) => {
            state.totalCartPrice = action.payload;
        },
        setCartLoading: (state, action) => {
            state.isLoading = action.payload;
        },
        setCartError: (state, action) => {
            state.error = action.payload;
        },
        setLoading: (state, action) => {
            state.isLoading = action.payload;
        },

        addToCartLocal: (state, action) => {
            const newProduct = {
                count: 1,
                price: action.payload.price,
                product: action.payload, // هنا لازم الـ payload يكون هو كائن المنتج بالكامل (title, image, الخ)
                _id: action.payload._id
            };
            state.products.push(newProduct);
            state.numOfCartItems += 1;
        },
        removeFromCart: (state, action) => {

        },
        setCart: function (state, action: PayloadAction<CartResponse>) {
            state.products = action.payload.data.products;
            state.numOfCartItems = action.payload.numOfCartItems;
            state.cartId = action.payload.cartId;
            state.totalCartPrice = action.payload.data.totalCartPrice;


        },
        updateLocalCount: (state, action: PayloadAction<{ id: string, count: number }>) => {
            // بنلف على المنتجات وندور على اللي الـ id بتاعه مطابق
            const item = state.products.find(p => p.product._id === action.payload.id);
            if (item) {
                item.count = action.payload.count; // بنحدث الكمية
            }
        },
        clearCartLocal: (state) => {
            state.products = [];
            state.totalCartPrice = 0;
            state.numOfCartItems = 0;
        },
        removeItemLocal: (state, action: PayloadAction<string>) => {
            // بنعمل فلتر للمنتجات ونشيل اللي الـ id بتاعه مطابق
            state.products = state.products.filter(p => p.product._id !== action.payload);

            // تحديث الـ count بتاع الكارت عشان الرقم اللي فوق في الـ Navbar يصغر
            state.numOfCartItems = state.products.length;
        }
    }
})


export const cartReducer = cartSlice.reducer;
export const cartActions = cartSlice.actions;
export const { setCart, setCartCount, setCartId, setCartProducts, setCartPrice, setCartLoading, setCartError, setLoading, removeFromCart, clearCartLocal } = cartSlice.actions;
export const { updateLocalCount } = cartSlice.actions;