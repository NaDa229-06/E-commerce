import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import { getCategories } from "@/services/categories";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "FreshCart", template: "%s | FreshCart" },
  description: "Shop fresh products, fashion, electronics, and everyday essentials at FreshCart.",
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const categories = await getCategories();

  return (
    <html lang="en">
      <body suppressHydrationWarning className={`${geist.className} flex min-h-screen flex-col antialiased`}>
        <Navbar categories={categories} />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
