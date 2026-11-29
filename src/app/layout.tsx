import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { ToastContainer } from "react-toastify";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import AuthProvider from "@/providers/AuthProvider";
import QueryProvider from "@/providers/QueryProvider";
import { getCategories } from "@/app/(pages)/categories/_api/getCategories";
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
        {/* AuthProvider lets every page and component know who is logged in */}
        <AuthProvider>
          {/* QueryProvider lets client components use useQuery / useMutation */}
          <QueryProvider>
            <Navbar categories={categories} />
            <main className="flex-1">{children}</main>
            <Footer />
            {/* Shows the toast messages (example: "Account created successfully") */}
            <ToastContainer position="top-right" autoClose={3000} />
          </QueryProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
