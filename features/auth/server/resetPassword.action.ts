"use server";
import axios, { AxiosError } from "axios";

export default async function resetPasswordAction(data: { email: string; newPassword: string }) {
  try {
    const res = await axios.put( 'https://ecommerce.routemisr.com/api/v1/auth/resetPassword', data);
    
   
    if (res.data.token) {
      return { success: true };
    }
    return { success: false, message: "Failed to reset password" };
  } catch (error: any) {
    if (error instanceof AxiosError) {
      return { success: false, message: error.response?.data.message || "Something went wrong" };
    }
    return { success: false, message: "Internal Server Error" };
  }
}