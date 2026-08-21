"use client";

import Link from "next/link";
import {
  discountPercent,
  formatInr,
  getProductRating,
  type Product,
} from "@/lib/products";
import { useCart } from "./CartProvider";
import { ProductImage } from "./ProductImage";
import { StarRating } from "./StarRating";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();
  const discount = discountPercent(product.price, product.originalPrice);
  const rating = getProductRating(product);

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white shadow-sm transition hover:shadow-md">
      <div className="relative bg-surface-soft p-3">
        <div className="absolute top-3 left-3 z-10 rounded bg-white/95 px-2 py-1 text-[9px] font-extrabold tracking-wide text-brand uppercase shadow-sm">
          Vet Trusted
        </div>
        {discount != null && (
          <div className="absolute top-3 right-3 z-10 rounded bg-promo px-2 py-1 text-[10px] font-extrabold text-promo-text">
            {discount}% OFF
          </div>
        )}
        <ProductImage
          product={product}
          className="h-48 rounded-lg sm:h-56"
          sizes="(max-width: 640px) 50vw, 25vw"
        />
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <StarRating rating={rating} reviews={product.reviews} />
        <h3 className="line-clamp-2 text-[15px] leading-snug font-bold text-foreground">
          <Link href={`/#product-${product.slug}`} className="hover:text-brand">
            {product.name}
          </Link>
        </h3>
        <p className="line-clamp-2 text-xs text-muted">{product.description}</p>

        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-foreground">
              {formatInr(product.price)}
            </span>
            {product.originalPrice ? (
              <span className="text-xs text-muted line-through">
                {formatInr(product.originalPrice)}
              </span>
            ) : null}
          </div>
        </div>

        <div className="mt-4 flex flex-col items-center gap-2">
          <Link
            href={`/#product-${product.slug}`}
            className="ym-btn ym-touch-target inline-flex w-full items-center justify-center rounded-full bg-brand px-4 text-sm font-bold text-white"
          >
            Shop Now
          </Link>
          <button
            type="button"
            onClick={() => addItem(product)}
            className="ym-touch-exempt text-sm font-semibold text-brand underline underline-offset-2"
          >
            + Quick Add
          </button>
        </div>
      </div>
    </article>
  );
}
