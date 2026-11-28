import Link from "next/link";
import BackButton from "@/components/ui/BackButton";
import { CartIcon, HomeIcon } from "@/components/ui/Icons";

const destinations = [
  { name: "All Products", href: "/products" },
  { name: "Categories", href: "/categories" },
  { name: "Today's Deals", href: "/products" },
  { name: "Contact Us", href: "#" },
];

// Small faded icons in the background (only for decoration)
const decorations = [
  { icon: "🍎", position: "left-[6%] top-[10%]" },
  { icon: "🥕", position: "right-[10%] top-[20%]" },
  { icon: "🍋", position: "left-[15%] top-[55%]" },
  { icon: "🥬", position: "right-[7%] top-[45%]" },
  { icon: "🍃", position: "left-[9%] bottom-[15%]" },
  { icon: "🌱", position: "right-[16%] bottom-[8%]" },
];

// Next.js shows this page automatically when a URL does not exist,
// or when a page calls notFound()
export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-linear-to-b from-gray-50 to-white py-16">
      {decorations.map((item) => (
        <span key={item.icon} aria-hidden="true" className={`absolute text-2xl opacity-30 ${item.position}`}>
          {item.icon}
        </span>
      ))}

      <div className="container relative text-center">
        {/* Cart card with the 404 badge */}
        <div className="relative mx-auto grid h-36 w-48 place-items-center rounded-2xl bg-white shadow-lg">
          <CartIcon className="size-16 text-green-400" />
          <span className="absolute -right-8 -top-6 grid size-16 place-items-center rounded-full bg-green-600 font-bold text-white shadow-lg ring-4 ring-white">
            404
          </span>
        </div>
        <p className="mt-6 text-green-500">• ‿ •</p>

        <h1 className="mt-4 text-4xl font-bold text-gray-900">Oops! Nothing Here</h1>
        <p className="mx-auto mt-3 max-w-md text-gray-500">
          Looks like this page went out of stock! Don&apos;t worry, there&apos;s plenty more fresh content to explore.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white shadow-md hover:bg-green-700"
          >
            <HomeIcon className="size-5" /> Go to Homepage
          </Link>
          <BackButton />
        </div>

        <div className="mx-auto mt-10 max-w-lg rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <p className="text-xs font-medium uppercase tracking-wider text-gray-400">Popular Destinations</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            {destinations.map((item, index) => (
              <Link
                key={item.name}
                href={item.href}
                className={`rounded-lg px-4 py-2 text-sm ${
                  index === 0 ? "bg-green-50 text-green-700" : "bg-gray-100 text-gray-700"
                } hover:bg-green-50 hover:text-green-700`}
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
