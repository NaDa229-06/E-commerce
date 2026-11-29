import type { Metadata } from "next";
import WishlistContent from "./_components/WishlistContent";

export const metadata: Metadata = { title: "Wishlist" };

// The page stays a server component; the list itself is a client component (useQuery)
export default function WishlistPage() {
  return <WishlistContent />;
}
