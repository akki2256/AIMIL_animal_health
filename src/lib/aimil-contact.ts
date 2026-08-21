export const aimilContact = {
  brand: "AIMILVETS",
  legalName: "Shree Ashtavinayak Enterprises",
  parentBrand: "AIMIL Pharma",
  phoneDisplay: "9211283434",
  phoneHref: "tel:+919211283434",
  phoneAlt: "+011-66410034",
  email: "support@aimilvets.life",
  addressLines: [
    "2979/4A, 1st Floor, Ranjit Nagar",
    "Near HPK Library",
    "New Delhi, Delhi 110008",
  ],
  social: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/aimil_animalhealth/",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/share/1LoXQCyuGY/",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/@aimilvetslife",
    },
  ] as const,
  hours: "Mon–Sat · 10:00 AM – 6:00 PM IST",
} as const;

export const navItems = [
  { label: "Home", href: "/" },
  { label: "All Products", href: "/#products" },
  { label: "Pets Health", href: "/#pets" },
  { label: "Track Order", href: "/#track" },
] as const;

export const footerLinks = {
  categories: [
    { label: "Pet Wellness", href: "/#pets" },
    { label: "Livestock", href: "/#products" },
    { label: "Poultry Care", href: "/#products" },
    { label: "Combos", href: "/#combos" },
  ],
  customer: [
    { label: "Contact Us", href: "/contact" },
    { label: "FAQs", href: "/#faq" },
    { label: "Track Order", href: "/#track" },
    { label: "Wishlist", href: "/#wishlist" },
  ],
  legal: [
    { label: "Terms & Conditions", href: "/#terms" },
    { label: "Shipping Policy", href: "/#shipping" },
    { label: "Privacy Policy", href: "/#privacy" },
    { label: "Return & Refund", href: "/#returns" },
  ],
  about: [
    { label: "About Us", href: "/about" },
    { label: "AIMIL Pharma", href: "/about" },
    { label: "Awards", href: "/about#awards" },
    { label: "Our Brands", href: "/about#brands" },
  ],
} as const;

export const disclaimer =
  "The products offered on this website are not intended to diagnose, treat, cure, or prevent any disease in animals. Results shared are illustrative and may not be typical. Always consult a qualified veterinarian before using our products, especially if your animal has existing health conditions or allergies, and review the ingredient list carefully. Information on this website is not a substitute for professional veterinary advice.";
