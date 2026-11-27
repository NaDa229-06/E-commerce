import CategoryCard from "@/components/categories/CategoryCard";
import SectionTitle from "@/components/ui/SectionTitle";
import { getCategories } from "@/services/categories";

export default async function CategoriesSection() {
  const categories = await getCategories();

  return (
    <section className="container py-10">
      <SectionTitle title="Shop By" highlight="Category" linkText="View All Categories" href="/categories" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
        {categories.map((category) => (
          <CategoryCard key={category._id} category={category} />
        ))}
      </div>
    </section>
  );
}
