"use server"
import { signupSchema } from "@/schemas/signup.schema";
import { SignupType } from "../types/signup.type";
import { success } from "zod";
import axios, { AxiosError, AxiosRequestConfig } from "axios"

export default async function signupAction(data: SignupType) {

    const values = data;

    const validData = signupSchema.safeParse(values);
    console.log(validData);


    if (!validData.success) {
        const errors: Record<string, string> = {};

        if (validData.error) {
            validData.error.issues.forEach((issue) => {
                const field = issue.path[0] as string;
                const message = issue.message;
                if (!errors[field]) {
                    errors[field] = message;
                }


            })

            return {
                success: false,
                message: "validation errors ",
                errors
            }
        }

    }

    try {
        console.log("hhhaaaiii")
        const requestBody = {
            name: values.name,
            email: values.email,
            password: values.password,
            rePassword: values.confirmPassword, // هنا التغيير المهم
            phone: values.phoneNumber // تأكد برضه إن الـ API محتاج اسمه phone مش phoneNumber
        };
        const options:AxiosRequestConfig = {
            url: 'https://ecommerce.routemisr.com/api/v1/auth/signup',
            method: "POST",
            data: requestBody,
        }

        const { data } = await axios.request(options);

        if (data.message === "success") {


            return {
                success: true,
                message: "your account has been created successfully !",
                data


            }

        }

    } catch (err: any) {
        if (err instanceof AxiosError)

            console.log(err.response?.data)



    }


}

