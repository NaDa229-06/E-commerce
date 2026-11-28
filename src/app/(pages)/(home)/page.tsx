import AppPromo from "@/app/(pages)/(home)/_components/AppPromo";
import CategoriesSection from "@/app/(pages)/(home)/_components/CategoriesSection";
import FeaturedProducts from "@/app/(pages)/(home)/_components/FeaturedProducts";
import Features from "@/app/(pages)/(home)/_components/Features";
import HeroSlider from "@/app/(pages)/(home)/_components/HeroSlider";
import Newsletter from "@/app/(pages)/(home)/_components/Newsletter";
import OffersSection from "@/app/(pages)/(home)/_components/OffersSection";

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
