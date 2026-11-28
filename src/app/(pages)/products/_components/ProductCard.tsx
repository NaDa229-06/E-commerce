import Image from "next/image";
import Link from "next/link";
import { CompareIcon, EyeIcon, HeartIcon, PlusIcon } from "@/components/ui/Icons";
import type { Product } from "@/app/(pages)/products/types";

export default function ProductCard({ product }: { product: Product }) {
  // Some products have priceAfterDiscount = 0, which means "no discount"
  const hasDiscount = !!product.priceAfterDiscount && product.priceAfterDiscount < product.price;
  const finalPrice = hasDiscount ? product.priceAfterDiscount : product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.priceAfterDiscount!) / product.price) * 100)
    : 0;
  const fullStars = Math.round(product.ratingsAverage);

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition hover:shadow-lg">
      {/* Image + small buttons */}
      <div className="relative">
        <Link href={`/products/${product._id}`}>
          <Image
            src={product.imageCover}
            alt={product.title}
            width={300}
            height={300}
            className="aspect-square w-full object-contain p-4"
          />
        </Link>

        {hasDiscount && (
          <span className="absolute inset-s-3 top-3 rounded-md bg-red-500 px-2 py-1 text-xs font-semibold text-white">
            -{discountPercent}%
          </span>
        )}

        <div className="absolute inset-e-3 top-3 flex flex-col gap-2">
          <button type="button" aria-label="Add to wishlist" className="grid size-8 place-items-center rounded-full bg-white text-gray-600 shadow hover:text-green-600">
            <HeartIcon className="size-4" />
          </button>
          <button type="button" aria-label="Compare" className="grid size-8 place-items-center rounded-full bg-white text-gray-600 shadow hover:text-green-600">
            <CompareIcon className="size-4" />
          </button>
          <Link href={`/products/${product._id}`} aria-label="View product" className="grid size-8 place-items-center rounded-full bg-white text-gray-600 shadow hover:text-green-600">
            <EyeIcon className="size-4" />
          </Link>
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-4">
        <p className="text-xs text-gray-500">{product.category.name}</p>
        <Link href={`/products/${product._id}`}>
          <h3 className="mt-1 line-clamp-1 font-medium text-gray-800 hover:text-green-600">{product.title}</h3>
        </Link>

        <div className="mt-2 flex items-center gap-1 text-sm">
          <span className="text-amber-400">
            {"★".repeat(fullStars)}
            <span className="text-gray-300">{"★".repeat(5 - fullStars)}</span>
          </span>
          <span className="text-xs text-gray-500">
            {product.ratingsAverage} ({product.ratingsQuantity})
          </span>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4">
          <div>
            <p className={`font-bold ${hasDiscount ? "text-green-600" : "text-gray-800"}`}>{finalPrice} EGP</p>
            {hasDiscount && <p className="text-xs text-gray-400 line-through">{product.price} EGP</p>}
          </div>
          <button type="button" aria-label="Add to cart" className="grid size-10 place-items-center rounded-full bg-green-600 text-white hover:bg-green-700">
            <PlusIcon />
          </button>
        </div>
      </div>
    </div>
  );
}
