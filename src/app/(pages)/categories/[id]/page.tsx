import { Suspense } from "react";
import Loading from "@/app/loading";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeftIcon, ArrowRightIcon, FolderIcon } from "@/components/ui/Icons";
import { getCategories } from "@/app/(pages)/categories/_api/getCategories";
import { getSubCategoriesOnCategory } from "@/app/(pages)/categories/_api/getSubCategoriesOnCategory";

// This page can show "Not Found" (wrong id in the URL), so we turn off
// Next.js's "instant" check here. Otherwise it shows an "Issue" in development.
export const instant = false;

type Props = {
  params: Promise<{ id: string }>;
};

// The page reads the URL (params), so the content loads inside Suspense (spinner first)
export default function CategoryDetailsPage({ params }: Props) {
  return (
    <Suspense fallback={<Loading text="Loading category..." />}>
      <CategoryDetailsContent params={params} />
    </Suspense>
  );
}

async function CategoryDetailsContent({ params }: Props) {
  // Read the category id from the URL (example: /categories/123)
  const { id } = await params;

  const categories = await getCategories();
  const category = categories.find((item) => item._id === id);
  if (!category) notFound(); // shows the 404 page if the id is wrong

  const subcategories = await getSubCategoriesOnCategory(id);

  return (
    <>
      {/* Green page header */}
      <section className="bg-linear-to-r from-green-600 to-green-400 py-10 text-white">
        <div className="container">
          <p className="text-sm">
            <Link href="/" className="hover:underline">Home</Link>
            {" / "}
            <Link href="/categories" className="hover:underline">Categories</Link>
            {" / "}
            <b>{category.name}</b>
          </p>
          <div className="mt-5 flex items-center gap-4">
            <span className="grid size-14 place-items-center overflow-hidden rounded-xl bg-white/20">
              <Image src={category.image} alt={category.name} width={56} height={56} className="size-full object-cover" />
            </span>
            <div>
              <h1 className="text-3xl font-bold">{category.name}</h1>
              <p className="text-white/90">Choose a subcategory to browse products</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-8">
        <Link href="/categories" className="flex w-fit items-center gap-2 text-sm text-gray-600 hover:text-green-600">
          <ArrowLeftIcon className="size-4" /> Back to Categories
        </Link>

        <h2 className="mb-5 mt-6 font-semibold text-gray-800">
          {subcategories.length} Subcategories in {category.name}
        </h2>

        {subcategories.length === 0 ? (
          <p className="py-16 text-center text-gray-500">This category has no subcategories yet.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {subcategories.map((subcategory) => (
              <Link
                key={subcategory._id}
                href={`/products?category=${category._id}&subcategory=${subcategory._id}`}
                className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="grid size-11 place-items-center rounded-xl bg-green-50 text-green-600">
                  <FolderIcon />
                </span>
                <h3 className="mt-4 font-semibold text-gray-800 group-hover:text-green-600">{subcategory.name}</h3>

                {/* Only visible when the mouse is over the card */}
                <p className="mt-1 flex items-center gap-1 text-xs text-green-600 opacity-0 transition group-hover:opacity-100">
                  Browse Products <ArrowRightIcon className="size-3" />
                </p>
              </Link>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
