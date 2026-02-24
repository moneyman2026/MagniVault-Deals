import { BenefitsSection } from "@/components/home/benefits-section";
import { CategoriesSection } from "@/components/home/categories-section";
import { FeaturedDeals } from "@/components/home/featured-deals";
import { HeroSection } from "@/components/home/hero-section";
import { VideosSection } from "@/components/home/videos-section";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedDeals />
      <CategoriesSection />
      <VideosSection />
      <BenefitsSection />
    </>
  );
}
