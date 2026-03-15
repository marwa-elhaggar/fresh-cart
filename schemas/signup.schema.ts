import { z } from "zod";
export const signupSchema = z.object({
    name: z.string().min(3, "Name must be at least 3 characters long"),
    email: z.email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters long").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"Password must contain at least one lowercase letter, one uppercase letter, one digit, and one special character"),
    confirmPassword: z.string().min(6, "Confirm password must be at least 6 characters long"),
    agree: z.boolean().refine((value) => value, "You must agree to the terms and conditions"),
    phoneNumber: z.string().regex(/^01[0125][0-9]{8}$/,"Please enter a valid Egyptian phone number starting with 010, 011, 012, or 015")
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
});


export type SignupType = z.infer<typeof signupSchema>;





