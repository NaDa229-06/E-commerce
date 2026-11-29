"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useSession } from "next-auth/react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { SaveIcon, UserIcon } from "@/components/ui/Icons";
import { updateProfile } from "../_api/updateProfile";
import { profileScheme, profileSchemeType } from "../scheme/settings.scheme";

const inputs = [
  { name: "name", label: "Full Name", type: "text", placeholder: "Enter your name" },
  { name: "email", label: "Email Address", type: "email", placeholder: "Enter your email" },
  { name: "phone", label: "Phone Number", type: "tel", placeholder: "01xxxxxxxxx" },
] as const;

export default function ProfileForm({ name }: { name: string }) {
  const { update } = useSession();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<profileSchemeType>({
    resolver: zodResolver(profileScheme),
    mode: "onTouched",
    defaultValues: { name, email: "", phone: "" },
  });

  async function onSubmit(data: profileSchemeType) {
    const result = await updateProfile(data);
    if (!result.ok) return toast.error(result.message);

    // Save the new name (and email) in the session, so the Navbar shows it right away
    await update({ name: data.name, email: data.email || undefined });
    toast.success(result.message);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5 p-8">
      <div className="mb-6 flex items-center gap-4">
        <span className="grid size-16 place-items-center rounded-2xl bg-green-50 text-green-600">
          <UserIcon className="size-7" />
        </span>
        <div>
          <h2 className="text-lg font-bold text-gray-800">Profile Information</h2>
          <p className="text-gray-500">Update your personal details</p>
        </div>
      </div>

      {inputs.map((input) => (
        <div key={input.name}>
          <label htmlFor={input.name} className="mb-2 block text-gray-700">{input.label}</label>
          <input
            id={input.name}
            type={input.type}
            placeholder={input.placeholder}
            {...register(input.name)}
            className={`w-full rounded-xl border-2 px-4 py-3 outline-none focus:border-green-500 ${
              errors[input.name] ? "border-red-400" : "border-gray-200"
            }`}
          />
          {errors[input.name] && <p className="mt-1 text-sm text-red-500">{errors[input.name]?.message}</p>}
        </div>
      ))}

      <button
        type="submit"
        disabled={isSubmitting}
        className="flex items-center gap-2 rounded-xl bg-green-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-green-600/20 hover:bg-green-700 disabled:opacity-60"
      >
        <SaveIcon className="size-5" /> {isSubmitting ? "Saving..." : "Save Changes"}
      </button>
    </form>
  );
}
