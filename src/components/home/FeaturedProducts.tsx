import ProductCard from "@/components/products/ProductCard";
import SectionTitle from "@/components/ui/SectionTitle";
import { getProducts } from "@/services/products";

export default async function FeaturedProducts() {
  const products = await getProducts();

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
