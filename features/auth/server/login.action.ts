"use server";

import { LoginType } from "@/schemas/login.schema";
import { loginSchema } from "@/schemas/login.schema";
import axios, { AxiosError, AxiosRequestConfig } from "axios";

export default async function loginAction(data: LoginType) {
     const validData = loginSchema.safeParse(data);
    const errors:Record<string,string>  = {};
    validData.error?.issues.forEach((issue)=>{
         const field = issue.path[0] as string;
                const message = issue.message;
                if (!errors[field]) {
                    errors[field] = message;
                }
    })
   
    if(!validData.success){
        return {
            success:false,
            errors
        }
    }

    try {
       const options:AxiosRequestConfig = {
        method:"POST",
        url:'https://ecommerce.routemisr.com/api/v1/auth/signin',
        data:data
       }
       const {data:res} = await axios.request(options);
       if(res.message === "success"){
        return {
            success:true,
            message:"welcome back !",
            data:res
        }
       }else{
        return {
            success:false,
            message:"something went wrong",
            errors:{
                message:res.message ||"invalid credentials"
            }
        }
       }

    } catch (error:any) {
        if(error instanceof AxiosError){
            const errorMessage = error.response?.data.message;
          if(errorMessage === "Incorrect email or password"){
            return {
                success:false,
                message:"invalid credentials",
                errors:{
                    
                    email:errorMessage,
                    password:errorMessage
                 
                }
            }
          }
        }
    }
}