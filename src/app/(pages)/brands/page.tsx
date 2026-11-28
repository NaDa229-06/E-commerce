import type { Metadata } from "next";
import Link from "next/link";
import BrandCard from "@/app/(pages)/brands/_components/BrandCard";
import { TagIcon } from "@/components/ui/Icons";
import { getBrands } from "@/app/(pages)/brands/_api/getBrands";

export const metadata: Metadata = { title: "Brands" };

export default async function BrandsPage() {
  const brands = await getBrands();

  return (
    <>
      {/* Purple page header */}
      <section className="bg-linear-to-r from-purple-600 to-purple-400 py-10 text-white">
        <div className="container">
          <p className="text-sm">
            <Link href="/" className="hover:underline">Home</Link> / <b>Brands</b>
          </p>
          <div className="mt-5 flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-xl bg-white/20">
              <TagIcon className="size-7" />
            </span>
            <div>
              <h1 className="text-3xl font-bold">Top Brands</h1>
              <p className="text-white/90">Shop from your favorite brands</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brands grid */}
      <section className="container py-10">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {brands.map((brand) => (
            <BrandCard key={brand._id} brand={brand} />
          ))}
        </div>
      </section>
    </>
  );
}
