import { absoluteUrl, SITE_NAME, DEFAULT_DESCRIPTION } from "./seo";
import { aimilContact } from "./aimil-contact";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    legalName: aimilContact.legalName,
    url: absoluteUrl("/"),
    email: aimilContact.email,
    telephone: aimilContact.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: aimilContact.addressLines[0],
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      postalCode: "110008",
      addressCountry: "IN",
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: absoluteUrl("/"),
    description: DEFAULT_DESCRIPTION,
    potentialAction: {
      "@type": "SearchAction",
      target: `${absoluteUrl("/products")}?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Store",
    name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    url: absoluteUrl("/"),
    telephone: aimilContact.phoneDisplay,
    email: aimilContact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${aimilContact.addressLines[0]}, ${aimilContact.addressLines[1]}`,
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      postalCode: "110008",
      addressCountry: "IN",
    },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
