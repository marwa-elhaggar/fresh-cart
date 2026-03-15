import { z } from "zod";

export const loginSchema = z.object({
    email: z.string().nonempty("email is required").pipe(z.email("Invalid email address")),
    password: z.string().min(6, "Password must be at least 6 characters long").nonempty("password is required"),
    rememberMe: z.boolean() 
})

export type LoginType = z.infer<typeof loginSchema>;