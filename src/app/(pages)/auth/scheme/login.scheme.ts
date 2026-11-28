import * as z from "zod";


export const loginScheme = z.object({
  email: z.email("Please enter a valid email"),
  password: z.string().min(1, "Please enter your password"),
});


export type loginSchemeType = z.infer<typeof loginScheme>;
