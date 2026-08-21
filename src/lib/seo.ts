export const SITE_NAME = "AIMILVETS";
export const SITE_TAGLINE = "Ayurvedic Animal Health";
export const DEFAULT_DESCRIPTION =
  "Premium Ayurvedic wellness for pets, livestock & poultry. Keep your animals healthy and agile with AIMIL formulations.";
export const DEFAULT_KEYWORDS = [
  "AIMILVETS",
  "ayurvedic pet care",
  "herbal veterinary",
  "pet wellness",
  "livestock supplements",
  "poultry care",
];

export function absoluteUrl(path = "/") {
  const base = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
    /\/$/,
    "",
  );
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${base}${normalized}`;
}

type PageMetaInput = {
  title: string;
  description?: string;
  path?: string;
  imagePath?: string;
  noIndex?: boolean;
};

export function pageMetadata({
  title,
  description = DEFAULT_DESCRIPTION,
  path = "/",
  imagePath,
  noIndex = false,
}: PageMetaInput) {
  const url = absoluteUrl(path);
  const fullTitle = title === SITE_NAME ? title : `${title} | ${SITE_NAME}`;

  return {
    title: fullTitle,
    description,
    keywords: DEFAULT_KEYWORDS,
    alternates: { canonical: url },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: "website" as const,
      ...(imagePath ? { images: [{ url: absoluteUrl(imagePath) }] } : {}),
    },
    twitter: {
      card: "summary_large_image" as const,
      title: fullTitle,
      description,
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

export const rootMetadata = pageMetadata({
  title: `${SITE_NAME} — ${SITE_TAGLINE}`,
  path: "/",
});
