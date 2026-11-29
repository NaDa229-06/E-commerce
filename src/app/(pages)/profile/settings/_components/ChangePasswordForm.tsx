"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { signOut } from "next-auth/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { EyeIcon, EyeOffIcon, LockIcon } from "@/components/ui/Icons";
import { changePassword } from "../_api/changePassword";
import { passwordScheme, passwordSchemeType } from "../scheme/settings.scheme";

const inputs = [
  { name: "currentPassword", label: "Current Password", placeholder: "Enter your current password" },
  { name: "password", label: "New Password", placeholder: "Enter your new password" },
  { name: "rePassword", label: "Confirm New Password", placeholder: "Confirm your new password" },
] as const;

export default function ChangePasswordForm() {
  // Which password inputs are showing their text (the eye button)
  const [visible, setVisible] = useState<Record<string, boolean>>({});

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<passwordSchemeType>({
    resolver: zodResolver(passwordScheme),
    mode: "onTouched",
    defaultValues: { currentPassword: "", password: "", rePassword: "" },
  });

  async function onSubmit(data: passwordSchemeType) {
    const result = await changePassword(data);
    if (!result.ok) return toast.error(result.message);

    toast.success(result.message);
    await signOut({ callbackUrl: "/auth/login" });
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
      <div className="mb-6 flex items-center gap-4">
        <span className="grid size-16 place-items-center rounded-2xl bg-amber-50 text-amber-600">
          <LockIcon className="size-7" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-gray-800">Change Password</h2>
          <p className="text-gray-500">Update your account password</p>
        </div>
      </div>

      {inputs.map((input) => (
        <div key={input.name}>
          <label htmlFor={input.name} className="mb-2 block text-gray-700">{input.label}</label>
          <div className="relative">
            <input
              id={input.name}
              type={visible[input.name] ? "text" : "password"}
              placeholder={input.placeholder}
              {...register(input.name)}
              className={`w-full rounded-xl border-2 py-3 pl-4 pr-12 outline-none focus:border-amber-500 ${
                errors[input.name] ? "border-red-400" : "border-gray-200"
              }`}
            />
            <button
              type="button"
              aria-label="Show or hide password"
              onClick={() => setVisible({ ...visible, [input.name]: !visible[input.name] })}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {visible[input.name] ? <EyeOffIcon className="size-5" /> : <EyeIcon className="size-5" />}
            </button>
          </div>
          {input.name === "password" && !errors.password && (
            <p className="mt-1 text-sm text-gray-500">Must be at least 8 characters with a number and a symbol</p>
          )}
          {errors[input.name] && <p className="mt-1 text-sm text-red-500">{errors[input.name]?.message}</p>}
        </div>
      ))}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex items-center gap-2 rounded-xl bg-amber-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-amber-600/20 hover:bg-amber-700 disabled:opacity-60"
      >
        <LockIcon className="size-5" /> {isSubmitting ? "Changing..." : "Change Password"}
      </button>
    </form>
  );
}
