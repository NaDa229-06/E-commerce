import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProductCard from "@/components/products/ProductCard";
import { BoxIcon, CloseIcon, FilterIcon } from "@/components/ui/Icons";
import { getCategories } from "@/services/categories";
import { getProducts } from "@/services/products";

export const metadata: Metadata = { title: "All Products" };

type Props = {
  searchParams: Promise<{ category?: string }>;
};

export default async function ProductsPage({ searchParams }: Props) {
  // Read ?category=... from the URL (example: /products?category=123)
  const { category: categoryId } = await searchParams;

  const products = await getProducts(categoryId);
  const categories = await getCategories();
  const category = categories.find((item) => item._id === categoryId);

  return (
    <>
      {/* Green page header */}
      <section className="bg-linear-to-r from-green-600 to-green-400 py-10 text-white">
        <div className="container">
          <p className="text-sm">
            <Link href="/" className="hover:underline">Home</Link>
            {category && (
              <>
                {" / "}
                <Link href="/categories" className="hover:underline">Categories</Link>
              </>
            )}
            {" / "}
            <b>{category ? category.name : "All Products"}</b>
          </p>
          <div className="mt-5 flex items-center gap-4">
            <span className="grid size-14 place-items-center overflow-hidden rounded-xl bg-white/20">
              {category ? (
                <Image src={category.image} alt={category.name} width={56} height={56} className="size-full object-cover" />
              ) : (
                <BoxIcon className="size-7" />
              )}
            </span>
            <div>
              <h1 className="text-3xl font-bold">{category ? category.name : "All Products"}</h1>
              <p className="text-white/90">
                {category ? `Browse products in ${category.name}` : "Explore our complete product collection"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-8">
        {/* Active filter */}
        {category && (
          <div className="mb-4 flex items-center gap-3 text-sm text-gray-600">
            <FilterIcon className="size-4" /> Active Filters:
            <span className="flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-green-700">
              {category.name}
              <Link href="/products" aria-label="Remove filter">
                <CloseIcon className="size-3.5" />
              </Link>
            </span>
            <Link href="/products" className="underline hover:text-green-600">Clear all</Link>
          </div>
        )}

        <p className="mb-4 text-sm text-gray-500">Showing {products.length} products</p>

        {products.length === 0 ? (
          <p className="py-20 text-center text-gray-500">No products found in this category.</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
