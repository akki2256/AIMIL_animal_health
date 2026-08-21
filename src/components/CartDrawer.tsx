"use client";

import { Gift, Minus, Plus, Sparkles, Trash2, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import {
  amountToNextTier,
  cartAddOns,
  cartOfferTiers,
  FREE_SHIPPING_THRESHOLD,
} from "@/lib/cart-offers";
import { formatInr, products, type Product } from "@/lib/products";
import { useCart } from "./CartProvider";

function productFromAddOn(id: string): Product | undefined {
  const map: Record<string, string> = {
    "addon-furpaw": "furpaw",
    "addon-zymnet": "zymnet-plus",
  };
  return products.find((p) => p.id === map[id]);
}

export function CartDrawer() {
  const {
    isOpen,
    closeCart,
    items,
    itemCount,
    subtotal,
    discountAmount,
    total,
    addItem,
    removeItem,
    setQuantity,
  } = useCart();

  const [addonSeconds, setAddonSeconds] = useState(67 * 60 + 39);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || items.length === 0) return;
    const id = window.setInterval(() => {
      setAddonSeconds((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [isOpen, items.length]);

  if (!isOpen) return null;

  const nextTier = amountToNextTier(subtotal);
  const progress = Math.min(100, (subtotal / cartOfferTiers[2].amount) * 100);
  const h = Math.floor(addonSeconds / 3600);
  const m = Math.floor((addonSeconds % 3600) / 60);
  const s = addonSeconds % 60;
  const timerLabel = `${h}h:${String(m).padStart(2, "0")}m:${String(s).padStart(2, "0")}s`;

  return (
    <div className="fixed inset-0 z-[120]" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <button
        type="button"
        className="absolute inset-0 bg-black/45"
        aria-label="Close cart"
        onClick={closeCart}
      />

      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="bg-brand px-4 py-2 text-center text-[11px] font-semibold text-white sm:text-xs">
          Free shipping on all prepaid orders above {formatInr(FREE_SHIPPING_THRESHOLD)}!
        </div>

        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <h2 className="text-base font-extrabold text-foreground">
            Your Shopping Cart ({itemCount})
          </h2>
          <button
            type="button"
            className="ym-touch-target inline-flex items-center justify-center"
            aria-label="Close cart"
            onClick={closeCart}
          >
            <X size={22} />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <p className="text-lg font-bold text-foreground">Your cart is empty</p>
            <p className="max-w-xs text-sm text-muted">
              Add Ayurvedic pet, livestock or poultry formulas to get started.
            </p>
            <button
              type="button"
              onClick={closeCart}
              className="ym-btn ym-touch-target mt-2 rounded-full bg-brand px-6 text-sm font-bold text-white"
            >
              Continue shopping
            </button>
          </div>
        ) : (
          <>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <div className="border-b border-line px-4 py-4">
                <div className="flex items-center gap-2 rounded-full bg-surface-soft px-3 py-2 text-xs text-foreground">
                  <Sparkles size={14} className="shrink-0 text-brand" />
                  {nextTier ? (
                    <p>
                      Add products worth{" "}
                      <strong>{formatInr(nextTier.remaining)}</strong> to unlock{" "}
                      <strong>{nextTier.discountPercent}% OFF*</strong>
                    </p>
                  ) : (
                    <p>
                      You unlocked <strong>20% OFF*</strong> — great savings!
                    </p>
                  )}
                </div>

                <div className="relative mt-5 px-1">
                  <div className="h-1.5 overflow-hidden rounded-full bg-line">
                    <div
                      className="h-full rounded-full bg-brand transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <div className="mt-3 flex justify-between">
                    {cartOfferTiers.map((tier) => {
                      const unlocked = subtotal >= tier.amount;
                      return (
                        <div
                          key={tier.amount}
                          className="flex flex-col items-center gap-1"
                        >
                          <Gift
                            size={18}
                            className={unlocked ? "text-brand" : "text-muted"}
                          />
                          <span className="text-[10px] font-semibold text-muted">
                            {formatInr(tier.amount)}
                          </span>
                          <span
                            className={`text-xs font-extrabold ${
                              unlocked ? "text-brand" : "text-foreground"
                            }`}
                          >
                            {tier.discountPercent}%
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <ul className="divide-y divide-line px-4">
                {items.map((line) => (
                  <li key={line.product.id} className="flex gap-3 py-4">
                    <div className="relative h-16 w-14 shrink-0 overflow-hidden rounded-md bg-surface-soft">
                      {line.product.image ? (
                        <Image
                          src={line.product.image}
                          alt={line.product.name}
                          fill
                          sizes="56px"
                          className="object-contain p-1"
                        />
                      ) : (
                        <div
                          className="h-full w-full"
                          style={{
                            background: `linear-gradient(180deg, ${line.product.tone}88, ${line.product.tone})`,
                          }}
                        />
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-2 text-sm font-semibold text-foreground">
                        {line.product.name}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center rounded-full border border-line">
                          <button
                            type="button"
                            className="ym-touch-target inline-flex w-9 items-center justify-center"
                            aria-label="Decrease quantity"
                            onClick={() =>
                              setQuantity(line.product.id, line.quantity - 1)
                            }
                          >
                            <Minus size={14} />
                          </button>
                          <span className="min-w-6 text-center text-sm font-bold">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            className="ym-touch-target inline-flex w-9 items-center justify-center"
                            aria-label="Increase quantity"
                            onClick={() =>
                              setQuantity(line.product.id, line.quantity + 1)
                            }
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <p className="text-sm font-extrabold">
                          {formatInr(line.product.price * line.quantity)}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="ym-touch-target self-start text-muted hover:text-foreground"
                      aria-label={`Remove ${line.product.name}`}
                      onClick={() => removeItem(line.product.id)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="border-t border-line px-4 py-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-extrabold">Select Add-ons</p>
                    <p className="text-xs text-muted">Limited Timer Offer!</p>
                  </div>
                  <span className="rounded-full bg-brand px-2.5 py-1 text-[10px] font-bold text-white tabular-nums">
                    {timerLabel}
                  </span>
                </div>
                <div className="ym-scroll-x mt-3 gap-3">
                  {cartAddOns.map((addon) => {
                    const product = productFromAddOn(addon.id);
                    const off = Math.round(
                      ((addon.originalPrice - addon.price) / addon.originalPrice) *
                        100,
                    );
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        disabled={!product}
                        onClick={() => product && addItem(product)}
                        className="flex w-[260px] shrink-0 items-center gap-3 rounded-xl border border-line bg-surface-soft p-2 text-left"
                      >
                        <div
                          className="h-14 w-12 shrink-0 rounded-md"
                          style={{
                            background: `linear-gradient(180deg, ${addon.tone}88, ${addon.tone})`,
                          }}
                        />
                        <div className="min-w-0">
                          <p className="line-clamp-2 text-xs font-semibold">
                            {addon.name}
                          </p>
                          <p className="mt-1 text-sm font-extrabold">
                            {formatInr(addon.price)}{" "}
                            <span className="text-[11px] font-normal text-muted line-through">
                              {formatInr(addon.originalPrice)}
                            </span>
                          </p>
                          <p className="text-[11px] font-bold text-brand">
                            ( FLAT {off}% OFF )
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="shrink-0 border-t border-line bg-white">
              <div className="bg-brand px-4 py-2 text-center text-[11px] font-semibold text-white">
                Get <strong>EXTRA DISCOUNT</strong> on Online Payment*
              </div>
              <div className="space-y-3 px-4 py-3">
                <div className="flex items-center justify-between text-xs text-muted">
                  <span>Order Summary</span>
                  {discountAmount > 0 ? (
                    <span className="text-brand">
                      −{formatInr(discountAmount)} unlocked
                    </span>
                  ) : null}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-extrabold tracking-wide uppercase">
                    Total
                  </span>
                  <span className="text-lg font-extrabold">{formatInr(total)}</span>
                </div>
                <button
                  type="button"
                  className="ym-btn ym-touch-target flex w-full items-center justify-center gap-2 rounded-md bg-brand text-sm font-extrabold tracking-wide text-white uppercase"
                >
                  Checkout →
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
