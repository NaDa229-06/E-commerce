"use client";

import { useRouter } from "next/navigation";
import { ArrowLeftIcon } from "./Icons";

// Goes back to the previous page (like the browser's back button)
export default function BackButton() {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.back()}
      className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-6 py-3 font-semibold text-gray-800 shadow-sm hover:shadow-md"
    >
      <ArrowLeftIcon className="size-5" /> Go Back
    </button>
  );
}
