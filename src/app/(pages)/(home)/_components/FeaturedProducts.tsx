import ProductCard from "@/app/(pages)/products/_components/ProductCard";
import SectionTitle from "@/components/ui/SectionTitle";
import { getProducts } from "@/app/(pages)/products/_api/getProducts";

export default async function FeaturedProducts() {
  const products = (await getProducts()).slice(0, 40); // the first 40 products only

  return (
    <section className="container py-10">
      <SectionTitle title="Featured" highlight="Products" linkText="View All Products" href="/products" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
}
