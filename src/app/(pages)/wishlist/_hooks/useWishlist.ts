"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";
import { addToWishlist } from "../_api/addToWishlist";
import { getWishlist } from "../_api/getWishlist";
import { removeFromWishlist } from "../_api/removeFromWishlist";

// The wishlist products. Every component that calls this shares the same data (key: "wishlist"),
// so the Navbar badge, the hearts and the Wishlist page always show the same thing.
export function useWishlist() {
  const { data: session, status } = useSession();

  return useQuery({
    // The email in the key → a different user never sees the previous user's wishlist
    queryKey: ["wishlist", session?.user.email],
    queryFn: () => getWishlist(),
    enabled: status === "authenticated", // guests have no wishlist → don't call the API
  });
}

// Add or remove a product, then reload the wishlist everywhere
export function useToggleWishlist() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ productId, isInWishlist }: { productId: string; isInWishlist: boolean }) => {
      const result = isInWishlist ? await removeFromWishlist(productId) : await addToWishlist(productId);
      if (!result.ok) throw new Error(result.message);
      return result.message;
    },
    onSuccess: (message) => {
      toast.success(message);
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
    onError: (error) => toast.error(error.message),
  });
}
