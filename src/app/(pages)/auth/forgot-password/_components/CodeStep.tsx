"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { ArrowLeftIcon, ShieldIcon } from "@/components/ui/Icons";
import { forgotPassword } from "../../_api/forgotPassword";
import { verifyResetCode } from "../../_api/verifyResetCode";
import { resetCodeScheme, resetCodeSchemeType } from "../../scheme/forgotPassword.scheme";

type Props = {
  email: string;
  onSuccess: () => void;
  onChangeEmail: () => void;
};

export default function CodeStep({ email, onSuccess, onChangeEmail }: Props) {
  const [isResending, setIsResending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<resetCodeSchemeType>({
    resolver: zodResolver(resetCodeScheme),
    mode: "onTouched",
    defaultValues: { resetCode: "" },
  });

  async function onSubmit(data: resetCodeSchemeType) {
    const result = await verifyResetCode(data.resetCode);
    if (!result.ok) return toast.error(result.message);

    toast.success(result.message);
    onSuccess();
  }

  // "Resend Code" = send the same email to the forgot password API again
  async function resendCode() {
    setIsResending(true);
    const result = await forgotPassword(email);
    setIsResending(false);

    if (result.ok) toast.success("A new code has been sent");
    else toast.error(result.message);
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      <div>
        <label htmlFor="resetCode" className="mb-2 block text-sm font-semibold text-gray-700">Verification Code</label>
        <div className="relative">
          <ShieldIcon className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
          <input
            id="resetCode"
            inputMode="numeric"
            maxLength={6}
            placeholder="••••••"
            autoComplete="one-time-code"
            {...register("resetCode")}
            className={`w-full rounded-xl border-2 px-11 py-4 text-center text-xl tracking-[0.75em] outline-none focus:border-green-500 ${
              errors.resetCode ? "border-red-400" : "border-gray-200"
            }`}
          />
        </div>
        {errors.resetCode && <p className="mt-1 text-sm text-red-500">{errors.resetCode.message}</p>}
      </div>

      <p className="text-center text-sm text-gray-600">
        Didn&apos;t receive the code?{" "}
        <button type="button" onClick={resendCode} disabled={isResending} className="font-semibold text-green-600 hover:underline disabled:opacity-60">
          {isResending ? "Sending..." : "Resend Code"}
        </button>
      </p>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-xl bg-green-600 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-60"
      >
        {isSubmitting ? "Verifying..." : "Verify Code"}
      </button>

      <button type="button" onClick={onChangeEmail} className="mx-auto flex items-center gap-2 text-sm text-gray-600 hover:text-green-600">
        <ArrowLeftIcon className="size-4" /> Change email address
      </button>
    </form>
  );
}
