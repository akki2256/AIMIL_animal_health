"use client";

import { useState } from "react";
import Link from "next/link";
import { getProductsByTab, type Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";

const tabs: { id: Product["tab"]; label: string }[] = [
  { id: "bestsellers", label: "Best Sellers" },
  { id: "new", label: "New Launches" },
  { id: "combos", label: "Popular Combos" },
];

export function ProductTabs() {
  const [active, setActive] = useState<Product["tab"]>("bestsellers");
  const items = getProductsByTab(active);

  return (
    <section id="products" className="ym-section mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div id="pets" className="mx-auto max-w-3xl text-center">
        <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl md:text-4xl">
          High-Quality Ingredients. Honest Formulations.
        </h2>
      </div>

      <div className="ym-scroll-x mt-8 justify-center gap-2 sm:flex sm:flex-wrap sm:overflow-visible">
        {tabs.map((tab) => {
          const selected = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              className={`ym-chip ym-touch-target rounded-full px-5 text-sm font-bold transition ${
                selected
                  ? "bg-brand text-white"
                  : "border border-line bg-white text-foreground hover:border-brand"
              }`}
              onClick={() => setActive(tab.id)}
              aria-pressed={selected}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 min-[380px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-10 text-center">
        <Link
          href="/#products"
          className="ym-btn ym-touch-target inline-flex items-center justify-center rounded-md bg-cta px-8 text-sm font-bold text-white"
        >
          Shop All Products
        </Link>
      </div>
    </section>
  );
}
