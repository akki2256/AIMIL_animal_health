import { pageMetadata } from "@/lib/seo";
import { aimilContact } from "@/lib/aimil-contact";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Learn about AIMILVETS — Ayurvedic animal health rooted in AIMIL Pharma heritage.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="ym-section mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <p className="text-xs font-semibold tracking-[0.18em] text-brand-soft uppercase">
        About AIMILVETS
      </p>
      <h1 className="font-display mt-3 text-4xl font-semibold tracking-tight text-brand-deep">
        Heritage care for modern animals
      </h1>
      <p className="mt-6 text-base leading-relaxed text-muted">
        AIMILVETS brings AIMIL Pharma&apos;s Ayurvedic expertise to pets,
        livestock and poultry. Our formulations support immunity, digestion,
        joints, skin & coat, liver and more — crafted for everyday animal
        wellness.
      </p>
      <div
        id="awards"
        className="mt-10 rounded-2xl border border-line bg-surface p-6"
      >
        <h2 className="font-display text-xl font-semibold text-brand-deep">
          Awards & recognition
        </h2>
        <p className="mt-2 text-sm text-muted">
          Dummy placeholder — add real awards from AIMIL / AIMIL VET here.
        </p>
      </div>
      <div
        id="brands"
        className="mt-6 rounded-2xl border border-line bg-surface p-6"
      >
        <h2 className="font-display text-xl font-semibold text-brand-deep">
          Our brands
        </h2>
        <p className="mt-2 text-sm text-muted">
          {aimilContact.parentBrand} · AIMIL VET · AIMILVETS
        </p>
      </div>
    </div>
  );
}
