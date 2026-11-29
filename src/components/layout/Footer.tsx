import Link from "next/link";
import { CartIcon } from "@/components/ui/Icons";

const promises = [
  { title: "Free Shipping", text: "On orders over 500 EGP" },
  { title: "Easy Returns", text: "14-day return policy" },
  { title: "Secure Payment", text: "100% secure checkout" },
  { title: "24/7 Support", text: "Contact us anytime" },
];

const columns = [
  {
    title: "Shop",
    links: [
      { name: "All Products", href: "/products" },
      { name: "Categories", href: "/categories" },
      { name: "Brands", href: "/brands" },
    ],
  },
  {
    title: "Account",
    links: [
      { name: "Wishlist", href: "/wishlist" },
      { name: "Shopping Cart", href: "/cart" },
      { name: "Sign In", href: "/auth/login" },
      { name: "Create Account", href: "/auth/register" },
    ],
  },
  {
    title: "Support",
    links: [
      { name: "Contact Us", href: "/contact" },
      { name: "Help Center", href: "#" },
      { name: "Shipping Info", href: "#" },
      { name: "Returns & Refunds", href: "#" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/terms" },
      { name: "Cookie Policy", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer>
      <div className="border-y border-green-100 bg-green-50">
        <div className="container grid grid-cols-2 gap-4 py-6 md:grid-cols-4">
          {promises.map((item) => (
            <div key={item.title}>
              <p className="text-sm font-semibold text-gray-800">{item.title}</p>
              <p className="text-xs text-gray-500">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-gray-900 text-gray-400">
        <div className="container grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-6">
          <div className="space-y-3 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-white">
              <CartIcon className="size-7 text-green-500" /> FreshCart
            </Link>
            <p className="text-sm leading-6">
              FreshCart is your one-stop destination for quality products. From fashion to
              electronics, we bring you the best brands at competitive prices.
            </p>
            <p className="text-sm">+1 (800) 123-4567</p>
            <p className="text-sm">support@freshcart.com</p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-4 font-semibold text-white">{column.title}</h3>
              <ul className="space-y-2 text-sm">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="hover:text-white">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="container flex flex-col justify-between gap-2 border-t border-gray-800 py-5 text-xs sm:flex-row">
          <p>© 2026 FreshCart. All rights reserved.</p>
          <p>Visa · Mastercard · PayPal</p>
        </div>
      </div>
    </footer>
  );
}
