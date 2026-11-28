"use client";

import { useState } from "react";
import { BoxIcon, CheckIcon, ReturnIcon, ShieldIcon, StarIcon, TruckIcon } from "@/components/ui/Icons";
import Stars from "@/components/ui/Stars";
import type { Product } from "@/app/(pages)/products/types";

const keyFeatures = ["Premium Quality Product", "100% Authentic Guarantee", "Fast & Secure Packaging", "Quality Tested"];
const shippingInfo = [
  "Free shipping on orders over $50",
  "Standard delivery: 3-5 business days",
  "Express delivery available (1-2 business days)",
  "Track your order in real-time",
];
const returnsInfo = [
  "30-day hassle-free returns",
  "Full refund or exchange available",
  "Free return shipping on defective items",
  "Easy online return process",
];

export default function ProductTabs({ product }: { product: Product }) {
  const [activeTab, setActiveTab] = useState("details");

  const tabs = [
    { id: "details", label: "Product Details", icon: BoxIcon },
    { id: "reviews", label: `Reviews (${product.ratingsQuantity})`, icon: StarIcon },
    { id: "shipping", label: "Shipping & Returns", icon: TruckIcon },
  ];

  return (
    <div className="rounded-xl border border-gray-200 bg-white">
      {/* Tab buttons */}
      <div className="flex overflow-x-auto border-b border-gray-200">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`flex shrink-0 items-center gap-2 border-b-2 px-5 py-4 text-sm font-medium ${
              activeTab === tab.id ? "border-green-600 bg-green-50 text-green-600" : "border-transparent text-gray-600"
            }`}
          >
            <tab.icon className="size-4" /> {tab.label}
          </button>
        ))}
      </div>

      <div className="p-6">
        {activeTab === "details" && <DetailsTab product={product} />}
        {activeTab === "reviews" && <ReviewsTab product={product} />}
        {activeTab === "shipping" && <ShippingTab />}
      </div>
    </div>
  );
}

function DetailsTab({ product }: { product: Product }) {
  const information = [
    { label: "Category", value: product.category.name },
    { label: "Subcategory", value: product.subcategory[0]?.name },
    { label: "Brand", value: product.brand?.name },
    { label: "Items Sold", value: `${product.sold}+ sold` },
  ];

  return (
    <div>
      <h3 className="font-semibold text-gray-800">About this Product</h3>
      <p className="mt-2 text-gray-600">{product.description}</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg bg-gray-50 p-4">
          <h4 className="mb-3 font-medium text-gray-800">Product Information</h4>
          {information.map((item) => (
            <p key={item.label} className="flex justify-between py-1 text-sm">
              <span className="text-gray-500">{item.label}</span>
              <span className="text-gray-800">{item.value}</span>
            </p>
          ))}
        </div>
        <div className="rounded-lg bg-gray-50 p-4">
          <h4 className="mb-3 font-medium text-gray-800">Key Features</h4>
          {keyFeatures.map((feature) => (
            <p key={feature} className="flex items-center gap-2 py-1 text-sm text-gray-600">
              <CheckIcon className="size-4 text-green-600" /> {feature}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReviewsTab({ product }: { product: Product }) {
  const reviews = product.reviews ?? [];

  return (
    <div>
      <div className="flex flex-col gap-8 border-b border-gray-100 pb-8 md:flex-row md:items-center">
        <div className="text-center md:w-48">
          <p className="text-5xl font-bold text-gray-800">{product.ratingsAverage}</p>
          <div className="mt-2 flex justify-center">
            <Stars rating={product.ratingsAverage} />
          </div>
          <p className="mt-1 text-sm text-gray-500">Based on {product.ratingsQuantity} reviews</p>
        </div>

        {/* How many reviews gave 5 stars, 4 stars, ... */}
        <div className="flex-1 space-y-3">
          {[5, 4, 3, 2, 1].map((star) => {
            const count = reviews.filter((review) => review.rating === star).length;
            const percent = reviews.length ? Math.round((count / reviews.length) * 100) : 0;
            return (
              <div key={star} className="flex items-center gap-3 text-sm text-gray-600">
                <span className="w-12">{star} star</span>
                <div className="h-2 flex-1 rounded-full bg-gray-200">
                  <div className="h-2 rounded-full bg-amber-400" style={{ width: `${percent}%` }} />
                </div>
                <span className="w-10 text-end">{percent}%</span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="py-10 text-center text-gray-500">
        <StarIcon className="mx-auto size-10 text-gray-300" />
        <p className="mt-2">Customer reviews will be displayed here.</p>
      </div>
    </div>
  );
}

function ShippingTab() {
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <InfoBox title="Shipping Information" icon={<TruckIcon />} items={shippingInfo} />
        <InfoBox title="Returns & Refunds" icon={<ReturnIcon />} items={returnsInfo} />
      </div>
      <div className="flex items-center gap-4 rounded-lg bg-gray-50 p-5">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-gray-200 text-gray-600">
          <ShieldIcon />
        </span>
        <div>
          <h4 className="font-medium text-gray-800">Buyer Protection Guarantee</h4>
          <p className="text-sm text-gray-500">
            Get a full refund if your order doesn&apos;t arrive or isn&apos;t as described. We ensure your shopping
            experience is safe and secure.
          </p>
        </div>
      </div>
    </div>
  );
}

function InfoBox({ title, icon, items }: { title: string; icon: React.ReactNode; items: string[] }) {
  return (
    <div className="rounded-lg bg-green-50 p-5">
      <h4 className="mb-4 flex items-center gap-3 font-medium text-gray-800">
        <span className="grid size-11 place-items-center rounded-full bg-green-600 text-white">{icon}</span>
        {title}
      </h4>
      {items.map((item) => (
        <p key={item} className="flex items-center gap-2 py-1 text-sm text-gray-600">
          <CheckIcon className="size-4 text-green-600" /> {item}
        </p>
      ))}
    </div>
  );
}
