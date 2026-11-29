import { Suspense } from "react";
import Loading from "@/app/loading";
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartBox from "@/app/(pages)/products/_components/AddToCartBox";
import ProductImages from "@/app/(pages)/products/_components/ProductImages";
import ProductTabs from "@/app/(pages)/products/_components/ProductTabs";
import RelatedProducts from "@/app/(pages)/products/_components/RelatedProducts";
import { ChevronRightIcon, HomeIcon, ReturnIcon, ShieldIcon, TruckIcon } from "@/components/ui/Icons";
import Stars from "@/components/ui/Stars";
import { getProducts } from "@/app/(pages)/products/_api/getProducts";
import { getSingleProduct } from "@/app/(pages)/products/_api/getSingleProduct";

const features = [
  { title: "Free Delivery", text: "Orders over $50", icon: TruckIcon },
  { title: "30 Days Return", text: "Money back", icon: ReturnIcon },
  { title: "Secure Payment", text: "100% Protected", icon: ShieldIcon },
];

// This page can show "Not Found" (wrong id in the URL), so we turn off
// Next.js's "instant" check here. Otherwise it shows an "Issue" in development.
export const instant = false;

type Props = {
  params: Promise<{ id: string }>;
};

// The page reads the URL (params), so the content loads inside Suspense (spinner first)
export default function ProductDetailsPage({ params }: Props) {
  return (
    <Suspense fallback={<Loading text="Loading product..." />}>
      <ProductDetailsContent params={params} />
    </Suspense>
  );
}

async function ProductDetailsContent({ params }: Props) {
  // Read the product id from the URL (example: /products/123)
  const { id } = await params;
  // If the id is wrong, the API fails → show the "Not Found" page instead of an error
  const product = await getSingleProduct(id).catch(() => null);
  if (!product) notFound();

  // "You May Also Like" = products from the same category, without this product
  const categoryProducts = await getProducts({ category: product.category._id });
  const relatedProducts = categoryProducts.filter((item) => item._id !== product._id);

  // Some products have priceAfterDiscount = 0, which means "no discount"
  const hasDiscount = !!product.priceAfterDiscount && product.priceAfterDiscount < product.price;
  const finalPrice = hasDiscount ? product.priceAfterDiscount! : product.price;
  const images = product.images.length > 0 ? product.images : [product.imageCover];

  return (
    <div className="container">
      {/* Breadcrumb: Home > Category > Subcategory > Product */}
      <nav className="flex flex-wrap items-center gap-2 py-4 text-sm text-gray-500">
        <Link href="/" className="flex items-center gap-1 hover:text-green-600">
          <HomeIcon className="size-4" /> Home
        </Link>
        <ChevronRightIcon className="size-3.5" />
        <Link href={`/products?category=${product.category._id}`} className="hover:text-green-600">
          {product.category.name}
        </Link>
        {product.subcategory[0] && (
          <>
            <ChevronRightIcon className="size-3.5" />
            <span>{product.subcategory[0].name}</span>
          </>
        )}
        <ChevronRightIcon className="size-3.5" />
        <span className="text-gray-800">{product.title}</span>
      </nav>

      <div className="grid gap-6 lg:grid-cols-4">
        {/* Left: images */}
        <div className="lg:col-span-1">
          <ProductImages images={images} title={product.title} />
        </div>

        {/* Right: info */}
        <div className="rounded-xl border border-gray-200 bg-white p-6 lg:col-span-3">
          <div className="flex gap-2 text-xs">
            <span className="rounded-full bg-green-50 px-3 py-1 text-green-700">{product.category.name}</span>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-700">{product.brand?.name}</span>
          </div>

          <h1 className="mt-3 text-3xl font-bold text-gray-800">{product.title}</h1>

          <div className="mt-2 flex items-center gap-2 text-sm text-gray-500">
            <Stars rating={product.ratingsAverage} />
            {product.ratingsAverage} ({product.ratingsQuantity} reviews)
          </div>

          <div className="mt-4 flex items-center gap-3">
            <p className="text-3xl font-bold text-gray-800">{finalPrice} EGP</p>
            {hasDiscount && <p className="text-lg text-gray-400 line-through">{product.price} EGP</p>}
          </div>

          {product.quantity > 0 ? (
            <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-sm text-green-700">
              ● In Stock
            </span>
          ) : (
            <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-sm text-red-600">
              ● Out of Stock
            </span>
          )}

          <p className="mt-5 border-t border-gray-100 pt-5 text-gray-600">{product.description}</p>

          <div className="mt-5">
            <AddToCartBox productId={product._id} price={finalPrice} stock={product.quantity} />
          </div>

          <div className="mt-6 grid gap-4 border-t border-gray-100 pt-5 sm:grid-cols-3">
            {features.map((feature) => (
              <div key={feature.title} className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-green-50 text-green-600">
                  <feature.icon className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-gray-800">{feature.title}</p>
                  <p className="text-xs text-gray-500">{feature.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10">
        <ProductTabs product={product} />
      </div>

      <RelatedProducts products={relatedProducts} />
    </div>
  );
}
