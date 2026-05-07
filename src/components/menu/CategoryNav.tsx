import { useEffect, useRef } from "react";
import type { MenuCategory } from "@/data/menu";

type Props = {
  categories: MenuCategory[];
  active: string;
  onSelect: (id: string) => void;
};

export function CategoryNav({ categories, active, onSelect }: Props) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const el = refs.current[active];
    if (el) el.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }, [active]);

  return (
    <nav className="no-scrollbar overflow-x-auto">
      <div className="flex gap-1 px-4 sm:px-6 py-2 min-w-max mx-auto max-w-5xl">
        {categories.map((c) => {
          const isActive = c.id === active;
          return (
            <button
              key={c.id}
              ref={(el) => {
                refs.current[c.id] = el;
              }}
              onClick={() => onSelect(c.id)}
              className="relative px-4 py-2.5 text-sm font-medium tracking-wide transition-colors"
            >
              <span className={isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"}>
                {c.label}
              </span>
              <span
                className={`absolute left-3 right-3 -bottom-0.5 h-[2px] rounded-full bg-accent-warm transition-all duration-300 ${
                  isActive ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
                }`}
              />
            </button>
          );
        })}
      </div>
    </nav>
  );
}
