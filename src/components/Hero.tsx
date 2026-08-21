"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { heroSlides } from "@/lib/hero-slides";

export function Hero() {
  const [index, setIndex] = useState<number | null>(null);

  useEffect(() => {
    setIndex(Math.floor(Math.random() * heroSlides.length));
  }, []);

  useEffect(() => {
    if (index === null) return;
    const id = window.setInterval(() => {
      setIndex((i) => ((i ?? 0) + 1) % heroSlides.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, [index === null]);

  if (index === null) {
    return (
      <section id="home" className="relative w-full overflow-hidden bg-surface-soft">
        <div className="aspect-[2000/700] w-full" aria-hidden />
      </section>
    );
  }

  const slide = heroSlides[index];
  const prev = () =>
    setIndex((i) => ((i ?? 0) - 1 + heroSlides.length) % heroSlides.length);
  const next = () =>
    setIndex((i) => ((i ?? 0) + 1) % heroSlides.length);

  return (
    <section id="home" className="relative w-full overflow-hidden bg-white">
      <div className="relative w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0.35 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="relative w-full"
          >
            <Link href={slide.href} className="block w-full">
              <Image
                src={slide.src}
                alt={slide.alt}
                width={2000}
                height={700}
                priority
                sizes="100vw"
                className="ym-media-fluid h-auto w-full"
              />
            </Link>
          </motion.div>
        </AnimatePresence>

        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="ym-touch-target absolute top-1/2 left-2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-foreground shadow sm:inline-flex lg:left-4"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="ym-touch-target absolute top-1/2 right-2 z-10 hidden -translate-y-1/2 items-center justify-center rounded-full bg-white/80 text-foreground shadow sm:inline-flex lg:right-4"
        >
          <ChevronRight size={22} />
        </button>

        <div className="absolute right-4 bottom-3 z-10 flex gap-1.5 sm:right-8 sm:bottom-5">
          {heroSlides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              className={`h-2 rounded-full transition-all ${
                i === index ? "w-6 bg-brand shadow" : "w-2 bg-brand/35"
              }`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
