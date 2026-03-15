'use server'
import axios, { AxiosRequestConfig } from "axios";
import { cookies } from "next/headers";
import { CartResponse } from "../types/cart.type";


export async function addToCart(productId: string): Promise<CartResponse> {


    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value || null;

    if (!token) {
        throw new Error("unauthorized");
    }
    try {
        const options: AxiosRequestConfig = {
            url: "https://ecommerce.routemisr.com/api/v1/cart",
            method: "POST",
            headers: {
                token
            },
            data: {
                productId
            }
        }

        const { data } = await axios.request(options);
        return data;

    } catch (error: any) {
        console.error("Cart API Error:", error.response?.data || error.message);

        throw new Error("Failed to add to cart");
    }


}

export async function getLoggedUserCart(): Promise<CartResponse> {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value || null;
    if (!token) {
        throw new Error("unauthorized");


    }

    try {
        const options: AxiosRequestConfig = {
            url: "https://ecommerce.routemisr.com/api/v1/cart",
            method: "GET",
            headers: {
                token
            }


        }
        const { data } = await axios.request(options);

        console.log("data", data);
        return data;


    } catch (error: any) {
        console.error("Cart API Error:", error.response?.data || error.message);

        throw new Error("Failed to get logged user cart");
    }

}


export async function updateProductCount(productId: string, count: number): Promise<CartResponse> {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value || null;
    if (!token) {
        throw new Error("unauthorized");
    }
    try {
        const options: AxiosRequestConfig = {
            url: `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
            method: "PUT",
            headers: {
                token
            },
            data: {

                count
            }
        }

        const { data } = await axios.request(options);
        return data;

    } catch (error: any) {
        console.error("Cart API Error:", error.response?.data || error.message);

        throw new Error("Failed to update product count");
    }
}


export async function removeProductFromCart(productId: string): Promise<CartResponse> {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value || null;
    if (!token) {
        throw new Error("unauthorized");
    }
    try {
        const options: AxiosRequestConfig = {
            url: `https://ecommerce.routemisr.com/api/v1/cart/${productId}`,
            method: "DELETE",
            headers: {
                token
            }
        }

        const { data } = await axios.request(options);
        return data;

    } catch (error: any) {
        console.error("Cart API Error:", error.response?.data || error.message);

        throw new Error("Failed to remove product from cart");
    }
}

export async function clearCart(): Promise<CartResponse> {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value || null;
    if (!token) {
        throw new Error("unauthorized");
    }
    try {
        const options: AxiosRequestConfig = {
            url: "https://ecommerce.routemisr.com/api/v1/cart",
            method: "DELETE",
            headers: {
                token
            }
        }

        const { data } = await axios.request(options);
        return data;

    } catch (error: any) {
        console.error("Cart API Error:", error.response?.data || error.message);

        throw new Error("Failed to clear cart");
    }
}
