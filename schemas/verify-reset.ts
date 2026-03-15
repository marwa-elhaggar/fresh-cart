import { z } from "zod";
export const verifyCodeSchema = z.object({
    resetCode: z.string().min(1, "Reset code is required"),
});

export type VerifyCodeSchema = z.infer<typeof verifyCodeSchema>;