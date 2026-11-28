"use client";

import Image from "next/image";
import { useState } from "react";

export default function ProductImages({ images, title }: { images: string[]; title: string }) {
  // The big image is the one the user clicked on (first image by default)
  const [mainImage, setMainImage] = useState(images[0]);

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4">
      <Image
        src={mainImage}
        alt={title}
        width={500}
        height={500}
        className="aspect-square w-full object-contain"
      />

      <div className="mt-4 grid grid-cols-3 gap-2">
        {images.map((image) => (
          <button
            key={image}
            type="button"
            onClick={() => setMainImage(image)}
            className={`rounded-lg border-2 p-1 ${mainImage === image ? "border-green-600" : "border-gray-100"}`}
          >
            <Image src={image} alt={title} width={100} height={100} className="aspect-square w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
