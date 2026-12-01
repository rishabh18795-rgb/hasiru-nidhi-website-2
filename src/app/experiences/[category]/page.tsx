import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Flower2, Grid3x3, Hand, Layers, Leaf, Palette, Sprout, Users, Wind, type LucideIcon } from "lucide-react";

import { PageHero } from "@/components/site/page-hero";
import { LinkButton } from "@/components/site/link-button";
import { CtaBand } from "@/components/site/cta-band";
import { experienceCategories, getExperienceCategory } from "@/lib/experience-categories";
import { basePath } from "@/lib/base-path";

/** Only the categories the client has confirmed have a page; anything else is a 404. */
export const dynamicParams = false;
export function generateStaticParams() {
  return experienceCategories.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const c = getExperienceCategory((await params).category);
  if (!c) return {};
  return {
    title: `${c.name} experiences`,
    description: `${c.summary} See the activities and send an enquiry to Hasiru Nidhi.`,
    alternates: { canonical: `${basePath}/experiences/${c.slug}` },
  };
}

// Decorative stand-ins until real photographs of each activity are supplied.
const ICONS: Record<string, LucideIcon> = {
  "flower-rangoli": Flower2, "leaf-art": Leaf, "clay-pot-painting": Palette, "mehndi-natural-henna": Hand, "seed-art": Sprout,
  "kolam-drawing-competition": Grid3x3, lagori: Layers, "kite-making-flying": Wind, "tug-of-war": Users,
};
const TONES = ["from-forest-800 to-forest-950", "from-earth-700 to-earth-800", "from-forest-700 to-forest-900"];

export default async function ExperienceCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const category = getExperienceCategory((await params).category);
  if (!category) notFound();

  return (
    <>
      <PageHero
        eyebrow="Experiences"
        title={category.name}
        description={category.summary}
        image={category.image}
        crumb={category.name}
        primaryCta={{ label: "See the activities", href: "#activities" }}
        secondaryCta={{ label: "All categories", href: "/experiences#categories" }}
      />

      <section id="activities" className="scroll-mt-20 bg-cream py-20 sm:py-24" aria-labelledby="activities-heading">
        <div className="container-nidhi">
          <Link href="/experiences#categories" className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-forest-700 hover:text-forest-900">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to all categories
          </Link>
          <h2 id="activities-heading" className="mt-3 font-display text-4xl text-forest-950">Activities</h2>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink/70">Dates, availability and charges are not published yet. Send an enquiry and our team will tell you what can be arranged.</p>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {category.activities.map((a, i) => {
              const Icon = ICONS[a.slug] ?? Leaf;
              return (
                <li key={a.slug} className="flex flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-forest-900/8">
                  <div className={`relative flex aspect-[16/10] flex-col items-center justify-center gap-3 bg-gradient-to-br ${TONES[i % TONES.length]}`}>
                    {a.image ? (
                      <Image src={a.image} alt={a.name} fill sizes="(min-width: 1024px) 30vw, 92vw" className="object-cover" />
                    ) : (
                      <>
                        <Icon className="h-12 w-12 text-sand-300" strokeWidth={1.25} aria-hidden="true" />
                        <span className="text-xs font-medium uppercase tracking-[0.2em] text-cream/80">Photo to come</span>
                      </>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl text-forest-950">{a.name}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{a.description}</p>
                    <Link href={`/contact?activity=${a.slug}`} aria-label={`Enquire about ${a.name}`} className="mt-4 inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-medium text-forest-700 hover:text-forest-900">
                      Enquire <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-14 flex flex-col items-start gap-4 rounded-3xl bg-forest-50 p-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-display text-2xl text-forest-950">Find a stay</h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink/70">Stays do not list these activities yet. Browse nature stays and ask the host what they can offer.</p>
            </div>
            <LinkButton href="/stays" size="lg" className="rounded-full bg-forest-800 px-7 text-cream hover:bg-forest-700">Explore Stays <ArrowUpRight className="h-4 w-4" /></LinkButton>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
