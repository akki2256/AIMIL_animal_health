"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Award, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { awards } from "@/lib/awards";

const VISIBLE = {
  mobile: 1,
  tablet: 2,
  desktop: 3,
} as const;

function useVisibleCount() {
  const [count, setCount] = useState<number>(VISIBLE.desktop);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      if (w < 640) setCount(VISIBLE.mobile);
      else if (w < 1024) setCount(VISIBLE.tablet);
      else setCount(VISIBLE.desktop);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return count;
}

export function AwardsCarousel() {
  const visible = useVisibleCount();
  const maxIndex = Math.max(0, awards.length - visible);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    setIndex((i) => Math.min(i, maxIndex));
  }, [maxIndex]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((i) => (i >= maxIndex ? 0 : i + 1));
    }, 5200);
    return () => window.clearInterval(id);
  }, [maxIndex]);

  const prev = () => setIndex((i) => (i <= 0 ? maxIndex : i - 1));
  const next = () => setIndex((i) => (i >= maxIndex ? 0 : i + 1));
  const slice = awards.slice(index, index + visible);

  return (
    <div id="awards">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-xl">
          <p className="text-[10px] font-bold tracking-[0.14em] text-brand uppercase">
            Milestones
          </p>
          <h2 className="mt-2 text-xl font-extrabold tracking-tight text-foreground sm:text-2xl lg:text-[1.75rem]">
            Awards & Recognition
          </h2>
          <p className="mt-2 text-xs text-muted sm:text-sm">
            Honours that mark AIMIL’s journey in animal health, poultry care,
            and Ayurvedic excellence.
          </p>
        </div>
        <div className="flex items-center gap-2 self-end sm:self-auto">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous awards"
            className="ym-touch-target inline-flex size-10 items-center justify-center rounded-full border border-line bg-white text-foreground shadow-sm transition hover:border-brand/40 hover:text-brand"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next awards"
            className="ym-touch-target inline-flex size-10 items-center justify-center rounded-full border border-line bg-white text-foreground shadow-sm transition hover:border-brand/40 hover:text-brand"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div className="mt-6 overflow-hidden sm:mt-8">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${index}-${visible}`}
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -28 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4"
          >
            {slice.map((award) => (
              <article
                key={award.id}
                className="relative flex h-full min-h-[220px] flex-col overflow-hidden rounded-2xl border border-line bg-white p-5 shadow-[0_8px_24px_rgba(45,72,32,0.06)] sm:min-h-[240px] sm:p-5"
              >
                <div
                  className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-sage to-promo"
                  aria-hidden
                />
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-sage/60 text-brand-deep ring-1 ring-brand/10">
                    <Award size={18} strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="rounded-md bg-promo px-2.5 py-1 text-[11px] font-extrabold tracking-wide text-promo-text tabular-nums">
                    {award.year}
                  </span>
                </div>
                <h3 className="mt-4 text-[15px] leading-snug font-extrabold text-foreground sm:text-base">
                  {award.title}
                </h3>
                <p className="mt-2.5 flex-1 text-[12px] leading-relaxed text-muted sm:text-[13px]">
                  {award.summary}
                </p>
                {award.detail ? (
                  <p className="mt-4 border-t border-line pt-3 text-[11px] font-semibold tracking-wide text-brand uppercase">
                    {award.detail}
                  </p>
                ) : (
                  <div
                    className="mt-4 border-t border-transparent pt-3"
                    aria-hidden
                  />
                )}
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-5 flex justify-center gap-1.5 sm:mt-6">
        {Array.from({ length: maxIndex + 1 }).map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to awards slide ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-6 bg-brand" : "w-2 bg-brand/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
}

/** Standalone page section wrapper (optional reuse). */
export function AwardsSection() {
  return (
    <section className="ym-section border-t border-line bg-surface-soft">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <AwardsCarousel />
      </div>
    </section>
  );
}
