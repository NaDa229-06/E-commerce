"use client";

import { useRef } from "react";
import ProductCard from "@/app/(pages)/products/_components/ProductCard";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";
import type { Product } from "@/app/(pages)/products/types";

export default function RelatedProducts({ products }: { products: Product[] }) {
  // A reference to the row of cards, so the arrows can scroll it
  const sliderRef = useRef<HTMLDivElement>(null);

  function scroll(direction: number) {
    sliderRef.current?.scrollBy({ left: direction * 300, behavior: "smooth" });
  }

  if (products.length === 0) return null;

  return (
    <section className="py-10">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="border-s-4 border-green-600 ps-3 text-2xl font-bold text-gray-800">
          You May Also <span className="text-green-600">Like</span>
        </h2>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous" onClick={() => scroll(-1)} className="grid size-9 place-items-center rounded-full bg-gray-100 hover:bg-green-600 hover:text-white">
            <ChevronLeftIcon className="size-4" />
          </button>
          <button type="button" aria-label="Next" onClick={() => scroll(1)} className="grid size-9 place-items-center rounded-full bg-gray-100 hover:bg-green-600 hover:text-white">
            <ChevronRightIcon className="size-4" />
          </button>
        </div>
      </div>

      <div ref={sliderRef} className="flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none]">
        {products.map((product) => (
          <div key={product._id} className="w-56 shrink-0">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
