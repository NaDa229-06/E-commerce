import { Suspense } from "react";
import Loading from "@/app/loading";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/app/(pages)/products/_components/ProductCard";
import { BoxIcon, CloseIcon, FilterIcon, FolderIcon } from "@/components/ui/Icons";
import { getBrands } from "@/app/(pages)/brands/_api/getBrands";
import { getCategories } from "@/app/(pages)/categories/_api/getCategories";
import { getSubCategoriesOnCategory } from "@/app/(pages)/categories/_api/getSubCategoriesOnCategory";
import { getProducts } from "@/app/(pages)/products/_api/getProducts";

export const metadata: Metadata = { title: "All Products" };

// This page can show "Not Found" (wrong id in the URL), so we turn off
// Next.js's "instant" check here. Otherwise it shows an "Issue" in development.
export const instant = false;

type Props = {
  searchParams: Promise<{ category?: string; subcategory?: string; brand?: string; q?: string }>;
};

// The page reads the URL (searchParams), so the content loads inside Suspense (spinner first)
export default function ProductsPage({ searchParams }: Props) {
  return (
    <Suspense fallback={<Loading text="Loading products..." />}>
      <ProductsContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ProductsContent({ searchParams }: Props) {
  // Read the filters from the URL (q = the word from the Navbar search)
  const { category: categoryId, subcategory: subcategoryId, brand: brandId, q } = await searchParams;
  const search = q?.trim() ?? "";

  // Find the names and images of the selected filters
  const category = categoryId ? (await getCategories()).find((item) => item._id === categoryId) : undefined;
  const subcategory =
    category && subcategoryId
      ? (await getSubCategoriesOnCategory(category._id)).find((item) => item._id === subcategoryId)
      : undefined;
  const brand = brandId ? (await getBrands()).find((item) => item._id === brandId) : undefined;

  // If an id in the URL is wrong, show the "Not Found" page
  if (categoryId && !category) notFound();
  if (subcategoryId && !subcategory) notFound();
  if (brandId && !brand) notFound();

  const allProducts = await getProducts({ category: categoryId, subcategory: subcategoryId, brand: brandId });

  // Search: keep the products whose name, category or brand has the searched word
  const word = search.toLowerCase();
  const products = word
    ? allProducts.filter(
        (product) =>
          product.title.toLowerCase().includes(word) ||
          product.category?.name.toLowerCase().includes(word) ||
          product.brand?.name.toLowerCase().includes(word),
      )
    : allProducts;

  // Header text: changes depending on the filter
  let title = "All Products";
  let subtitle = "Explore our complete product collection";
  let parent = null; // the middle link in the breadcrumb (Categories / Brands)

  if (category) {
    title = category.name;
    subtitle = `Browse products in ${category.name}`;
    parent = { name: "Categories", href: "/categories" };
  }
  if (subcategory) {
    title = subcategory.name;
    subtitle = `Browse ${subcategory.name} products`;
  }
  if (brand) {
    title = brand.name;
    subtitle = `Shop ${brand.name} products`;
    parent = { name: "Brands", href: "/brands" };
  }
  if (search) {
    title = `Search results for "${search}"`;
    subtitle = `${products.length} products found`;
  }

  // The chips under "Active Filters". "removeHref" is where the × button goes.
  const activeFilters = [];
  if (category) activeFilters.push({ name: category.name, removeHref: "/products" });
  if (subcategory) activeFilters.push({ name: subcategory.name, removeHref: `/products?category=${categoryId}` });
  if (brand) activeFilters.push({ name: brand.name, removeHref: "/products" });
  if (search) activeFilters.push({ name: `"${search}"`, removeHref: "/products" });

  return (
    <>
      {/* Green page header */}
      <section className="bg-linear-to-r from-green-600 to-green-400 py-10 text-white">
        <div className="container">
          <p className="text-sm">
            <Link href="/" className="hover:underline">Home</Link>
            {parent && (
              <>
                {" / "}
                <Link href={parent.href} className="hover:underline">{parent.name}</Link>
              </>
            )}
            {" / "}
            <b>{title}</b>
          </p>
          <div className="mt-5 flex items-center gap-4">
            <span className="grid size-14 place-items-center overflow-hidden rounded-xl bg-white/20">
              {subcategory ? (
                <FolderIcon className="size-7" />
              ) : brand ? (
                <Image src={brand.image} alt={brand.name} width={56} height={56} className="size-full bg-white object-contain" />
              ) : category ? (
                <Image src={category.image} alt={category.name} width={56} height={56} className="size-full object-cover" />
              ) : (
                <BoxIcon className="size-7" />
              )}
            </span>
            <div>
              <h1 className="text-3xl font-bold">{title}</h1>
              <p className="text-white/90">{subtitle}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-8">
        {/* Active filters */}
        {activeFilters.length > 0 && (
          <div className="mb-4 flex flex-wrap items-center gap-3 text-sm text-gray-600">
            <FilterIcon className="size-4" /> Active Filters:
            {activeFilters.map((filter) => (
              <span key={filter.name} className="flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-green-700">
                {filter.name}
                <Link href={filter.removeHref} aria-label={`Remove ${filter.name}`}>
                  <CloseIcon className="size-3.5" />
                </Link>
              </span>
            ))}
            <Link href="/products" className="underline hover:text-green-600">Clear all</Link>
          </div>
        )}

        <p className="mb-4 text-sm text-gray-500">Showing {products.length} products</p>

        {products.length === 0 ? (
          <div className="py-16 text-center">
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-gray-100 text-gray-400">
              <BoxIcon className="size-8" />
            </span>
            <h2 className="mt-4 font-semibold text-gray-800">No Products Found</h2>
            <p className="mt-1 text-sm text-gray-500">No products match your current filters.</p>
            <Link href="/products" className="mt-5 inline-block rounded-lg bg-green-600 px-6 py-2.5 font-semibold text-white hover:bg-green-700">
              View All Products
            </Link>
          </div>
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
