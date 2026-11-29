import * as z from "zod";

export const checkoutScheme = z.object({
  city: z.string().trim().min(2, "Please enter your city"),
  details: z.string().trim().min(5, "Please enter your full address"),
  phone: z.string().regex(/^01[0125][0-9]{8}$/, "Please enter a valid Egyptian phone number"),
  paymentMethod: z.enum(["cash", "card"]),
});

export type checkoutSchemeType = z.infer<typeof checkoutScheme>;
