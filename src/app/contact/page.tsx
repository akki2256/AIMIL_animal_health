import { pageMetadata } from "@/lib/seo";
import { aimilContact } from "@/lib/aimil-contact";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact AIMILVETS for product support and wholesale enquiries.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="ym-section mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
      <h1 className="font-display text-4xl font-semibold tracking-tight text-brand-deep">
        Contact Us
      </h1>
      <p className="mt-4 text-muted">
        Reach the AIMILVETS care team — sample contact page for the first
        storefront build.
      </p>

      <div className="mt-10 space-y-3 rounded-2xl border border-line bg-surface p-6 text-sm">
        <p className="font-semibold text-foreground">{aimilContact.legalName}</p>
        {aimilContact.addressLines.map((line) => (
          <p key={line} className="text-muted">
            {line}
          </p>
        ))}
        <p>
          <a href={aimilContact.phoneHref} className="font-medium text-brand">
            {aimilContact.phoneDisplay}
          </a>
        </p>
        <p>
          <a
            href={`mailto:${aimilContact.email}`}
            className="font-medium text-brand"
          >
            {aimilContact.email}
          </a>
        </p>
        <p className="text-muted">{aimilContact.hours}</p>
      </div>
    </div>
  );
}
