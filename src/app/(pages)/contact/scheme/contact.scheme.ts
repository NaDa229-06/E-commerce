import * as z from "zod";

export const contactScheme = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters"),
  email: z.email("Please enter a valid email"),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().trim().min(10, "Message must be at least 10 characters"),
});

export type contactSchemeType = z.infer<typeof contactScheme>;
