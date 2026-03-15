import * as z from "zod";

export const checkOutSchema = z.object({
    city:z.string().min(1,"City is required"),
    details:z.string().min(1,"Details is required"),
    phone:z.string().min(1,"Phone is required").regex(/^01\d{9}$/,"Phone must be an Egyptian number")
})

export type CheckOutSchemaType = z.infer<typeof checkOutSchema>;