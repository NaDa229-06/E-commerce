import AppPromo from "@/components/home/AppPromo";
import CategoriesSection from "@/components/home/CategoriesSection";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import Features from "@/components/home/Features";
import HeroSlider from "@/components/home/HeroSlider";
import Newsletter from "@/components/home/Newsletter";
import OffersSection from "@/components/home/OffersSection";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <Features />
      <CategoriesSection />
      <OffersSection />
      <FeaturedProducts />
      <Newsletter />
      <AppPromo />
    </>
  );
}
