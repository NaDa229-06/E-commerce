import type { Metadata } from "next";
import Link from "next/link";
import CategoryCard from "@/app/(pages)/categories/_components/CategoryCard";
import { getCategories } from "@/app/(pages)/categories/_api/getCategories";
import { BoxIcon } from "@/components/ui/Icons";

export const metadata: Metadata = { title: "Categories" };

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <>
      {/* Green page header */}
      <section className="bg-linear-to-r from-green-600 to-green-400 py-10 text-white">
        <div className="container">
          <p className="text-sm">
            <Link href="/" className="hover:underline">Home</Link> / <b>Categories</b>
          </p>
          <div className="mt-5 flex items-center gap-4">
            <span className="grid size-14 place-items-center rounded-xl bg-white/20">
              <BoxIcon className="size-7" />
            </span>
            <div>
              <h1 className="text-3xl font-bold">All Categories</h1>
              <p className="text-white/90">Browse our wide range of product categories</p>
            </div>
          </div>
        </div>
      </section>

    <section className="container py-10">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {categories.map((category) => (
          <CategoryCard key={category._id} category={category} />
        ))}
      </div>
    </section>
    </>
    
  );
}
