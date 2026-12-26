import { Quote } from "lucide-react";
import { garageConfig } from "@/config/garage.config";
import { StarRating } from "./StarRating";
import { formatFrDate } from "@/lib/utils";

export function Reviews() {
  const { reviews } = garageConfig;

  return (
    <section id="avis" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            className="text-3xl font-bold tracking-tight sm:text-4xl"
            style={{ color: garageConfig.branding.secondary }}
          >
            Ce que disent nos clients
          </h2>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <StarRating rating={reviews.average} size={22} />
            <span className="text-base font-semibold text-slate-800">
              {reviews.average.toFixed(1)}/5
            </span>
            <span className="text-base text-slate-500">
              · {reviews.count} avis Google
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {reviews.list.map((review, i) => (
            <article
              key={`${review.author}-${i}`}
              className="relative flex flex-col rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <Quote
                size={20}
                className="absolute right-4 top-4 text-slate-200"
                aria-hidden
              />
              <StarRating rating={review.rating} size={16} />
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-700">
                "{review.comment}"
              </p>
              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-sm font-semibold text-slate-800">
                  {review.author}
                </p>
                <p className="text-xs text-slate-500">
                  {formatFrDate(review.date)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}