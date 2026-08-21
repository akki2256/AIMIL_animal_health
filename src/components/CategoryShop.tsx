import Link from "next/link";
import { Bird, Gift, PawPrint, Tractor } from "lucide-react";
import { shopCategories } from "@/lib/products";

const categoryIcons = {
  "Shop Pet Wellness": PawPrint,
  "Shop Livestock": Tractor,
  "Shop Poultry": Bird,
  "Shop Combos": Gift,
} as const;

export function CategoryShop() {
  return (
    <section className="border-b border-line bg-surface-soft/70">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="flex flex-wrap justify-center gap-3 md:gap-4">
          {shopCategories.map((cat) => {
            const Icon = categoryIcons[cat.label];
            return (
              <Link
                key={cat.label}
                href={cat.href}
                className="ym-touch-target group relative flex w-[calc(50%-0.4rem)] max-w-[240px] min-w-[148px] flex-col items-center justify-center overflow-hidden rounded-2xl border border-line bg-white px-4 py-5 text-center shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-[0_10px_28px_rgba(45,72,32,0.1)] sm:w-[calc(50%-0.5rem)] md:w-[calc(25%-0.75rem)] md:max-w-none"
              >
                <span
                  className="absolute inset-x-0 top-0 h-1 origin-left scale-x-100 bg-gradient-to-r from-brand to-sage transition group-hover:from-accent group-hover:to-brand"
                  aria-hidden
                />
                <span className="mb-2.5 flex size-11 items-center justify-center rounded-full bg-sage/55 text-brand-deep ring-1 ring-brand/10 transition group-hover:bg-brand group-hover:text-white group-hover:ring-brand/20 sm:size-12">
                  <Icon
                    className="size-5 sm:size-[1.35rem]"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                </span>
                <span className="text-[13px] leading-snug font-extrabold tracking-tight text-brand-deep sm:text-sm">
                  {cat.label}
                </span>
                <span className="mt-1 text-[11px] font-medium text-muted sm:text-xs">
                  {cat.hint}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
