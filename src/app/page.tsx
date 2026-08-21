import { HomeContent } from "@/components/HomeContent";
import { PageTransition } from "@/components/PageTransition";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "AIMILVETS — Ayurvedic Animal Health",
  description:
    "Premium Ayurvedic wellness for pets, livestock & poultry. Shop Flexi Paw, Amlycure, Amyron and more.",
  path: "/",
});

export default function HomePage() {
  return (
    <PageTransition>
      <HomeContent />
    </PageTransition>
  );
}
