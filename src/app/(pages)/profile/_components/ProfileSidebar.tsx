"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRightIcon, MapPinIcon, SettingsIcon } from "@/components/ui/Icons";

const links = [
  { name: "My Addresses", href: "/profile/address", icon: MapPinIcon },
  { name: "Settings", href: "/profile/settings", icon: SettingsIcon },
];


export default function ProfileSidebar() {
  const pathname = usePathname();

  return (
    <aside className="h-fit rounded-2xl border border-gray-100 bg-white shadow-sm">
      <h2 className="border-b border-gray-100 px-5 py-5 text-lg font-bold text-gray-800">My Account</h2>
      <nav className="space-y-1 p-3">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`flex items-center gap-4 rounded-xl px-4 py-3 ${
                isActive ? "bg-green-50 text-green-700" : "text-gray-700 hover:bg-gray-50"
              }`}
            >
              <span
                className={`grid size-11 place-items-center rounded-xl ${
                  isActive ? "bg-green-600 text-white" : "bg-gray-100 text-gray-500"
                }`}
              >
                <link.icon className="size-5" />
              </span>
              <span className="flex-1 text-lg">{link.name}</span>
              <ChevronRightIcon className="size-4" />
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
