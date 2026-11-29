import * as z from "zod";

// Profile Information (email and phone can stay empty = don't change them)
export const profileScheme = z.object({
  name: z.string().trim().min(3, "Name must be at least 3 characters").max(20, "Name must be at most 20 characters"),
  email: z.union([z.literal(""), z.email("Please enter a valid email")]),
  phone: z.union([z.literal(""), z.string().regex(/^01[0125][0-9]{8}$/, "Please enter a valid Egyptian phone number")]),
});
export type profileSchemeType = z.infer<typeof profileScheme>;

// Change Password (same password rules as Register)
export const passwordScheme = z
  .object({
    currentPassword: z.string().min(1, "Please enter your current password"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[0-9]/, "Password must contain a number")
      .regex(/[^A-Za-z0-9]/, "Password must contain a symbol"),
    rePassword: z.string().min(1, "Please confirm your new password"),
  })
  .refine((data) => data.password === data.rePassword, {
    message: "Passwords do not match",
    path: ["rePassword"],
  });
export type passwordSchemeType = z.infer<typeof passwordScheme>;
