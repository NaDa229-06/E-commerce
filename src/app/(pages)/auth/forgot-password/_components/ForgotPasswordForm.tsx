"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckIcon, KeyIcon, LockIcon, MailIcon } from "@/components/ui/Icons";
import CodeStep from "./CodeStep";
import EmailStep from "./EmailStep";
import NewPasswordStep from "./NewPasswordStep";

// 1 = email, 2 = code, 3 = new password, 4 = done
type Step = 1 | 2 | 3 | 4;

const stepIcons = [MailIcon, KeyIcon, LockIcon];

export default function ForgotPasswordForm() {
  const [step, setStep] = useState<Step>(1);
  const [email, setEmail] = useState(""); // we need it in step 2 (text) and step 3 (API)

  const titles = {
    1: { title: "Forgot Password?", text: "No worries, we'll send you a reset code" },
    2: { title: "Check Your Email", text: `Enter the 6-digit code sent to ${email}` },
    3: { title: "Create New Password", text: "Your new password must be at least 8 characters" },
    4: { title: "Password Reset!", text: "Your password has been successfully reset. You can now sign in with your new password." },
  };

  return (
    <div className="rounded-2xl bg-white p-8 shadow-lg">
      <p className="text-center text-3xl font-bold">
        <span className="text-green-600">Fresh</span>
        <span className="text-gray-800">Cart</span>
      </p>

      {/* Big check circle on the last step */}
      {step === 4 && (
        <span className="mx-auto mt-8 grid size-24 place-items-center rounded-full bg-green-50 text-green-600">
          <CheckIcon className="size-10" />
        </span>
      )}

      <h1 className="mt-4 text-center text-2xl font-bold text-gray-800">{titles[step].title}</h1>
      <p className="mt-1 text-center text-gray-600">{titles[step].text}</p>

      {/* Steps bar: done = green check, current = green with ring, next = gray */}
      {step !== 4 && (
        <div className="my-8 flex items-center justify-center">
          {stepIcons.map((StepIcon, index) => {
            const number = index + 1;
            const isDone = number < step;
            const isCurrent = number === step;
            return (
              <div key={number} className="flex items-center">
                {index > 0 && <span className={`h-0.5 w-20 ${number <= step ? "bg-green-600" : "bg-gray-200"}`} />}
                <span
                  className={`grid size-12 place-items-center rounded-full ${
                    isDone || isCurrent ? "bg-green-600 text-white" : "bg-gray-100 text-gray-400"
                  } ${isCurrent ? "ring-4 ring-green-100" : ""}`}
                >
                  {isDone ? <CheckIcon className="size-5" /> : <StepIcon className="size-5" />}
                </span>
              </div>
            );
          })}
        </div>
      )}

      {step === 1 && (
        <EmailStep
          onSuccess={(sentEmail) => {
            setEmail(sentEmail);
            setStep(2);
          }}
        />
      )}
      {step === 2 && <CodeStep email={email} onSuccess={() => setStep(3)} onChangeEmail={() => setStep(1)} />}
      {step === 3 && <NewPasswordStep email={email} onSuccess={() => setStep(4)} />}
      {step === 4 && (
        <Link
          href="/auth/login"
          className="mt-8 block w-full rounded-xl bg-green-600 py-3 text-center font-semibold text-white hover:bg-green-700"
        >
          Back to Sign In
        </Link>
      )}
    </div>
  );
}
