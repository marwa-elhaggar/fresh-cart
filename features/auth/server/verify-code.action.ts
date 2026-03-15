import axios, { AxiosError } from "axios";

export default async function verifyCodeAction(data: { resetCode: string }) {
  try {
    const res = await axios.post('https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode' , data);
    
    
    if (res.data.status === "Success") {
      return { success: true };
    }
    return { success: false, message: "Invalid code" };
  } catch (error: any) {
    if (error instanceof AxiosError) {
      return { success: false, message: error.response?.data.message || "Invalid or expired code" };
    }
    return { success: false, message: "Internal Server Error" };
  }
}