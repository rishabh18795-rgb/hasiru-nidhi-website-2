"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";

import { cn } from "@/lib/utils";

export interface CategoryItem {
  slug: string;
  name: string;
  description: string;
  image: string;
  href: string;
}

/**
 * Horizontally scrollable stay categories on Explore Stays. Each card is a real link to the same page with that category filter applied, so it
 * works without JavaScript and with swipe; the arrow buttons are an extra for mouse users. The selected card is scrolled into view.
 */
export function CategoryScroller({ items, selected }: { items: CategoryItem[]; selected: string }) {
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = track.current;
    const active = el?.querySelector<HTMLElement>('[aria-current="true"]')?.parentElement;
    // Only the strip itself is moved: scrollIntoView would also scroll the page.
    if (el && active) el.scrollLeft = active.offsetLeft - el.offsetLeft - 8;
  }, [selected]);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? el.clientWidth) + 16), behavior: "smooth" });
  };

  return (
    <div>
      <ul
        ref={track}
        aria-label="Stay categories"
        className="relative -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-1 px-1 py-1 [scrollbar-width:thin]"
      >
        {items.map((c) => {
          const active = c.slug === selected;
          return (
            <li key={c.slug} className="w-[72%] shrink-0 snap-start sm:w-[38%] lg:w-[23.5%]">
              <Link
                href={c.href}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "group relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-3xl focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-sand-300",
                  active && "ring-4 ring-forest-700 ring-inset",
                )}
              >
                <Image src={c.image} alt="" fill sizes="(min-width: 1024px) 24vw, (min-width: 640px) 40vw, 75vw" className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" />
                <span className="absolute inset-0 bg-gradient-to-t from-forest-950/95 via-forest-950/55 to-forest-950/5" aria-hidden="true" />
                {active ? (
                  <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-cream px-3 py-1 text-xs font-medium text-forest-950">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" /> Selected
                  </span>
                ) : null}
                <span className="relative p-4">
                  <span className="block font-display text-lg text-cream">{c.name}</span>
                  <span className="mt-1 line-clamp-2 block text-xs leading-relaxed text-cream/85">{c.description}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="mt-3 flex justify-end gap-2">
        <button type="button" onClick={() => scrollBy(-1)} aria-label="Previous categories" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-forest-900 ring-1 ring-forest-900/15 hover:bg-forest-50 focus-visible:outline-2 focus-visible:outline-forest-600"><ChevronLeft className="h-5 w-5" aria-hidden="true" /></button>
        <button type="button" onClick={() => scrollBy(1)} aria-label="Next categories" className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-white text-forest-900 ring-1 ring-forest-900/15 hover:bg-forest-50 focus-visible:outline-2 focus-visible:outline-forest-600"><ChevronRight className="h-5 w-5" aria-hidden="true" /></button>
      </div>
    </div>
  );
}
