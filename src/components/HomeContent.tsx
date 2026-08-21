import { Hero } from "./Hero";
import { CategoryShop } from "./CategoryShop";
import { ProductTabs } from "./ProductTabs";
import { StorySection } from "./StorySection";
import { TestimonialsSection } from "./TestimonialsSection";
import { TrackOrderStub } from "./HomeSections";

export function HomeContent() {
  return (
    <>
      <Hero />
      <CategoryShop />
      <ProductTabs />
      <StorySection />
      <TestimonialsSection />
      <TrackOrderStub />
    </>
  );
}
