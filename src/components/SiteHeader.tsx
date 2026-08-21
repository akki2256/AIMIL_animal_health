"use client";

import { Menu, Search, ShoppingBag, User } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { SearchOverlay } from "./SearchOverlay";

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { openCart, itemCount } = useCart();

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-md">
        <nav className="mx-auto grid max-w-7xl grid-cols-3 items-center px-3 py-2 sm:px-6 lg:px-10">
          <div className="flex items-center gap-3 justify-self-start sm:gap-4">
            <button
              type="button"
              className="ym-touch-target inline-flex items-center justify-center text-foreground"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={20} />
            </button>
            <button
              type="button"
              className="ym-touch-target inline-flex items-center justify-center text-muted"
              aria-label="Search products"
              onClick={() => setSearchOpen(true)}
            >
              <Search size={20} />
            </button>
          </div>

          <Logo className="justify-self-center" height={44} priority />

          <div className="flex items-center gap-2 justify-self-end sm:gap-3">
            <button
              type="button"
              onClick={openCart}
              className="ym-touch-target relative inline-flex items-center justify-center text-foreground"
              aria-label={`Cart, ${itemCount} items`}
            >
              <ShoppingBag size={20} />
              <span className="absolute -top-0.5 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-cta px-1 text-[10px] font-medium text-white">
                {itemCount}
              </span>
            </button>
            <Link
              href="/login"
              className="ym-touch-target inline-flex items-center justify-center text-foreground"
              aria-label="Login"
            >
              <User size={22} />
            </Link>
          </div>
        </nav>

        <div className="w-full overflow-hidden bg-promo px-2 py-1.5 text-center text-promo-text sm:py-2">
          <p className="animate-fade-up text-[11px] font-medium uppercase sm:text-sm md:text-base">
            Get <strong>extra discount</strong> on online payment*
          </p>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
