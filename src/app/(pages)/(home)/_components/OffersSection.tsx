import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/Icons";

const offers = [
  {
    label: "🔥 Deal of the Day",
    title: "Fresh Organic Fruits",
    text: "Get up to 40% off on selected organic fruits",
    discount: "40% OFF",
    code: "ORGANIC40",
    button: "Shop Now",
    style: "from-green-600 to-green-400",
  },
  {
    label: "✨ New Arrivals",
    title: "Exotic Vegetables",
    text: "Discover our latest collection of premium vegetables",
    discount: "25% OFF",
    code: "FRESH25",
    button: "Explore Now",
    style: "from-orange-500 to-amber-400",
  },
];

export default function OffersSection() {
  return (
    <section className="container grid gap-4 py-4 md:grid-cols-2">
      {offers.map((offer) => (
        <div key={offer.code} className={`rounded-2xl bg-linear-to-br p-8 text-white ${offer.style}`}>
          <p className="text-sm font-semibold">{offer.label}</p>
          <h3 className="mt-2 text-2xl font-bold sm:text-3xl">{offer.title}</h3>
          <p className="mt-2 text-sm text-white/90">{offer.text}</p>
          <p className="mt-4 text-2xl font-bold">{offer.discount}</p>
          <p className="mt-1 text-sm">
            Use code: <b className="rounded border border-dashed border-white px-2">{offer.code}</b>
          </p>
          <Link
            href="/products"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2 text-sm font-semibold text-gray-800"
          >
            {offer.button} <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      ))}
    </section>
  );
}
