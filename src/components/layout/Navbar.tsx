"use client";

import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";
import UserMenu from "./UserMenu";
import { useWishlist } from "@/app/(pages)/wishlist/_hooks/useWishlist";
import { useCart } from "@/app/(pages)/cart/_hooks/useCart";
import type { Category } from "@/app/(pages)/categories/types";
import {
  CartIcon,
  ChevronDownIcon,
  CloseIcon,
  GiftIcon,
  HeadsetIcon,
  HeartIcon,
  MailIcon,
  MenuIcon,
  PhoneIcon,
  SearchIcon,
  SignOutIcon,
  TruckIcon,
  UserIcon,
} from "@/components/ui/Icons";

const links = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/products" },
  { name: "Categories", href: "/categories" },
  { name: "Brands", href: "/brands" },
];

function SearchBar() {
  return (
    <form action="/products" className="relative w-full">
      <input
        name="q"
        type="search"
        placeholder="Search for products, brands and more..."
        className="h-11 w-full rounded-full border border-gray-200 bg-gray-50 ps-5 pe-12 text-sm outline-none focus:border-green-600"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute end-1 top-1 grid size-9 place-items-center rounded-full bg-green-600 text-white"
      >
        <SearchIcon className="size-4" />
      </button>
    </form>
  );
}

export default function Navbar({ categories }: { categories: Category[] }) {
  const [isOpen, setIsOpen] = useState(false);
  // status: "loading" (still checking) | "authenticated" (logged in) | "unauthenticated"
  const { data: session, status } = useSession();
  const isLoggedIn = status === "authenticated";
  const isGuest = status === "unauthenticated";
  // Same wishlist data as the hearts and the Wishlist page (TanStack Query shares it)
  const { data: wishlist } = useWishlist();
  const wishlistCount = isLoggedIn ? (wishlist?.length ?? 0) : 0;
  const { data: cart } = useCart();
  const cartCount = isLoggedIn ? (cart?.numOfCartItems ?? 0) : 0;

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top bar (only on large screens) */}
      <div className="hidden border-b border-gray-100 text-xs text-gray-500 lg:block">
        <div className="container flex h-9 items-center justify-between">
          <div className="flex gap-6">
            <span className="flex items-center gap-1">
              <TruckIcon className="size-4 text-green-600" /> Free Shipping on Orders 500 EGP
            </span>
            <span className="flex items-center gap-1">
              <GiftIcon className="size-4 text-green-600" /> New Arrivals Daily
            </span>
          </div>
          <div className="flex gap-6">
            <span className="flex items-center gap-1">
              <PhoneIcon className="size-3.5" /> +1 (800) 123-4567
            </span>
            <span className="flex items-center gap-1">
              <MailIcon className="size-3.5" /> support@freshcart.com
            </span>
            {isLoggedIn && (
              <>
                <Link href="/profile" className="flex items-center gap-1 hover:text-green-600">
                  <UserIcon className="size-3.5" /> {session.user.name}
                </Link>
                <button type="button" onClick={() => signOut({ callbackUrl: "/" })} className="flex items-center gap-1 hover:text-green-600">
                  <SignOutIcon className="size-3.5" /> Sign Out
                </button>
              </>
            )}
            {isGuest && (
              <>
                <Link href="/auth/login" className="hover:text-green-600">Sign In</Link>
                <Link href="/auth/register" className="hover:text-green-600">Sign Up</Link>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="container flex h-18 items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-gray-800">
          <CartIcon className="size-7 text-green-600" /> FreshCart
        </Link>

        <div className="hidden max-w-md flex-1 md:block">
          <SearchBar />
        </div>

        <nav className="hidden items-center gap-6 text-sm font-medium text-gray-700 xl:flex">
          <Link href="/" className="hover:text-green-600">Home</Link>
          <Link href="/products" className="hover:text-green-600">Shop</Link>

          {/* Categories dropdown: shows when the mouse is over it (group-hover) */}
          <div className="group relative py-4">
            <Link href="/categories" className="flex items-center gap-1 group-hover:text-green-600">
              Categories <ChevronDownIcon className="size-4" />
            </Link>
            <div className="absolute start-0 top-full hidden w-52 rounded-xl border border-gray-100 bg-white py-2 shadow-lg group-hover:block">
              <Link href="/categories" className="block px-4 py-2 hover:bg-green-50 hover:text-green-600">
                All Categories
              </Link>
              {categories.map((category) => (
                <Link
                  key={category._id}
                  href={`/products?category=${category._id}`}
                  className="block px-4 py-2 hover:bg-green-50 hover:text-green-600"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <Link href="/brands" className="hover:text-green-600">Brands</Link>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 lg:flex">
            <span className="grid size-9 place-items-center rounded-full bg-green-50 text-green-600">
              <HeadsetIcon className="size-4" />
            </span>
            <span className="text-xs leading-tight text-gray-500">
              Support <br /> <b className="text-gray-800">24/7 Help</b>
            </span>
          </div>
          <Link href="/wishlist" aria-label="Wishlist" className="relative text-gray-600 hover:text-green-600">
            <HeartIcon />
            {/* Red badge with the number of products in the wishlist */}
            {wishlistCount > 0 && (
              <span className="absolute -end-2 -top-2 grid size-4.5 place-items-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white">
                {wishlistCount}
              </span>
            )}
          </Link>
          <Link href="/cart" aria-label="Cart" className="relative text-gray-600 hover:text-green-600">
            <CartIcon />
            {/* Green badge with the number of products in the cart */}
            {cartCount > 0 && (
              <span className="absolute -end-2 -top-2 grid size-4.5 place-items-center rounded-full bg-green-600 text-[10px] font-bold text-white ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </Link>
          {isLoggedIn && <UserMenu />}
          {isGuest && (
            <Link
              href="/auth/login"
              className="hidden items-center gap-2 rounded-full bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 sm:flex"
            >
              <UserIcon className="size-4" /> Sign In
            </Link>
          )}
          <button
            type="button"
            aria-label="Menu"
            onClick={() => setIsOpen(!isOpen)}
            className="grid size-10 place-items-center rounded-full bg-green-600 text-white xl:hidden"
          >
            {isOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="container space-y-2 border-t border-gray-100 pb-4 pt-3 xl:hidden">
          <div className="md:hidden">
            <SearchBar />
          </div>
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="block rounded-lg px-3 py-2 text-gray-700 hover:bg-green-50 hover:text-green-600"
            >
              {link.name}
            </Link>
          ))}
          {isLoggedIn && (
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/" })}
              className="block w-full rounded-lg border border-red-200 px-3 py-2 text-center font-semibold text-red-600"
            >
              Sign Out
            </button>
          )}
          {isGuest && (
            <Link
              href="/auth/login"
              onClick={() => setIsOpen(false)}
              className="block rounded-lg bg-green-600 px-3 py-2 text-center font-semibold text-white"
            >
              Sign In
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
