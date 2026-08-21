const items = [
  "Ancient Wisdom, Modern Formulations",
  "Crafted by Ayurvedic Veterinary Experts",
  "Made to Support Animal Wellness",
  "Trusted Care for Pets, Livestock & Poultry",
];

export function Marquee() {
  const row = [...items, ...items];

  return (
    <div className="overflow-hidden border-b border-line bg-white py-2.5">
      <div className="marquee-track flex w-max gap-8 whitespace-nowrap">
        {row.map((text, i) => (
          <span
            key={`${text}-${i}`}
            className="flex items-center gap-8 text-sm font-semibold tracking-wide text-foreground"
          >
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-brand" />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
