"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";

const slides = [
  {
    title: "Fresh Products Delivered to your Door",
    subtitle: "Get 20% off your first order",
    mainButton: "Shop Now",
    secondButton: "View Deals",
  },
  {
    title: "Premium Quality Guaranteed",
    subtitle: "Fresh from farm to your table",
    mainButton: "Shop Now",
    secondButton: "Learn More",
  },
  {
    title: "Fast & Free Delivery",
    subtitle: "Same day delivery available",
    mainButton: "Order Now",
    secondButton: "Delivery Info",
  },
];

const heroImage = "https://ecommerce-route-ashen.vercel.app/_next/static/media/home-slider-1.d79601a8.png";

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];

  function nextSlide() {
    setCurrent((index) => (index + 1) % slides.length);
  }

  function prevSlide() {
    setCurrent((index) => (index - 1 + slides.length) % slides.length);
  }

  // Move to the next slide every 5 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      className="relative flex min-h-100 items-center bg-cover bg-center text-white"
      style={{
        backgroundImage: `linear-gradient(90deg, rgb(22 163 74 / 90%), rgb(34 197 94 / 40%)), url(${heroImage})`,
      }}
    >
      <div className="container px-16">
        <h1 className="max-w-md text-4xl font-bold leading-tight sm:text-5xl">{slide.title}</h1>
        <p className="mt-3">{slide.subtitle}</p>
        <div className="mt-6 flex gap-3">
          <Link href="/products" className="rounded-lg bg-white px-6 py-2.5 font-semibold text-green-600 hover:scale-105">
            {slide.mainButton}
          </Link>
          <Link href="/products" className="rounded-lg border-2 border-white px-6 py-2.5 font-semibold hover:bg-white/10">
            {slide.secondButton}
          </Link>
        </div>
      </div>

      <button
        type="button"
        aria-label="Previous slide"
        onClick={prevSlide}
        className="absolute inset-s-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-green-600 shadow"
      >
        <ChevronLeftIcon />
      </button>
      <button
        type="button"
        aria-label="Next slide"
        onClick={nextSlide}
        className="absolute inset-e-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white text-green-600 shadow"
      >
        <ChevronRightIcon />
      </button>

      <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
        {slides.map((item, index) => (
          <button
            key={item.title}
            type="button"
            aria-label={`Go to slide ${index + 1}`}
            onClick={() => setCurrent(index)}
            className={`h-2.5 rounded-full transition-all ${current === index ? "w-8 bg-white" : "w-2.5 bg-white/60"}`}
          />
        ))}
      </div>
    </section>
  );
}
