"use client";

import { Home, Package, ClipboardList, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/#products", label: "All Products", icon: Package },
  { href: "/#track", label: "Track Order", icon: ClipboardList },
  { href: "/contact", label: "Contact", icon: Phone },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      className="fixed z-40 flex items-center justify-around rounded-full border border-brand bg-sage/70 px-2 py-2 backdrop-blur-md"
      style={{
        left: "0.75rem",
        right: "0.75rem",
        bottom: "calc(0.75rem + var(--ym-safe-bottom))",
        boxShadow:
          "rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 2px 6px 2px",
      }}
      aria-label="Mobile navigation"
    >
      {items.map(({ href, label, icon: Icon }) => {
        const active = href === "/" && pathname === "/";
        return (
          <Link
            key={label}
            href={href}
            className="ym-touch-target flex flex-1 flex-col items-center justify-center gap-0.5 text-brand"
          >
            <Icon size={20} />
            <span
              className={`text-[10px] leading-none ${
                active
                  ? "border-b-2 border-brand font-extrabold"
                  : "font-semibold"
              }`}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
