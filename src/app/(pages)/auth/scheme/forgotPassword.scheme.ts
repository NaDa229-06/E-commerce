import * as z from "zod";

// Step 1: the email
export const emailScheme = z.object({
  email: z.email("Please enter a valid email"),
});
export type emailSchemeType = z.infer<typeof emailScheme>;

// Step 2: the 6-digit code from the email
export const resetCodeScheme = z.object({
  resetCode: z.string().regex(/^[0-9]{6}$/, "Please enter the 6-digit code"),
});
export type resetCodeSchemeType = z.infer<typeof resetCodeScheme>;

// Step 3: the new password (same rules as Register)
export const newPasswordScheme = z
  .object({
    newPassword: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[0-9]/, "Password must contain a number")
      .regex(/[^A-Za-z0-9]/, "Password must contain a symbol"),
    rePassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.newPassword === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });
export type newPasswordSchemeType = z.infer<typeof newPasswordScheme>;
