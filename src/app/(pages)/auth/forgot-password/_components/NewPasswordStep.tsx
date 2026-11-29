"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { LockIcon } from "@/components/ui/Icons";
import { resetPassword } from "../../_api/resetPassword";
import { newPasswordScheme, newPasswordSchemeType } from "../../scheme/forgotPassword.scheme";

const inputs = [
  { name: "newPassword", label: "New Password", placeholder: "Enter your new password" },
  { name: "rePassword", label: "Confirm Password", placeholder: "Confirm your new password" },
] as const;

export default function NewPasswordStep({ email, onSuccess }: { email: string; onSuccess: () => void }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<newPasswordSchemeType>({
    resolver: zodResolver(newPasswordScheme),
    mode: "onTouched",
    defaultValues: { newPassword: "", rePassword: "" },
  });

  async function onSubmit(data: newPasswordSchemeType) {
    const result = await resetPassword(email, data.newPassword);
    if (!result.ok) return toast.error(result.message);

    toast.success(result.message);
    onSuccess();
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {inputs.map((input) => (
        <div key={input.name}>
          <label htmlFor={input.name} className="mb-2 block text-sm font-semibold text-gray-700">{input.label}</label>
          <div className="relative">
            <LockIcon className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
            <input
              id={input.name}
              type="password"
              placeholder={input.placeholder}
              {...register(input.name)}
              className={`w-full rounded-xl border-2 py-3 pl-11 pr-4 outline-none focus:border-green-500 ${
                errors[input.name] ? "border-red-400" : "border-gray-200"
              }`}
            />
          </div>
          {errors[input.name] && <p className="mt-1 text-sm text-red-500">{errors[input.name]?.message}</p>}
        </div>
      ))}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
      >
        {isSubmitting ? "Resetting..." : "Reset Password"}
      </button>
    </form>
  );
}
