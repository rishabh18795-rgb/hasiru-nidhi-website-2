import Link from "next/link";
import type { Metadata } from "next";
import { SlidersHorizontal } from "lucide-react";

import { BackendNotice } from "@/components/site/backend-notice";
import { DemoModeLink } from "@/components/stays/demo-mode";
import { StayCard } from "@/components/stays/stay-card";
import { StaySearchBar } from "@/components/stays/search-bar";
import { StayFiltersForm } from "@/components/stays/filters-form";
import { CategoryScroller } from "@/components/stays/category-scroller";
import { stayCategories } from "@/lib/content";
import { getCatalog } from "@/lib/data/catalog";
import { searchStays } from "@/lib/data/stays";
import {
  PAGE_SIZE, activeFilterCount, parseStayFilters, stayFiltersToQuery,
} from "@/lib/stays/filters";

export const metadata: Metadata = {
  title: "Explore Stays: nature stays, cottages and farm stays",
  description: "Search farm stays, village homestays, cottages and eco-retreats. Filter by category, dates, guests, budget, amenities and experiences.",
  alternates: { canonical: "/stays" },
};

const HOW_TO_BOOK = [
  ["Find a stay", "Pick a type of stay or search by PIN code or place, then choose your dates and number of guests."],
  ["Check the details", "Open a property to see its photographs, amenities and house rules, with nightly rates, additional guest charges and applicable fees."],
  ["Send a request", "Sign in and send your booking request. The host confirms it, and you can follow the status under My bookings."],
] as const;

export default async function StaysPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const filters = parseStayFilters(await searchParams);
  const [catalog, outcome] = await Promise.all([getCatalog(), searchStays(filters)]);
  const filterCount = activeFilterCount(filters);
  const totalPages = Math.max(1, Math.ceil(outcome.total / PAGE_SIZE));
  const hasAnyFilter = Boolean(filters.q) || Boolean(filters.pin) || filterCount > 0;
  const retryHref = `/stays${stayFiltersToQuery(filters)}`;
  const selectedCategory = stayCategories.find((c) => c.slug === filters.category);
  // A category card keeps the visitor's place, dates and guests, and starts again at the first page of results.
  const categoryItems = stayCategories.map((c) => ({ ...c, href: `/stays${stayFiltersToQuery({ ...filters, category: c.slug, page: 1 })}#results` }));

  return (
    <section className="bg-cream pb-24 pt-32">
      <div className="container-nidhi">
        <p className="text-eyebrow">Explore Stays</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-medium tracking-tight text-forest-950 sm:text-5xl">
          Wake Up Closer to Nature.
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-ink/70">Discover peaceful getaways surrounded by greenery, where you can slow down, breathe fresh air and enjoy a refreshing change from everyday life. From charming village homes and countryside cottages to farm stays and eco-retreats, explore unique places hosted by people who share a love for nature.</p>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-ink/70">Find your perfect escape, experience local living and create memorable moments away from the city.</p>
        <p className="mt-3 text-sm"><a href="#how-to-book" className="inline-block py-1 font-medium text-forest-700 underline underline-offset-4 hover:text-forest-900">How to book</a></p>
        <div className="mt-8">
          <StaySearchBar key={stayFiltersToQuery(filters)} q={filters.q} pin={filters.pin} checkin={filters.checkin} checkout={filters.checkout} guests={filters.guests}
            hidden={{ category: filters.category, sort: filters.sort !== "featured" ? filters.sort : undefined }} />
        </div>

        <section className="mt-10" aria-labelledby="categories-heading">
          <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
            <h2 id="categories-heading" className="font-display text-2xl text-forest-950">Browse by type of stay</h2>
            {filters.category ? (
              <Link href={`/stays${stayFiltersToQuery({ ...filters, category: "", page: 1 })}#results`} className="inline-block py-2 text-sm font-medium text-forest-700 underline underline-offset-4 hover:text-forest-900">Show all types</Link>
            ) : null}
          </div>
          <CategoryScroller items={categoryItems} selected={filters.category} />
        </section>

        <div id="results" className="scroll-mt-24" />
        {!outcome.configured ? (
          <div className="mt-12 space-y-5">
            <BackendNotice feature="Stay search" />
            <DemoModeLink />
          </div>
        ) : (
          <div className="mt-10 grid gap-8 lg:grid-cols-[17rem_1fr]">
            {/* ---------------- filters: collapsible on mobile, always open on desktop */}
            <aside>
              <details className="rounded-2xl border border-forest-900/10 bg-white lg:hidden" open={filterCount > 0}>
                <summary className="flex cursor-pointer list-none items-center gap-2 px-5 py-3.5 text-sm font-medium text-forest-950">
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" /> Filters{filterCount ? ` (${filterCount})` : ""}
                </summary>
                <div className="border-t border-forest-900/10">
                  <StayFiltersForm key={stayFiltersToQuery(filters)} filters={filters} catalog={catalog} idPrefix="m" hasAnyFilter={hasAnyFilter} />
                </div>
              </details>
              <div className="hidden rounded-2xl border border-forest-900/10 bg-white lg:block">
                <p className="flex items-center gap-2 border-b border-forest-900/10 px-5 py-3.5 text-sm font-medium text-forest-950">
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" /> Filters{filterCount ? ` (${filterCount})` : ""}
                </p>
                <StayFiltersForm key={stayFiltersToQuery(filters)} filters={filters} catalog={catalog} idPrefix="d" hasAnyFilter={hasAnyFilter} />
              </div>
            </aside>

            {/* ---------------- results */}
            <div>
              <p className="text-sm text-ink/65" aria-live="polite">
                {outcome.error ? "" : `${outcome.total} ${outcome.total === 1 ? "stay" : "stays"}${selectedCategory ? ` in ${selectedCategory.name}` : ""}${filters.pin ? ` for PIN ${filters.pin}` : ""}${filters.q ? ` for “${filters.q}”` : ""}`}
              </p>
              {outcome.error ? (
                <div role="alert" className="mt-4 space-y-4 rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-800">
                  <p>We couldn&apos;t load stays right now. This usually means the database isn&apos;t reachable or hasn&apos;t been set up yet. Nothing is shown in its place.</p>
                  <div className="flex flex-wrap gap-3">
                    <a href={retryHref} className="inline-flex h-10 items-center rounded-full bg-red-800 px-5 font-medium text-white hover:bg-red-900">Retry</a>
                    <Link href="/demo/stays" className="inline-flex h-10 items-center rounded-full border border-red-300 bg-white px-5 font-medium text-red-900 hover:bg-red-50">Preview the demo listings (demo mode)</Link>
                  </div>
                </div>
              ) : outcome.results.length === 0 ? (
                <div className="mt-4 rounded-2xl border border-dashed border-forest-900/20 bg-white/60 px-6 py-14 text-center">
                  <p className="font-display text-xl text-forest-950">{filters.pin && !filters.q ? `No properties found for PIN ${filters.pin}` : hasAnyFilter ? "No stays match those filters" : "No stays are live yet"}</p>
                  <p className="mx-auto mt-2 max-w-md text-sm text-ink/65">
                    {hasAnyFilter
                      ? "Try a nearby PIN code, a city name, different dates or fewer filters. We only show approved, published stays."
                      : "We are welcoming our first hosts, and every property is reviewed before it goes live. Please check back soon, or list your own property."}
                  </p>
                  <Link href={hasAnyFilter ? "/stays" : "/list-your-property"} className="mt-5 inline-flex h-10 items-center rounded-full bg-forest-800 px-5 text-sm font-medium text-cream hover:bg-forest-700">
                    {hasAnyFilter ? "Clear all filters" : "List your property"}
                  </Link>
                </div>
              ) : (
                <>
                  <div className="mt-4 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                    {outcome.results.map((s) => <StayCard key={s.id} stay={s} selection={{ checkin: filters.checkin, checkout: filters.checkout, guests: filters.guests }} />)}
                  </div>
                  {totalPages > 1 ? (
                    <nav aria-label="Pagination" className="mt-10 flex items-center justify-center gap-3">
                      {filters.page > 1 ? (
                        <Link rel="prev" href={`/stays${stayFiltersToQuery({ ...filters, page: filters.page - 1 })}`} className="rounded-full border border-forest-900/20 px-5 py-2 text-sm hover:bg-forest-50">Previous</Link>
                      ) : null}
                      <span className="text-sm text-ink/65">Page {filters.page} of {totalPages}</span>
                      {filters.page < totalPages ? (
                        <Link rel="next" href={`/stays${stayFiltersToQuery({ ...filters, page: filters.page + 1 })}`} className="rounded-full border border-forest-900/20 px-5 py-2 text-sm hover:bg-forest-50">Next</Link>
                      ) : null}
                    </nav>
                  ) : null}
                </>
              )}
              {outcome.results.some((r) => r.is_sample) ? (
                <p className="mt-8 rounded-xl bg-amber-50 px-4 py-3 text-xs text-amber-900">
                  Listings marked <strong>DEMO LISTING — SAMPLE DATA</strong> are fictional demonstration data, not real or verified properties. Their prices, photographs and availability are illustrative.
                </p>
              ) : null}
            </div>
          </div>
        )}
        <section id="how-to-book" aria-labelledby="how-heading" className="mt-20 scroll-mt-24 border-t border-forest-900/10 pt-14">
          <p className="text-eyebrow">How to Book</p>
          <h2 id="how-heading" className="mt-3 font-display text-3xl text-forest-950">Three simple steps.</h2>
          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {HOW_TO_BOOK.map(([title, copy], i) => (
              <li key={title} className="rounded-3xl bg-white p-6 ring-1 ring-forest-900/8">
                <span className="font-display text-3xl text-earth-800" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-2 font-display text-lg text-forest-950">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{copy}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 max-w-3xl text-sm text-ink/70">A request is not a confirmed booking until the host accepts it. Payment is not collected on this website yet, so sending a request costs nothing. See <Link href="/pricing" className="underline">how pricing works</Link>.</p>
        </section>
      </div>
    </section>
  );
}
