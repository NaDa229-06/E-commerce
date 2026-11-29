"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import { toast } from "react-toastify";
import { addToCart } from "../_api/addToCart";
import { applyCoupon } from "../_api/applyCoupon";
import { clearCart } from "../_api/clearCart";
import { getCart } from "../_api/getCart";
import { removeFromCart } from "../_api/removeFromCart";
import { updateCartQuantity } from "../_api/updateCartQuantity";

// The cart. Navbar badge + cart page share the same data (key: "cart").
export function useCart() {
  const { data: session, status } = useSession();

  return useQuery({
    queryKey: ["cart", session?.user.email],
    queryFn: () => getCart(),
    enabled: status === "authenticated", 
  });
}

// Shared logic for every cart change: call the API → show a toast → reload the cart
function useCartMutation<T>(apiCall: (value: T) => Promise<{ ok: boolean; message: string }>, showSuccess = true) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (value: T) => {
      const result = await apiCall(value);
      if (!result.ok) throw new Error(result.message);
      return result.message;
    },
    onSuccess: (message) => {
      if (showSuccess) toast.success(message);
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    },
    onError: (error) => toast.error(error.message),
  });
}

// Add a product. quantity > 1 (product page) = add it
export function useAddToCart() {
  return useCartMutation(async ({ productId, quantity = 1 }: { productId: string; quantity?: number }) => {
    const result = await addToCart(productId);
    if (!result.ok || quantity === 1) return result;


    const update = await updateCartQuantity(productId, result.count + quantity - 1);
    return update.ok ? result : update;
  });
}

export function useUpdateCartQuantity() {
 
  return useCartMutation(({ productId, count }: { productId: string; count: number }) => updateCartQuantity(productId, count), false);
}

export function useRemoveFromCart() {
  return useCartMutation((productId: string) => removeFromCart(productId));
}

export function useClearCart() {
  return useCartMutation(() => clearCart());
}

export function useApplyCoupon() {
  return useCartMutation((couponName: string) => applyCoupon(couponName));
}
