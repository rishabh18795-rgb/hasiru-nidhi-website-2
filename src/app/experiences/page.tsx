import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { ExperienceCard } from "@/components/site/experience-card";
import { LinkButton } from "@/components/site/link-button";
import { CtaBand } from "@/components/site/cta-band";
import { experiences, images } from "@/lib/content";
import { experienceCategories, pendingCategories } from "@/lib/experience-categories";
import { basePath } from "@/lib/base-path";

export const metadata: Metadata = {
  title: "Experiences: crafts, family games and nature activities",
  description: "Explore nature experiences by category, from flower rangoli and clay pot painting to lagori and kite flying, and find stays close to nature.",
  alternates: { canonical: `${basePath}/experiences` },
};

const card = "relative flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-[2rem]";
const shade = "absolute inset-0 bg-gradient-to-t from-forest-950/95 via-forest-950/55 to-forest-950/5";

export default function ExperiencesPage() {
  return (
    <>
      <PageHero
        eyebrow="Experiences"
        title="Nature Experiences."
        description="Make your stay more memorable with activities inspired by nature and local living."
        image={images.forestRoadGold}
        crumb="Experiences"
        primaryCta={{ label: "Choose a category", href: "#categories" }}
        secondaryCta={{ label: "Explore Stays", href: "/stays" }}
      />

      <section id="categories" className="scroll-mt-20 bg-cream py-20 sm:py-24" aria-labelledby="categories-heading">
        <div className="container-nidhi">
          <p className="text-eyebrow">Experience categories</p>
          <h2 id="categories-heading" className="mt-4 max-w-2xl text-4xl font-medium leading-[1.08] tracking-tight text-forest-950 sm:text-5xl">Choose what you would like to explore.</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">From farm visits, traditional games and creative workshops to cycling, nature walks and peaceful outdoor experiences, discover different ways to enjoy your time away.</p>
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {experienceCategories.map((c) => (
              <li key={c.slug}>
                <Link href={`/experiences/${c.slug}`} className={`group ${card} focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest-600`}>
                  <Image src={c.image} alt="" fill sizes="(min-width: 768px) 46vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none" />
                  <span className={shade} aria-hidden="true" />
                  <span className="relative p-6 sm:p-8">
                    <h3 className="font-display text-2xl text-cream sm:text-3xl">{c.name}</h3>
                    <span className="mt-2 block max-w-md text-sm leading-relaxed text-cream/85">{c.summary}</span>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-sand-300">View activities <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></span>
                  </span>
                </Link>
              </li>
            ))}
            {pendingCategories.map((c) => (
              <li key={c.key}>
                {/* Placeholder until the client supplies the category. Deliberately not a link. */}
                <div className={card} data-testid="pending-category">
                  <Image src={c.image} alt="" fill sizes="(min-width: 768px) 46vw, 92vw" className="object-cover grayscale-[60%]" />
                  <span className="absolute inset-0 bg-forest-950/70" aria-hidden="true" />
                  <div className="relative p-6 sm:p-8">
                    <p className="inline-flex rounded-full bg-sand-300 px-3 py-1 text-xs font-semibold text-forest-950">To be announced</p>
                    <h3 className="mt-3 font-display text-2xl text-cream sm:text-3xl">{c.label}</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-cream/85">This category is being planned. Details will appear here once they are confirmed.</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-forest-50 py-20 sm:py-24" aria-labelledby="stay-exp-heading">
        <div className="container-nidhi">
          <SectionHeading
            eyebrow="Experiences that come with a stay"
            title="Look for these when you choose a stay."
            description="Choose an experience to see the stays that offer it. What is available depends on each host and each property, so read the listing and ask the host if you are unsure."
          />
          <h2 id="stay-exp-heading" className="sr-only">Experiences you can look for in stays</h2>
          <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {experiences.map((e) => (
              <li key={e.title} className="flex [&>*]:w-full">
                <ExperienceCard experience={e} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream py-20" aria-label="Enquiries">
        <div className="container-nidhi grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-white p-8 ring-1 ring-forest-900/8">
            <h2 className="font-display text-2xl text-forest-950">Ask us about an experience</h2>
            <p className="mt-3 text-base leading-relaxed text-ink/70">Tell us what you would like to do and when. Our team replies with what can be arranged. Nothing is booked until you hear back.</p>
            <LinkButton href="/contact" className="mt-5 rounded-full bg-forest-800 px-6 text-cream hover:bg-forest-700">Send an enquiry</LinkButton>
          </div>
          <div className="rounded-3xl bg-forest-900 p-8 text-cream">
            <h2 className="font-display text-2xl">Gardening Services are separate</h2>
            <p className="mt-3 text-base leading-relaxed text-cream/80">If you want help with your own garden, that is a different service with its own enquiry. It never creates a stay booking.</p>
            <LinkButton href="/gardening#enquire" className="mt-5 rounded-full bg-sand-400 px-6 text-forest-950 hover:bg-sand-300">Gardening enquiry <ArrowUpRight className="h-4 w-4" /></LinkButton>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
