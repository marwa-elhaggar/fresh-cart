import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WishlistItem } from "@/features/wishlist/types/whishlist.type";



export interface WishlistState {
  wishlistItems: WishlistItem[]; 
  wishlistIds: string[];        
  loading: boolean;
  error: string | null;
  count:number;
}

const initialState: WishlistState = {
  wishlistItems: [],
  wishlistIds: [],
  loading: false,
  error: null,
  count:0
};


const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    setWishlist: (state, action) => {
      state.wishlistItems = action.payload.data;
      state.count = action.payload.count;
      state.wishlistIds = action.payload.data.map((item: any) => item._id);
      
      state.loading = false;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    }
  },
});

export const { setWishlist, setLoading, setError } = wishlistSlice.actions;
export const wishlistReducer = wishlistSlice.reducer;