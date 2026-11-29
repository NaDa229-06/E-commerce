"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { ArrowRightIcon, CheckIcon, MailIcon, StarIcon, TagIcon, TruckIcon } from "@/components/ui/Icons";
import AppPromo from "./AppPromo";

const perks = [
  { name: "Fresh Picks Weekly", icon: StarIcon },
  { name: "Free Delivery Codes", icon: TruckIcon },
  { name: "Members-Only Deals", icon: TagIcon },
];

export default function Newsletter() {
  const [email, setEmail] = useState("");

  // There is no newsletter API, so we only show a message
  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) return toast.error("Please enter a valid email");
    toast.success("Thanks for subscribing!");
    setEmail("");
  }

  return (
    <section className="container py-14">
      <div className="grid items-center gap-10 rounded-3xl border border-green-100 bg-linear-to-br from-green-50 via-white to-rose-50/40 p-6 sm:p-10 lg:grid-cols-[1fr_340px]">
        {/* Left: newsletter */}
        <div>
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-xl bg-green-600 text-white shadow-lg shadow-green-600/20">
              <MailIcon className="size-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-green-600">Newsletter</p>
              <p className="text-xs text-gray-500">50,000+ subscribers</p>
            </div>
          </div>

          <h2 className="mt-5 text-3xl font-bold text-gray-800">
            Get the Freshest Updates <span className="text-green-600">Delivered Free</span>
          </h2>
          <p className="mt-2 text-gray-500">Weekly recipes, seasonal offers &amp; exclusive member perks.</p>

          <div className="mt-5 flex flex-wrap gap-3">
            {perks.map((perk) => (
              <span key={perk.name} className="flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700">
                <span className="grid size-5 place-items-center rounded-full bg-green-50 text-green-600">
                  <perk.icon className="size-3" />
                </span>
                {perk.name}
              </span>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              className="flex-1 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-green-600/20 hover:bg-green-700"
            >
              Subscribe <ArrowRightIcon className="size-4" />
            </button>
          </form>
          <p className="mt-3 flex items-center gap-1 text-xs text-gray-400">
            <CheckIcon className="size-3.5 text-green-500" /> Unsubscribe anytime. No spam, ever.
          </p>
        </div>

        {/* Right: mobile app card */}
        <AppPromo />
      </div>
    </section>
  );
}
