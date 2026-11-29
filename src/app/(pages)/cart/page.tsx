import type { Metadata } from "next";
import CartContent from "./_components/CartContent";

export const metadata: Metadata = { title: "Shopping Cart" };


export default function CartPage() {
  return <CartContent />;
}
