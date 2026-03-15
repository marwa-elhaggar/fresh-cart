
'use server'
import axios, { AxiosRequestConfig } from "axios";
import { cookies } from "next/headers";

export async function addToWishlist(productId: string) {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;  
    if(!token){
        throw new Error("you must be logged in to add to wishlist");
    }
    try {
        const options:AxiosRequestConfig = {
            url: `https://ecommerce.routemisr.com/api/v1/wishlist`,
            method: "POST",
            headers: {
                token
            },
            data: { productId },
        };
        const {data} = await axios(options);
        return data;
    } catch (error) {
        console.error("failed to add to wishlist", error);
    }
}



export async function getLoggedUserWishlist() {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;  
    if(!token){
        throw new Error("you must be logged in to get wishlist");
    }
    try {
        const options:AxiosRequestConfig = {
            url: 'https://ecommerce.routemisr.com/api/v1/wishlist',
            method: "GET",


            headers: {
                token,
            },
        };
        const {data} = await axios(options);
        return data;
    } catch (error) {
        console.error("failed to get wishlist", error);
    }
}


export async function removeFromWishlist(productId: string) {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;  
    if(!token){
        throw new Error("you must be logged in to remove from wishlist");
    }
    try {
        const options:AxiosRequestConfig = {
            url: `https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`,
            method: "DELETE",
            headers: {
                token
            },
        };
        const {data} = await axios(options);
        return data;
    } catch (error) {
        console.error("failed to remove from wishlist", error);
    }
}