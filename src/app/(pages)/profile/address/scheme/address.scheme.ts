import * as z from "zod";

export const addressScheme = z.object({
  name: z.string().trim().min(2, "Please enter an address name"),
  details: z.string().trim().min(5, "Please enter the full address"),
  phone: z.string().regex(/^01[0125][0-9]{8}$/, "Please enter a valid Egyptian phone number"),
  city: z.string().trim().min(2, "Please enter the city"),
});

export type addressSchemeType = z.infer<typeof addressScheme>;
