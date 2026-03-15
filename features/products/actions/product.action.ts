'use server'

import axios, { AxiosRequestConfig } from "axios";
import { ProductDetailsResponse } from "../types/products.type";

export async function getProducts() {
  try {
   const options : AxiosRequestConfig = {
    method: "GET",
    url: "https://ecommerce.routemisr.com/api/v1/products",
    headers: {
    'Accept': 'application/json',
    'User-Agent': 'axios/1.x', 
    },
   }
   const {data} = await axios.request(options);
   return data;
  } catch (error) {
   throw new Error("Failed to fetch products");
  }
}



export async function getProductById(id: string) : Promise<ProductDetailsResponse> {
  try {
   const options : AxiosRequestConfig = {
    method: "GET",
    url:   `https://ecommerce.routemisr.com/api/v1/products/${id}`,
    headers: {
    'Accept': 'application/json',
    'User-Agent': 'axios/1.x', 
    },
   }
   const {data} = await axios.request(options);
   return data;
  } catch (error) {
   throw new Error("Failed to fetch product");
  }
}
