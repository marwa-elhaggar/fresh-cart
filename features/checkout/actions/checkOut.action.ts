'use server'

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getLoggedUserCart } from "../../cart/actions/cart.action";
import { cookies } from "next/headers";
import axios, { AxiosRequestConfig } from "axios";
import { CheckOutSchemaType } from "../schema/checkOut.schema";



export async function createCashOrderAction({ cartId, shippingAddress }: { cartId: string, shippingAddress: CheckOutSchemaType }) {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) {
        redirect('/login');
    }
    const options: AxiosRequestConfig = {
        method: 'POST',
        url: `https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
        headers: {
            'Content-Type': 'application/json',
            token
        },
        data: { shippingAddress }
    }
    try {
        const {data} = await axios.request(options);
        
        
        return data;
    } catch (error) {
        console.log("there is some error");
    }
}

export async function createOnlineOrderAction({ cartId, shippingAddress }: { cartId: string, shippingAddress: CheckOutSchemaType }) {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) {
        redirect('/login');
    }
    const options: AxiosRequestConfig = {
        method: 'POST',
        url: `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000/orders`,
        headers: {
            'Content-Type': 'application/json',
            token
        },
        data: { shippingAddress }
    }
    try {
        const {data} = await axios.request(options);
        return data;
    } catch (error) {
        console.log(error);
    }
}