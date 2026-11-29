"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "react-toastify";
import {
  BagIcon,
  BookmarkIcon,
  CardIcon,
  CashIcon,
  CheckIcon,
  CityIcon,
  HomeIcon,
  InfoIcon,
  MapPinIcon,
  PhoneIcon,
  PlusIcon,
  ReturnIcon,
  ShieldIcon,
  TruckIcon,
} from "@/components/ui/Icons";
import type { Cart } from "@/app/(pages)/cart/types";
import type { Address } from "@/app/(pages)/profile/address/types";
import { cashPayment, onlinePayment } from "../_api/order.api";
import { checkoutScheme, checkoutSchemeType } from "../scheme/checkout.scheme";

type Props = { cartId: string; cart: Cart; addresses: Address[] };

export default function CheckoutCom({ cartId, cart, addresses }: Props) {
  const router = useRouter();
  const queryClient = useQueryClient();
  // Which saved address is chosen ("new" = the user writes a new address)
  const [selectedAddress, setSelectedAddress] = useState("new");

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<checkoutSchemeType>({
    resolver: zodResolver(checkoutScheme),
    mode: "onTouched",
    defaultValues: { city: "", details: "", phone: "", paymentMethod: "cash" },
  });
  const paymentMethod = useWatch({ control, name: "paymentMethod" });

  // Click a saved address → fill the inputs with it
  function chooseAddress(address: Address | null) {
    setSelectedAddress(address ? address._id : "new");
    const options = { shouldValidate: !!address };
    setValue("city", address?.city ?? "", options);
    setValue("details", address?.details ?? "", options);
    setValue("phone", address?.phone ?? "", options);
  }

  const onSubmit = async (values: checkoutSchemeType) => {
    const shippingAddress = { details: values.details, phone: values.phone, city: values.city };

    try {
      if (values.paymentMethod === "card") {
        const res = await onlinePayment(cartId, shippingAddress);
        if (res.status === "success") window.location.assign(res.session.url);
      } else {
        const res = await cashPayment(cartId, shippingAddress);
        if (res.status === "success") {
          toast.success("Your order has been placed!");
          queryClient.invalidateQueries({ queryKey: ["cart"] }); // the cart is empty now → update the Navbar
          router.push("/allorders");
        }
      }
    } catch (error) {
      toast.error((error as Error).message);
    }
  };

  const total = cart.data.totalPriceAfterDiscount ?? cart.data.totalCartPrice;
  const inputClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-white py-3 pl-11 pr-4 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 ${
      hasError ? "border-red-400" : "border-gray-200"
    }`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_380px]">
      <div className="space-y-6">
        {/* ===== Shipping Address ===== */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <CardHeader icon={HomeIcon} title="Shipping Address" text="Where should we deliver your order?" />

          <div className="space-y-5 p-6">
            {/* Saved addresses */}
            {addresses.length > 0 && (
              <div>
                <h3 className="flex items-center gap-2 font-semibold text-gray-800">
                  <BookmarkIcon className="size-4 text-green-600" /> Saved Addresses
                </h3>
                <p className="mt-1 text-sm text-gray-500">Select a saved address or enter a new one below</p>

                <div className="mt-4 space-y-3">
                  {addresses.map((address) => {
                    const isSelected = selectedAddress === address._id;
                    return (
                      <button
                        key={address._id}
                        type="button"
                        onClick={() => chooseAddress(address)}
                        className={`flex w-full items-start gap-4 rounded-xl border-2 p-4 text-left ${
                          isSelected ? "border-green-500 bg-green-50" : "border-gray-200 hover:border-gray-300"
                        }`}
                      >
                        <span className={`grid size-10 shrink-0 place-items-center rounded-lg ${isSelected ? "bg-green-600 text-white" : "bg-gray-100 text-gray-500"}`}>
                          <MapPinIcon className="size-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold text-gray-800">{address.name}</span>
                          <span className="block text-sm text-gray-500">{address.details}</span>
                          <span className="mt-1 flex flex-wrap gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1"><PhoneIcon className="size-3.5" /> {address.phone}</span>
                            <span className="flex items-center gap-1"><CityIcon className="size-3.5" /> {address.city}</span>
                          </span>
                        </span>
                        {isSelected && <CheckCircle />}
                      </button>
                    );
                  })}

                  {/* Write a new address */}
                  <button
                    type="button"
                    onClick={() => chooseAddress(null)}
                    className={`flex w-full items-center gap-4 rounded-xl border-2 border-dashed p-4 text-left ${
                      selectedAddress === "new" ? "border-green-400 bg-green-50" : "border-gray-300 hover:border-green-400"
                    }`}
                  >
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-green-600 text-white">
                      <PlusIcon className="size-5" />
                    </span>
                    <span>
                      <span className="block font-semibold text-green-700">Use a different address</span>
                      <span className="block text-sm text-gray-500">Enter a new shipping address manually</span>
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* Delivery information note */}
            <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
              <InfoIcon className="mt-0.5 size-5 shrink-0 text-blue-600" />
              <div>
                <p className="font-medium text-blue-700">Delivery Information</p>
                <p className="text-sm text-blue-600">Please ensure your address is accurate for smooth delivery</p>
              </div>
            </div>

            {/* Inputs */}
            <div>
              <label htmlFor="city" className="mb-2 block text-sm font-medium text-gray-700">City <span className="text-red-500">*</span></label>
              <div className="relative">
                <CityIcon className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
                <input id="city" placeholder="e.g. Cairo, Alexandria, Giza" {...register("city")} className={inputClass(!!errors.city)} />
              </div>
              {errors.city && <p className="mt-1 text-sm text-red-500">{errors.city.message}</p>}
            </div>

            <div>
              <label htmlFor="details" className="mb-2 block text-sm font-medium text-gray-700">Street Address <span className="text-red-500">*</span></label>
              <div className="relative">
                <MapPinIcon className="absolute left-4 top-4 size-4 text-gray-400" />
                <textarea
                  id="details"
                  rows={3}
                  placeholder="Street name, building number, floor, apartment..."
                  {...register("details")}
                  className={`resize-none ${inputClass(!!errors.details)}`}
                />
              </div>
              {errors.details && <p className="mt-1 text-sm text-red-500">{errors.details.message}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="mb-2 block text-sm font-medium text-gray-700">Phone Number <span className="text-red-500">*</span></label>
              <div className="relative">
                <PhoneIcon className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-gray-400" />
                <input id="phone" type="tel" placeholder="01xxxxxxxxx" {...register("phone")} className={`${inputClass(!!errors.phone)} pr-36`} />
                <span className="absolute right-4 top-1/2 hidden -translate-y-1/2 text-xs text-gray-400 sm:block">Egyptian numbers only</span>
              </div>
              {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone.message}</p>}
            </div>
          </div>
        </div>

        {/* ===== Payment Method ===== */}
        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          <CardHeader icon={CardIcon} title="Payment Method" text="Choose how you'd like to pay" />

          <div className="space-y-4 p-6">
            <PaymentOption
              title="Cash on Delivery"
              text="Pay when your order arrives at your doorstep"
              icon={CashIcon}
              isSelected={paymentMethod === "cash"}
              onClick={() => setValue("paymentMethod", "cash")}
            />
            <PaymentOption
              title="Pay Online"
              text="Secure payment with Credit/Debit Card via Stripe"
              icon={CardIcon}
              isSelected={paymentMethod === "card"}
              onClick={() => setValue("paymentMethod", "card")}
            >
              {/* Small card logos */}
              <span className="mt-2 flex gap-1.5">
                <span className="rounded bg-blue-700 px-1.5 py-0.5 text-[9px] font-bold italic text-white">VISA</span>
                <span className="flex items-center rounded bg-gray-800 px-1.5 py-0.5">
                  <span className="size-2.5 rounded-full bg-red-500" />
                  <span className="-ml-1 size-2.5 rounded-full bg-amber-400" />
                </span>
                <span className="rounded bg-sky-500 px-1.5 py-0.5 text-[9px] font-bold text-white">AMEX</span>
              </span>
            </PaymentOption>

            <div className="flex items-start gap-3 rounded-xl bg-green-50 p-4">
              <ShieldIcon className="mt-0.5 size-5 shrink-0 text-green-600" />
              <div>
                <p className="font-medium text-green-700">Secure &amp; Encrypted</p>
                <p className="text-sm text-green-600">Your payment info is protected with 256-bit SSL encryption</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===== Order Summary ===== */}
      <aside className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm lg:sticky lg:top-32">
        <CardHeader icon={BagIcon} title="Order Summary" text={`${cart.numOfCartItems} items`} />

        <div className="p-6">
          <div className="max-h-64 space-y-3 overflow-y-auto">
            {cart.data.products.map((item) => (
              <div key={item._id} className="flex items-center gap-3 rounded-xl bg-gray-50 p-3">
                <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-white">
                  <Image src={item.product.imageCover} alt={item.product.title} width={40} height={40} className="size-10 object-contain" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-1 text-sm font-medium text-gray-800">{item.product.title}</p>
                  <p className="text-xs text-gray-500">{item.count} × {item.price} EGP</p>
                </div>
                <p className="text-sm font-bold text-gray-800">{(item.price * item.count).toLocaleString()}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-3 border-t border-gray-100 pt-5 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span className="text-gray-800">{total.toLocaleString()} EGP</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span className="flex items-center gap-2"><TruckIcon className="size-4" /> Shipping</span>
              <span className="font-semibold text-green-600">FREE</span>
            </div>
          </div>

          <div className="mt-4 flex items-end justify-between border-t border-gray-100 pt-4">
            <span className="text-lg font-bold text-gray-800">Total</span>
            <span className="text-2xl font-bold text-green-600">
              {total.toLocaleString()} <span className="text-sm font-normal text-gray-500">EGP</span>
            </span>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-green-600 to-green-700 py-3.5 font-semibold text-white shadow-lg shadow-green-600/20 hover:from-green-700 hover:to-green-800 disabled:opacity-60"
          >
            <BagIcon className="size-5" />
            {isSubmitting ? "Please wait..." : paymentMethod === "card" ? "Proceed to Payment" : "Place Order"}
          </button>

          <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1"><ShieldIcon className="size-3.5 text-green-600" /> Secure</span>
            <span className="flex items-center gap-1"><TruckIcon className="size-3.5 text-blue-500" /> Fast Delivery</span>
            <span className="flex items-center gap-1"><ReturnIcon className="size-3.5 text-orange-500" /> Easy Returns</span>
          </div>
        </div>
      </aside>
    </form>
  );
}

type IconComponent = (props: { className?: string }) => React.ReactNode;

// Green header used by the 3 cards
function CardHeader({ icon: CardIconComponent, title, text }: { icon: IconComponent; title: string; text: string }) {
  return (
    <div className="flex items-center gap-3 bg-linear-to-r from-green-600 to-green-700 px-6 py-4 text-white">
      <CardIconComponent className="size-5" />
      <div>
        <h2 className="font-bold">{title}</h2>
        <p className="text-sm text-white/80">{text}</p>
      </div>
    </div>
  );
}

function CheckCircle() {
  return (
    <span className="grid size-6 shrink-0 place-items-center rounded-full bg-green-600 text-white">
      <CheckIcon className="size-3.5" />
    </span>
  );
}

type PaymentOptionProps = {
  title: string;
  text: string;
  icon: IconComponent;
  isSelected: boolean;
  onClick: () => void;
  children?: React.ReactNode;
};

function PaymentOption({ title, text, icon: OptionIcon, isSelected, onClick, children }: PaymentOptionProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left ${
        isSelected ? "border-green-500 bg-green-50" : "border-gray-200 hover:border-gray-300"
      }`}
    >
      <span className={`grid size-12 shrink-0 place-items-center rounded-xl ${isSelected ? "bg-green-600 text-white" : "bg-gray-100 text-gray-500"}`}>
        <OptionIcon className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={`block font-semibold ${isSelected ? "text-green-700" : "text-gray-800"}`}>{title}</span>
        <span className="block text-sm text-gray-500">{text}</span>
        {children}
      </span>
      {isSelected ? <CheckCircle /> : <span className="size-6 shrink-0 rounded-full border-2 border-gray-300" />}
    </button>
  );
}
