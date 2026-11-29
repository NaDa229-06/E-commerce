"use client";

import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";
import {
  AddressIcon,
  BoxIcon,
  HeartIcon,
  SettingsIcon,
  SignOutIcon,
  UserCircleIcon,
  UserIcon,
} from "@/components/ui/Icons";

const menuLinks = [
  { name: "My Profile", href: "/profile", icon: UserIcon },
  { name: "My Orders", href: "/allorders", icon: BoxIcon },
  { name: "My Wishlist", href: "/wishlist", icon: HeartIcon },
  { name: "Addresses", href: "/profile/address", icon: AddressIcon },
  { name: "Settings", href: "/profile/settings", icon: SettingsIcon },
];

// Account icon + dropdown menu (shows only when the user is logged in)
export default function UserMenu() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label="Account"
        onClick={() => setIsOpen(!isOpen)}
        className="grid place-items-center text-gray-600 hover:text-green-600"
      >
        <UserCircleIcon className="size-6" />
      </button>

      {isOpen && (
        <>
          {/* Invisible layer: clicking anywhere outside the menu closes it */}
          <button type="button" aria-label="Close menu" onClick={() => setIsOpen(false)} className="fixed inset-0 cursor-default" />

          <div className="absolute inset-e-0 top-full z-10 mt-3 w-64 rounded-2xl border border-gray-100 bg-white py-2 shadow-xl">
            {/* User name and email */}
            <div className="flex items-center gap-3 border-b border-gray-100 px-4 pb-3 pt-2">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-green-50 text-green-600">
                <UserCircleIcon className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-gray-800">{session?.user.name}</p>
                <p className="truncate text-xs text-gray-500">{session?.user.email}</p>
              </div>
            </div>

            <div className="border-b border-gray-100 py-2">
              {menuLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-green-600"
                >
                  <link.icon className="size-4 text-gray-400" /> {link.name}
                </Link>
              ))}
            </div>

            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="mt-2 flex w-full items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
            >
              <SignOutIcon className="size-4" /> Sign Out
            </button>
          </div>
        </>
      )}
    </div>
  );
}
