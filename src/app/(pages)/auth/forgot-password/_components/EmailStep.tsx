"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { MailIcon } from "@/components/ui/Icons";
import { forgotPassword } from "../../_api/forgotPassword";
import { emailScheme, emailSchemeType } from "../../scheme/forgotPassword.scheme";

export default function EmailStep({ onSuccess }: { onSuccess: (email: string) => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<emailSchemeType>({
    resolver: zodResolver(emailScheme),
    mode: "onTouched",
    defaultValues: { email: "" },
  });

  async function onSubmit(data: emailSchemeType) {
    const result = await forgotPassword(data.email);
    if (!result.ok) return toast.error(result.message);

    toast.success(result.message);
    onSuccess(data.email);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-semibold text-gray-700">Email Address</label>
        <div className="relative">
          <MailIcon className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
          <input
            id="email"
            type="email"
            placeholder="Enter your email address"
            {...register("email")}
            className={`w-full rounded-xl border-2 py-3 pl-11 pr-4 outline-none focus:border-green-500 ${
              errors.email ? "border-red-400" : "border-gray-200"
            }`}
          />
        </div>
        {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
      >
        {isSubmitting ? "Sending..." : "Send Reset Code"}
      </button>

      <p className="text-center text-gray-600">
        Remember your password?{" "}
        <Link href="/auth/login" className="font-semibold text-green-600 hover:underline">Sign In</Link>
      </p>
    </form>
  );
}
