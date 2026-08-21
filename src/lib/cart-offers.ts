export const FREE_SHIPPING_THRESHOLD = 499;

export const cartOfferTiers = [
  { amount: 2000, discountPercent: 10 },
  { amount: 2500, discountPercent: 15 },
  { amount: 3000, discountPercent: 20 },
] as const;

export const cartAddOns = [
  {
    id: "addon-furpaw",
    name: "Furpaw Pet Oral Liquid 200ml",
    price: 513,
    originalPrice: 580,
    tone: "#6B3A4A",
  },
  {
    id: "addon-zymnet",
    name: "Zymnet Plus Pet Drops 60ml",
    price: 275,
    originalPrice: 320,
    tone: "#6B5A2F",
  },
] as const;

export function amountToNextTier(subtotal: number) {
  const next = cartOfferTiers.find((t) => subtotal < t.amount);
  if (!next) return null;
  return {
    remaining: next.amount - subtotal,
    discountPercent: next.discountPercent,
    target: next.amount,
  };
}

export function unlockedDiscountPercent(subtotal: number) {
  let unlocked = 0;
  for (const tier of cartOfferTiers) {
    if (subtotal >= tier.amount) unlocked = tier.discountPercent;
  }
  return unlocked;
}
