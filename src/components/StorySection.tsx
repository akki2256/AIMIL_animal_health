import { trustStats } from "@/lib/products";
import { AwardsCarousel } from "./AwardsSection";

export function StorySection() {
  return (
    <section className="ym-section border-y border-line bg-[#f5f3ec]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="overflow-hidden rounded-2xl border border-line/60 bg-[#faf8f2] px-5 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
          <AwardsCarousel />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {trustStats.map((stat) => (
            <div
              key={stat.label}
              className="grid grid-cols-[minmax(0,0.95fr)_minmax(0,1.15fr)] gap-3 rounded-2xl border border-line/50 bg-[#faf8f2] px-4 py-5 sm:gap-4 sm:px-5 sm:py-6"
            >
              <p className="font-display text-lg leading-snug font-semibold text-brand italic sm:text-xl">
                {stat.highlight}
              </p>
              <div>
                <p className="text-sm font-extrabold text-foreground sm:text-[15px]">
                  {stat.label}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted sm:text-[13px]">
                  {stat.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
