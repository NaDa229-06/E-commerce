import type { Metadata } from "next";
import { LockIcon, MailIcon, ShieldIcon } from "@/components/ui/Icons";
import ForgotPasswordForm from "./_components/ForgotPasswordForm";

export const metadata: Metadata = { title: "Forgot Password" };

const features = [
  { name: "Email Verification", icon: MailIcon },
  { name: "Secure Reset", icon: ShieldIcon },
  { name: "Encrypted", icon: LockIcon },
];

export default function ForgotPasswordPage() {
  return (
    <section className="container grid items-center gap-12 py-16 lg:grid-cols-2">
      {/* Left: drawing and text (hidden on small screens) */}
      <div className="hidden text-center lg:block">
        <div className="relative grid h-96 place-items-center overflow-hidden rounded-2xl bg-linear-to-br from-green-50 to-green-100/60 shadow-lg">
          {/* Background circles */}
          <span className="absolute left-10 top-10 size-28 rounded-full bg-green-100/70" />
          <span className="absolute right-24 top-24 size-20 rounded-full bg-green-100/70" />
          <span className="absolute -bottom-6 right-12 size-40 rounded-full bg-green-100/70" />

          <div className="relative flex flex-col items-center">
            <div className="flex items-center gap-4">
              <span className="grid size-16 -rotate-12 place-items-center rounded-2xl bg-white text-green-600 shadow-md">
                <MailIcon className="size-6" />
              </span>
              <span className="grid size-36 place-items-center rounded-3xl bg-white shadow-lg">
                <span className="grid size-24 place-items-center rounded-2xl bg-green-100 text-green-600">
                  <LockIcon className="size-10" />
                </span>
              </span>
              <span className="grid size-16 rotate-12 place-items-center rounded-2xl bg-white text-green-600 shadow-md">
                <ShieldIcon className="size-6" />
              </span>
            </div>
            <div className="mt-8 flex gap-3">
              <span className="size-3 animate-pulse rounded-full bg-green-400" />
              <span className="size-3 animate-pulse rounded-full bg-green-500 [animation-delay:200ms]" />
              <span className="size-3 animate-pulse rounded-full bg-green-600 [animation-delay:400ms]" />
            </div>
          </div>
        </div>

        <h2 className="mt-8 text-3xl font-bold text-gray-800">Reset Your Password</h2>
        <p className="mt-4 text-lg text-gray-600">
          Don&apos;t worry, it happens to the best of us. We&apos;ll help you get back into your account in no time.
        </p>
        <div className="mt-6 flex justify-center gap-8 text-sm text-gray-500">
          {features.map((feature) => (
            <span key={feature.name} className="flex items-center gap-2">
              <feature.icon className="size-4 text-green-600" /> {feature.name}
            </span>
          ))}
        </div>
      </div>

      {/* Right: the steps */}
      <ForgotPasswordForm />
    </section>
  );
}
