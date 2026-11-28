import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/Icons";
import type { Brand } from "@/app/(pages)/brands/types";

export default function BrandCard({ brand }: { brand: Brand }) {
  return (
    <Link
      href={`/products?brand=${brand._id}`}
      className="group rounded-2xl border border-gray-100 bg-white p-4 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md"
    >
      <div className="rounded-xl bg-gray-50 p-3">
        <Image src={brand.image} alt={brand.name} width={150} height={100} className="mx-auto h-20 w-full object-contain" />
      </div>
      <h3 className="mt-3 text-sm font-medium text-gray-800 group-hover:text-purple-600">{brand.name}</h3>

      {/* Only visible when the mouse is over the card */}
      <p className="mt-1 flex items-center justify-center gap-1 text-xs text-purple-600 opacity-0 transition group-hover:opacity-100">
        View Products <ArrowRightIcon className="size-3" />
      </p>
    </Link>
  );
}
