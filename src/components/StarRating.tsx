import { Star } from "lucide-react";

type StarRatingProps = {
  rating: number;
  reviews: number;
  className?: string;
};

function formatReviewCount(reviews: number) {
  if (reviews >= 1000) {
    const k = reviews / 1000;
    return `${k % 1 === 0 ? k.toFixed(0) : k.toFixed(1)}K Reviews`;
  }
  return `${reviews.toLocaleString("en-IN")} Reviews`;
}

export function StarRating({ rating, reviews, className = "" }: StarRatingProps) {
  const clamped = Math.min(5, Math.max(0, rating));

  return (
    <div
      className={`flex flex-wrap items-center gap-1.5 ${className}`}
      aria-label={`${clamped} out of 5 stars, ${reviews} reviews`}
    >
      <div className="flex items-center gap-0.5 text-accent" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => {
          const fill = Math.min(1, Math.max(0, clamped - i));
          return (
            <span key={i} className="relative inline-flex h-3.5 w-3.5">
              <Star
                size={14}
                className="absolute inset-0 text-line"
                strokeWidth={1.5}
              />
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fill * 100}%` }}
              >
                <Star
                  size={14}
                  className="fill-accent text-accent"
                  strokeWidth={1.5}
                />
              </span>
            </span>
          );
        })}
      </div>
      <span className="text-xs font-semibold tabular-nums text-foreground">
        {clamped.toFixed(1)}
      </span>
      <span className="text-xs text-muted">{formatReviewCount(reviews)}</span>
    </div>
  );
}
