import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/ui/Icons";

type IconComponent = (props: { className?: string }) => React.ReactNode;

// One point inside an article. "label" is the bold word before the text (example: "Access:")
export type LegalPoint = { label?: string; text: string };

export type LegalArticle = {
  title: string;
  icon: IconComponent;
  points?: LegalPoint[]; // numbered list (1.1, 1.2, ...)
  text?: string; // or one paragraph
  email?: string; // green email link at the end of the paragraph
};

type Props = {
  title: string;
  icon: IconComponent;
  notice: { title: string; text: string; icon: IconComponent; color: "green" | "amber" };
  articles: LegalArticle[];
  otherPage: { name: string; href: string }; // the green button at the bottom
};

// Shared design for "Privacy Policy" and "Terms of Service"
export default function LegalPage({ title, icon: PageIcon, notice, articles, otherPage }: Props) {
  const isAmber = notice.color === "amber";

  return (
    <>
      {/* Green header */}
      <section className="bg-linear-to-r from-green-600 via-green-500 to-green-400 py-12 text-white">
        <div className="container">
          <p className="text-sm text-white/80">
            <Link href="/" className="hover:text-white">Home</Link> / <span className="text-white">{title}</span>
          </p>
          <div className="mt-6 flex items-center gap-5">
            <span className="grid size-16 place-items-center rounded-2xl bg-white/20 shadow-lg">
              <PageIcon className="size-8" />
            </span>
            <div>
              <h1 className="text-4xl font-bold">{title}</h1>
              <p className="mt-1 text-white/90">Last updated: February 2026</p>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-10">
        {/* Notice box */}
        <div className={`flex gap-4 rounded-2xl border p-6 ${isAmber ? "border-amber-200 bg-amber-50" : "border-green-100 bg-green-50"}`}>
          <span className={`grid size-10 shrink-0 place-items-center rounded-lg text-white ${isAmber ? "bg-amber-500" : "bg-green-600"}`}>
            <notice.icon className="size-5" />
          </span>
          <div>
            <h2 className={`font-semibold ${isAmber ? "text-amber-800" : "text-gray-800"}`}>{notice.title}</h2>
            <p className={`mt-1 ${isAmber ? "text-amber-700" : "text-gray-600"}`}>{notice.text}</p>
          </div>
        </div>

        {/* Articles: 2 columns */}
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {articles.map((article, index) => {
            const number = index + 1;
            return (
              <div key={article.title} className="rounded-2xl border border-gray-100 bg-white p-7 shadow-sm">
                <div className="mb-5 flex items-center gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-green-50 text-green-600">
                    <article.icon className="size-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase text-green-600">Article {number}</p>
                    <h3 className="text-lg font-bold text-gray-800">{article.title}</h3>
                  </div>
                </div>

                {article.points && (
                  <ul className="space-y-3">
                    {article.points.map((point, pointIndex) => (
                      <li key={point.text} className="flex gap-3 text-sm text-gray-600">
                        <span className="mt-0.5 h-fit shrink-0 rounded bg-green-50 px-1.5 py-0.5 text-[10px] font-semibold text-green-600">
                          {number}.{pointIndex + 1}
                        </span>
                        <p>
                          {point.label && <b className="text-gray-800">{point.label}: </b>}
                          {point.text}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}

                {article.text && (
                  <p className="text-sm leading-relaxed text-gray-600">
                    {article.text}
                    {article.email && (
                      <>
                        {" "}
                        <a href={`mailto:${article.email}`} className="font-medium text-green-600 hover:underline">{article.email}</a>
                      </>
                    )}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom buttons */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-gray-200 pt-8">
          <Link href="/" className="flex items-center gap-2 rounded-xl bg-gray-100 px-6 py-3 text-gray-700 hover:bg-gray-200">
            <ArrowLeftIcon className="size-4" /> Back to Home
          </Link>
          <Link
            href={otherPage.href}
            className="flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white shadow-lg shadow-green-600/20 hover:bg-green-700"
          >
            View {otherPage.name} <ArrowRightIcon className="size-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
