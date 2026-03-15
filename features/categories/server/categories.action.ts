'use server'

import axios, { AxiosRequestConfig } from "axios";
import { CategoryResponse } from "../types/category";

export default async function getCategories(): Promise<CategoryResponse> {
    try {
        const options: AxiosRequestConfig = {
            url: 'https://ecommerce.routemisr.com/api/v1/categories',
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'axios/1.x',
            },

        }
        const response = await axios(options);
        return response.data;
    } catch (error) {
        throw new Error("Failed to fetch categories");
    }
}


export async function getCategoryProducts(categoryId: string): Promise<CategoryResponse> {
    try {
        const options: AxiosRequestConfig = {
            url: `https://ecommerce.routemisr.com/api/v1/subcategories`,
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'User-Agent': 'axios/1.x',
            },

        }
        const response = await axios(options);
        return response.data;
    } catch (error) {
        throw new Error("Failed to fetch category products");
    }
}
