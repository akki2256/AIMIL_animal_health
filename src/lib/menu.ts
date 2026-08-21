export const menuPrimary = [
  { label: "All Products", href: "/#products" },
  { label: "Derma & Coat Care", href: "/#pets" },
  { label: "Digestive Care", href: "/#pets" },
  { label: "Kidney Care", href: "/#pets" },
  { label: "Liver Care", href: "/#pets" },
] as const;

export const menuSecondary = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
  { label: "Terms And Condition", href: "/#terms" },
  { label: "Privacy Policy", href: "/#privacy" },
  { label: "Track Order", href: "/#track" },
] as const;

export const menuSocial = [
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
] as const;

/** Category card copy (home / catalog sections — not used in side menu) */
export const careCategories = [
  {
    label: "Derma & Coat Care",
    href: "/#pets",
    color: "#8B5A2B",
    description:
      "Skin & coat care products are perfectly developed from traditional Ayurvedic Skin healing herbs to treat various skin & coat conditions.",
  },
  {
    label: "Digestive Care",
    href: "/#pets",
    color: "#3D6B3A",
    description:
      "Products for pets takes a holistic Approach to perfect digestive wellness.",
  },
  {
    label: "Kidney Care",
    href: "/#pets",
    color: "#C4A35A",
    description:
      "Products for pets provide an easy & natural way to keep Kidney function healthy and in order.",
  },
  {
    label: "Liver Care",
    href: "/#pets",
    color: "#C2185B",
    description:
      "Products are formulated to support natural & healthy detoxification and healthy liver functioning.",
  },
] as const;
