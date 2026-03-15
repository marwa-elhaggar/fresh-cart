"use server";
import { ForgotPasswordInput } from "@/schemas/forget-password.schema";
import axios, { AxiosError, AxiosRequestConfig } from "axios";
import { forgotPasswordSchema } from "@/schemas/forget-password.schema";

export default async function forgetPasswordAction(data: ForgotPasswordInput) {
    // 1. Validation داخلي قبل ما نكلم الـ API
    const validData = forgotPasswordSchema.safeParse(data);
    
    if (!validData.success) {
        const errors: Record<string, string> = {};
        validData.error.issues.forEach((issue) => {
            const field = issue.path[0] as string;
            errors[field] = issue.message;
        });
        return { success: false, errors };
    }

    try {
        const options: AxiosRequestConfig = {
            method: "POST",
            url: 'https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords',
            data: {
                email: data.email
            }
        };

        const { data: res } = await axios.request(options);

        // 2. التعامل مع حالة النجاح بناءً على الـ Response بتاعك
        if (res.statusMsg === "success") {
            return {
                success: true,
                message: res.message // "Reset code sent to your email"
            };
        } 
        
        // 3. التعامل مع حالة الـ Fail (لو الـ API رجعت statusMsg: fail بس مفيش Error)
        return {
            success: false,
            errors: {
                email: res.message // الرسالة اللي فيها "There is no user registered..."
            }
        };

    } catch (error: any) {
        // 4. التعامل مع الـ Axios Errors (زي 404 أو 500)
        if (error instanceof AxiosError) {
            const apiError = error.response?.data;
            return {
                success: false,
                errors: {
                    email: apiError?.message || "Something went wrong, please try again."
                }
            };
        }
        
        return {
            success: false,
            errors: {
                email: "Connection error, check your internet."
            }
        };
    }
}