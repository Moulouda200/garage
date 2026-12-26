import { Star } from "lucide-react";

type Props = {
  rating: number;
  size?: number;
  className?: string;
};

export function StarRating({ rating, size = 16, className = "" }: Props) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.25 && rating - full < 0.75;
  const rounded = rating - full >= 0.75 ? full + 1 : full;

  return (
    <div
      className={`flex items-center gap-0.5 ${className}`}
      aria-label={`Note : ${rating} sur 5`}
    >
      {Array.from({ length: 5 }).map((_, i) => {
        const isFull = i < rounded;
        const isHalf = !isFull && hasHalf && i === full;
        return (
          <Star
            key={i}
            size={size}
            className={
              isFull
                ? "fill-yellow-400 text-yellow-400"
                : isHalf
                  ? "fill-yellow-400/50 text-yellow-400"
                  : "text-slate-300"
            }
          />
        );
      })}
    </div>
  );
}