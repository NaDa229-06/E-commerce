import * as z from "zod";

export const registerScheme = z
  .object({
    name: z.string().min(3, "Name must be at least 3 characters").max(20, "Name must be at most 20 characters"),
    email: z.email("Please enter a valid email"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[0-9]/, "Password must contain a number")
      .regex(/[^A-Za-z0-9]/, "Password must contain a symbol"),
    rePassword: z.string().min(1, "Please confirm your password"),
    phone: z.string().regex(/^01[0125][0-9]{8}$/, "Please enter a valid Egyptian phone number"),
  
    terms: z.boolean().refine((value) => value, "You must agree to the terms"),
  })

  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });


export type registerSchemeType = z.infer<typeof registerScheme>;
