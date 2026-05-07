import { useEffect, useRef, useState } from "react";
import { menu, restaurant } from "@/data/menu";
import { CategoryNav } from "./CategoryNav";
import { MenuItemCard } from "./MenuItemCard";

export function Menu() {
  const [active, setActive] = useState(menu[0].id);
  const [scrolled, setScrolled] = useState(false);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const isClickScrolling = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickScrolling.current) return;
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive((visible[0].target as HTMLElement).id);
      },
      { rootMargin: "-180px 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelect = (id: string) => {
    setActive(id);
    isClickScrolling.current = true;
    const el = sectionRefs.current[id];
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 140;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
    window.setTimeout(() => {
      isClickScrolling.current = false;
    }, 800);
  };

  return (
    <div className="min-h-screen bg-background">
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/85 backdrop-blur-xl shadow-[0_4px_24px_-12px_rgba(0,0,0,0.15)]"
            : "bg-background"
        }`}
      >
        <div className="mx-auto max-w-5xl px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent-warm font-display text-xl font-bold text-accent-warm-foreground">
              M
            </div>
            <div>
              <h1 className="font-display text-xl sm:text-2xl font-semibold text-foreground leading-none">
                {restaurant.name}
              </h1>
              <p className="mt-1 text-[11px] sm:text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {restaurant.tagline}
              </p>
            </div>
          </div>
          <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1.5 text-xs font-medium text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Open · 8am – 11pm
          </span>
        </div>
        <div className="border-t border-border/40">
          <CategoryNav categories={menu} active={active} onSelect={handleSelect} />
        </div>
      </header>

      <section className="mx-auto max-w-5xl px-4 sm:px-6 pt-10 pb-6 text-center animate-menu-fade">
        <p className="text-xs uppercase tracking-[0.3em] text-accent-warm font-semibold">Menu</p>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-foreground leading-[1.05]">
          A taste of the season
        </h2>
        <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-muted-foreground leading-relaxed">
          Crafted daily with locally sourced ingredients. Browse the menu by category — every dish tells a story.
        </p>
      </section>

      <main className="mx-auto max-w-5xl px-4 sm:px-6 pb-24">
        {menu.map((cat) => (
          <section
            key={cat.id}
            id={cat.id}
            ref={(el) => {
              sectionRefs.current[cat.id] = el;
            }}
            className="scroll-mt-36 pt-10"
          >
            <div className="mb-5 flex items-end justify-between">
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
                {cat.label}
              </h3>
              <div className="ml-4 mb-2 h-px flex-1 bg-gradient-to-r from-border to-transparent" />
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                {cat.items.length} items
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {cat.items.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
          </section>
        ))}

        <footer className="mt-20 pt-10 border-t border-border/40 text-center">
          <p className="font-display text-lg text-foreground">{restaurant.name}</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Prices in USD · Please inform staff of any allergies
          </p>
        </footer>
      </main>
    </div>
  );
}
