import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/app/(pages)/categories/types";

export default function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/categories/${category._id}`}
      className="flex flex-col items-center gap-3 rounded-xl bg-white p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <Image
        src={category.image}
        alt={category.name}
        width={80}
        height={80}
        className="size-20 rounded-full object-cover"
      />
      <h3 className="text-center text-sm font-medium text-gray-800">{category.name}</h3>
    </Link>
  );
}
