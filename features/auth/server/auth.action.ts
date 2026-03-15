"use server"

import { cookies } from "next/headers";
import { AuthState } from "../store/auth.slice";

import  axios, { AxiosRequestConfig } from "axios";


export async function setToken(token:string , rememberMe:boolean):Promise<void>{

    const cookieStore = await cookies();
    cookieStore.set("token",token,{
        httpOnly:true,
        maxAge:rememberMe ? 30*24*60*60 : 1*24*60*60
    })
    
}


export async function getToken():Promise<string | null>{
    const cookieStore = await cookies();
    return cookieStore.get("token")?.value || null;
}

export async function removeToken():Promise<void>{
    const cookieStore = await cookies();
    cookieStore.delete("token");
}


export async function verifyToken():Promise<AuthState>{
   const cookieStore = await cookies();
   const token = cookieStore.get("token")?.value || null ;
   if(!token){
    
    return {
        isAuthenticated:false,
        user:null
    }
   }

   try{
    const options :AxiosRequestConfig = {
        url:'https://ecommerce.routemisr.com/api/v1/auth/verifyToken',
        method:'GET',
        headers:{
            token:token
        }
    }

    const {data} = await axios.request(options);
   if(data.message === "verified"){
    console.log("he de eldata ",data)
    const{name , role , id }=data.decoded;
    return {
        isAuthenticated:true,
        user:{
            name,
            role,
            id,
        }
    }
   }
   else{
    console.log("elshart ghalat")
    return {
        isAuthenticated:false,
        user:null
    }
   }
   }
   catch(error){
    console.log(error)
    return {
        isAuthenticated:false,
        user:null
    }
   }
  
}
