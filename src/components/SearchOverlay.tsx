"use client";

import { Search, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { formatInr, searchProducts } from "@/lib/products";

type SearchOverlayProps = {
  open: boolean;
  onClose: () => void;
};

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => searchProducts(query), [query]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[110] flex flex-col bg-black/45"
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
    >
      <button
        type="button"
        className="absolute inset-0"
        aria-label="Close search"
        onClick={onClose}
      />

      <div className="relative z-10 mx-auto mt-0 w-full max-w-2xl bg-white shadow-xl sm:mt-16 sm:rounded-xl">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Search size={20} className="shrink-0 text-muted" aria-hidden />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products, e.g. liver, flexi paw…"
            className="ym-touch-target min-w-0 flex-1 border-0 bg-transparent text-base outline-none placeholder:text-muted"
            aria-label="Search"
          />
          <button
            type="button"
            className="ym-touch-target inline-flex items-center justify-center text-foreground"
            aria-label="Close search"
            onClick={onClose}
          >
            <X size={22} />
          </button>
        </div>

        <div className="max-h-[min(70vh,28rem)] overflow-y-auto">
          {!query.trim() ? (
            <p className="px-4 py-8 text-center text-sm text-muted">
              Type to search AIMIL pet, livestock & poultry products.
            </p>
          ) : results.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-muted">
              No products found for &ldquo;{query.trim()}&rdquo;.
            </p>
          ) : (
            <ul className="divide-y divide-line">
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/#product-${product.slug}`}
                    onClick={onClose}
                    className="flex items-center gap-3 px-4 py-3 transition hover:bg-surface-soft"
                  >
                    <span className="relative h-12 w-10 shrink-0 overflow-hidden rounded-md bg-surface-soft">
                      {product.image ? (
                        <Image
                          src={product.image}
                          alt=""
                          fill
                          sizes="40px"
                          className="object-contain p-0.5"
                        />
                      ) : (
                        <span
                          className="block h-full w-full"
                          style={{
                            background: `linear-gradient(180deg, ${product.tone}88, ${product.tone})`,
                          }}
                          aria-hidden
                        />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-foreground">
                        {product.name}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted">
                        {product.concern}
                      </span>
                    </span>
                    <span className="shrink-0 text-sm font-extrabold">
                      {formatInr(product.price)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
