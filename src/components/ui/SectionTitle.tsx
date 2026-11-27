import Link from "next/link";
import { ArrowRightIcon } from "./Icons";

type Props = {
  title: string;
  highlight: string;
  linkText: string;
  href: string;
};

export default function SectionTitle({ title, highlight, linkText, href }: Props) {
  return (
    <div className="mb-6 flex items-center justify-between gap-4">
      <h2 className="border-s-4 border-green-600 ps-3 text-2xl font-bold text-gray-800">
        {title} <span className="text-green-600">{highlight}</span>
      </h2>
      <Link href={href} className="flex items-center gap-1 text-sm font-medium text-green-600 hover:underline">
        {linkText} <ArrowRightIcon className="size-4" />
      </Link>
    </div>
  );
}
