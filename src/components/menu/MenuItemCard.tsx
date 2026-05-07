import { useState } from "react";
import type { MenuItem } from "@/data/menu";
import { UtensilsCrossed, Sparkles, Flame } from "lucide-react";

export function MenuItemCard({ item }: { item: MenuItem }) {
  const [loaded, setLoaded] = useState(false);
  const discountPct =
    item.originalPrice && item.originalPrice > item.price
      ? Math.round(((item.originalPrice - item.price) / item.originalPrice) * 100)
      : 0;

  return (
    <article className="group relative flex gap-4 sm:gap-5 rounded-2xl bg-card p-3 sm:p-4 transition-all duration-300 hover:shadow-[0_10px_40px_-15px_rgba(0,0,0,0.15)] hover:-translate-y-0.5 active:scale-[0.99] border border-border/40">
      {item.isNew && (
        <span className="absolute -top-2 -right-2 z-10 inline-flex items-center gap-1 rounded-full bg-accent-warm px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-accent-warm-foreground shadow-lg">
          <Sparkles className="h-3 w-3" /> New
        </span>
      )}
      {discountPct > 0 && (
        <span className="absolute -top-2 -right-2 z-10 inline-flex items-center gap-1 rounded-full bg-rose-600 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-lg">
          <Flame className="h-3 w-3" /> -{discountPct}%
        </span>
      )}

      <div className="relative shrink-0 h-24 w-24 sm:h-28 sm:w-28 overflow-hidden rounded-xl bg-muted">
        {item.image ? (
          <>
            {!loaded && (
              <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-muted to-secondary" />
            )}
            <img
              src={item.image}
              alt={item.name}
              loading="lazy"
              width={400}
              height={400}
              onLoad={() => setLoaded(true)}
              className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 ${loaded ? "animate-img-in" : "opacity-0"}`}
            />
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-secondary to-accent">
            <UtensilsCrossed className="h-8 w-8 text-muted-foreground/60" />
          </div>
        )}
        {item.tag && !item.isNew && (
          <span className="absolute left-1.5 top-1.5 rounded-full bg-accent-warm px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-warm-foreground shadow-md">
            {item.tag}
          </span>
        )}
      </div>

      <div className="flex flex-1 min-w-0 flex-col justify-center">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg sm:text-xl font-semibold text-foreground leading-tight truncate">
            {item.name}
          </h3>
          <div className="flex items-baseline gap-2 whitespace-nowrap">
            {item.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">
                ${item.originalPrice.toFixed(2)}
              </span>
            )}
            <span className={`font-display text-base sm:text-lg font-semibold ${discountPct > 0 ? "text-rose-600" : "text-accent-warm"}`}>
              ${item.price.toFixed(2)}
            </span>
          </div>
        </div>
        {item.description && (
          <p className="mt-1 text-sm text-muted-foreground leading-relaxed line-clamp-2">
            {item.description}
          </p>
        )}
      </div>
    </article>
  );
}
