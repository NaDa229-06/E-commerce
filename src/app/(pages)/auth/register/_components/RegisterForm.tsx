"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "react-toastify";
import { EyeIcon, EyeOffIcon, FacebookIcon, GoogleIcon, UserPlusIcon } from "@/components/ui/Icons";
import { signUp } from "../../_api/register";
import { registerScheme, registerSchemeType } from "../../scheme/register.scheme";


const inputs = [
  { name: "name", label: "Name", type: "text", placeholder: "Ali" },
  { name: "email", label: "Email", type: "email", placeholder: "ali@example.com" },
  { name: "password", label: "Password", type: "password", placeholder: "create a strong password" },
  { name: "rePassword", label: "Confirm Password", type: "password", placeholder: "confirm your password" },
  { name: "phone", label: "Phone Number", type: "tel", placeholder: "01012345678" },
] as const;

// How strong is the password? (0 = empty, 3 = strong)
function getPasswordStrength(password: string) {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
}
const strengthLevels = [
  { text: "Weak", color: "bg-gray-200", width: "w-0" },
  { text: "Weak", color: "bg-red-500", width: "w-1/3" },
  { text: "Medium", color: "bg-yellow-500", width: "w-2/3" },
  { text: "Strong", color: "bg-green-600", width: "w-full" },
];

export default function RegisterForm() {
  const router = useRouter();
  // Which password inputs are showing their text (the eye button)
  const [visible, setVisible] = useState<Record<string, boolean>>({});

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<registerSchemeType>({
    resolver: zodResolver(registerScheme),
    mode: "onTouched", // show the error when the user leaves the input
    defaultValues: { name: "", email: "", password: "", rePassword: "", phone: "", terms: false },
  });

  // useWatch gives us the password while the user is typing it
  const password = useWatch({ control, name: "password" });
  const strength = strengthLevels[getPasswordStrength(password)];

  // Runs only when all the inputs are valid
  async function onSubmit(data: registerSchemeType) {
    const result = await signUp(data);

    if (result.ok) {
      toast.success(result.message);
      router.push("/auth/login");
    } else {
      toast.error(result.message);
    }
  }

  return (
    <div className="rounded-2xl bg-white p-8 shadow-lg">
      <h1 className="text-center text-3xl font-semibold text-gray-800">Create Your Account</h1>
      <p className="mt-1 text-center text-gray-500">Start your fresh journey with us today</p>

      {/* Social buttons (design only for now) */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button type="button" className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 py-2.5 hover:bg-gray-50">
          <GoogleIcon className="size-4" /> Google
        </button>
        <button type="button" className="flex items-center justify-center gap-2 rounded-lg border border-gray-200 py-2.5 hover:bg-gray-50">
          <FacebookIcon className="size-4" /> Facebook
        </button>
      </div>

      <div className="my-5 flex items-center gap-4 text-sm text-gray-500">
        <span className="h-px flex-1 bg-gray-200" /> or <span className="h-px flex-1 bg-gray-200" />
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        {inputs.map((input) => (
          <div key={input.name}>
            <label htmlFor={input.name} className="mb-1.5 block text-gray-700">
              {input.label}
              <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                id={input.name}
                type={input.type === "password" && visible[input.name] ? "text" : input.type}
                placeholder={input.placeholder}
                {...register(input.name)}
                className={`w-full rounded-lg border px-4 py-2.5 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 ${
                  input.type === "password" ? "pr-12" : ""
                } ${errors[input.name] ? "border-red-400" : "border-gray-200"}`}
              />
              {/* Eye button: only on the password inputs */}
              {input.type === "password" && (
                <button
                  type="button"
                  aria-label="Show or hide password"
                  onClick={() => setVisible({ ...visible, [input.name]: !visible[input.name] })}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {visible[input.name] ? <EyeOffIcon className="size-5" /> : <EyeIcon className="size-5" />}
                </button>
              )}
            </div>

            {/* Password strength bar (only under the password input) */}
            {input.name === "password" && (
              <div className="mt-2">
                <div className="flex items-center gap-3">
                  <div className="h-1 flex-1 rounded-full bg-gray-200">
                    <div className={`h-1 rounded-full transition-all ${strength.color} ${strength.width}`} />
                  </div>
                  <span className="text-xs text-gray-600">{strength.text}</span>
                </div>
                <p className="mt-1 text-xs text-gray-500">Must be at least 8 characters with numbers and symbols</p>
              </div>
            )}

            {errors[input.name] && <p className="mt-1 text-sm text-red-500">{errors[input.name]?.message}</p>}
          </div>
        ))}

        <div>
          <label className="flex items-center gap-3 text-gray-700">
            <input type="checkbox" {...register("terms")} className="size-4 accent-green-600" />
            <span>
              I agree to the{" "}
              <Link href="/terms" className="text-green-600 hover:underline">Terms of Service</Link> and{" "}
              <Link href="/privacy" className="text-green-600 hover:underline">Privacy Policy</Link>
              <span className="text-red-500"> *</span>
            </span>
          </label>
          {errors.terms && <p className="mt-1 text-sm text-red-500">{errors.terms.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
        >
          <UserPlusIcon className="size-5" />
          {isSubmitting ? "Creating Account..." : "Create My Account"}
        </button>
      </form>

      <p className="mt-8 border-t border-gray-100 pt-6 text-center text-gray-600">
        Already have an account?{" "}
        <Link href="/auth/login" className="text-green-600 hover:underline">Sign In</Link>
      </p>
    </div>
  );
}
