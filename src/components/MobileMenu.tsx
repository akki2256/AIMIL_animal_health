"use client";

import { X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { menuPrimary, menuSecondary, menuSocial } from "@/lib/menu";

function FacebookIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M22 12.07C22 6.48 17.52 2 11.93 2S1.86 6.48 1.86 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.02H7.9v-2.91h2.4V9.84c0-2.37 1.41-3.68 3.57-3.68 1.03 0 2.12.18 2.12.18v2.33h-1.2c-1.18 0-1.55.73-1.55 1.48v1.78h2.64l-.42 2.91h-2.22V22c4.78-.75 8.44-4.91 8.44-9.93z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm11 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-5.8zM9.75 15.5v-7l6.2 3.5-6.2 3.5z" />
    </svg>
  );
}

const socialIcons = {
  Facebook: FacebookIcon,
  Instagram: InstagramIcon,
  YouTube: YoutubeIcon,
} as const;

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100]" role="dialog" aria-modal="true" aria-label="Site menu">
      {/* Dimmed backdrop — Ayuvya pattern */}
      <button
        type="button"
        className="absolute inset-0 bg-black/45"
        aria-label="Close menu"
        onClick={onClose}
      />

      {/* Left drawer panel (~28% on desktop, wider on phone) */}
      <aside className="absolute inset-y-0 left-0 flex w-[min(100%,20rem)] flex-col bg-white shadow-2xl sm:w-[min(100%,22rem)] lg:w-[28vw] lg:max-w-sm">
        <div className="flex shrink-0 items-center justify-between px-5 pt-5 pb-1">
          <Link
            href="/"
            onClick={onClose}
            className="inline-flex items-center"
            aria-label="AIMIL Animal Health"
          >
            <Image
              src="/logo/aimil-animal-health-landing.webp"
              alt="AIMIL Animal Health"
              width={84}
              height={126}
              className="h-[5.25rem] w-auto object-contain"
            />
          </Link>
          <button
            type="button"
            className="ym-touch-target inline-flex items-center justify-center text-black"
            aria-label="Close menu"
            onClick={onClose}
          >
            <X size={24} strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto px-5 pt-8 pb-6">
          <nav className="flex flex-col gap-5" aria-label="Primary">
            {menuPrimary.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="text-[1.35rem] leading-none font-bold tracking-tight text-black sm:text-[1.45rem]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <nav className="mt-9 flex flex-col gap-3.5" aria-label="Secondary">
            {menuSecondary.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="text-[0.95rem] leading-none text-black/85"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto flex items-center gap-5 pt-10">
            {menuSocial.map((item) => {
              const Icon = socialIcons[item.label];
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ym-touch-target inline-flex items-center justify-center text-black"
                  aria-label={item.label}
                >
                  <Icon />
                </a>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
}
