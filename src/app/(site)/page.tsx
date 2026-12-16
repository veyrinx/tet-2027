import { BrandStory } from "@/components/sections/BrandStory";
import { Faq } from "@/components/sections/Faq";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { FinalCta } from "@/components/sections/FinalCta";
import { Hero } from "@/components/sections/Hero";
import { OrderSteps } from "@/components/sections/OrderSteps";
import { Promotion } from "@/components/sections/Promotion";
import { Testimonials } from "@/components/sections/Testimonials";
import { Marquee } from "@/components/ui/Marquee";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <FeaturedProducts />
      <Promotion />
      <BrandStory />
      <Testimonials />
      <OrderSteps />
      <Faq />
      <FinalCta />
    </>
  );
}
