import { createSlice, PayloadAction } from "@reduxjs/toolkit";
type User = {
    name:string,
    role:string,
    id?:string,
    email?:string ,
}
export type AuthState = {
    user: User | null;
    isAuthenticated: boolean;
    
}
const initialState:AuthState = {
    user: null,
    isAuthenticated: false,
}




const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setUser: (state, action:PayloadAction<{user:User | null,isAuthenticated:boolean}>) => {
            state.user = action.payload.user;
            state.isAuthenticated = action.payload.isAuthenticated;
        },
       
    },
})

export const { setUser, } = authSlice.actions;
export  const authReducer = authSlice.reducer;