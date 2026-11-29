"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { HeadsetIcon, SendIcon } from "@/components/ui/Icons";
import { contactScheme, contactSchemeType } from "../scheme/contact.scheme";

const subjects = [
  "General Inquiry",
  "Order Support",
  "Shipping Question",
  "Returns & Refunds",
  "Product Information",
  "Feedback & Suggestions",
  "Other",
];

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<contactSchemeType>({
    resolver: zodResolver(contactScheme),
    mode: "onTouched",
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  // There is no "contact" API in Route, so we only show a message and clear the form
  function onSubmit() {
    toast.success("Message sent! We'll get back to you soon.");
    reset();
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border px-4 py-3 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 ${
      hasError ? "border-red-400" : "border-gray-200"
    }`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
      <div className="mb-8 flex items-center gap-4">
        <span className="grid size-12 place-items-center rounded-xl bg-green-50 text-green-600">
          <HeadsetIcon className="size-5" />
        </span>
        <div>
          <h2 className="text-xl font-bold text-gray-800">Send us a Message</h2>
          <p className="text-sm text-gray-500">Fill out the form and we&apos;ll get back to you</p>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-2 block text-sm text-gray-700">Full Name</label>
          <input id="name" placeholder="John Doe" {...register("name")} className={inputClass(!!errors.name)} />
          {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className="mb-2 block text-sm text-gray-700">Email Address</label>
          <input id="email" type="email" placeholder="john@example.com" {...register("email")} className={inputClass(!!errors.email)} />
          {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>}
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="subject" className="mb-2 block text-sm text-gray-700">Subject</label>
        <select id="subject" {...register("subject")} className={`bg-white ${inputClass(!!errors.subject)}`}>
          <option value="">Select a subject</option>
          {subjects.map((subject) => (
            <option key={subject} value={subject}>{subject}</option>
          ))}
        </select>
        {errors.subject && <p className="mt-1 text-sm text-red-500">{errors.subject.message}</p>}
      </div>

      <div className="mt-5">
        <label htmlFor="message" className="mb-2 block text-sm text-gray-700">Message</label>
        <textarea id="message" rows={5} placeholder="How can we help you?" {...register("message")} className={`resize-none ${inputClass(!!errors.message)}`} />
        {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 flex items-center gap-2 rounded-xl bg-green-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-green-600/20 hover:bg-green-700 disabled:opacity-60"
      >
        <SendIcon className="size-4" /> Send Message
      </button>
    </form>
  );
}
