import Image from "next/image";
import { Star } from "lucide-react";
import { customerTestimonials } from "@/lib/testimonials";

export function TestimonialsSection() {
  return (
    <section
      id="reviews"
      className="ym-section border-t border-line bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mx-auto max-w-xl text-center">
          <p className="text-[10px] font-bold tracking-[0.14em] text-brand uppercase">
            Real stories
          </p>
          <h2 className="mt-2 text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
            What Our Customers Say
          </h2>
          <p className="mt-2 text-xs text-muted sm:text-sm">
            From pet parents to farm families — trusted care across cats, dogs,
            poultry and livestock.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-3 min-[520px]:grid-cols-2 lg:grid-cols-4 lg:gap-3.5">
          {customerTestimonials.map((item) => (
            <article
              key={item.id}
              className="flex h-full min-w-0 flex-col overflow-hidden rounded-xl border border-line bg-surface-soft"
            >
              <div className="relative aspect-[16/11] shrink-0 overflow-hidden bg-brand/10">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 520px) 100vw, (max-width: 1024px) 50vw, 220px"
                  className="object-cover object-center"
                />
              </div>
              <div className="flex flex-1 flex-col px-3 py-3.5">
                <div
                  className="flex shrink-0 items-center gap-0.5 text-accent"
                  aria-label={`${item.rating} out of 5 stars`}
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={11}
                      className={
                        i < Math.round(item.rating)
                          ? "fill-accent text-accent"
                          : "text-line"
                      }
                      strokeWidth={1.5}
                    />
                  ))}
                </div>
                <p className="mt-2 line-clamp-4 min-h-[5.5rem] text-[12px] leading-snug text-foreground/85 sm:min-h-[5.75rem] sm:text-[13px]">
                  “{item.quote}”
                </p>
                <div className="mt-auto border-t border-line pt-2.5">
                  <p className="truncate text-[13px] font-extrabold text-foreground">
                    {item.name}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-muted">
                    {item.animal} · {item.location}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
