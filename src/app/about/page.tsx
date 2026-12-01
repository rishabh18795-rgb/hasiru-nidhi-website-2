import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, Compass, HandHeart, Leaf, Sprout } from "lucide-react";

import { PageHero } from "@/components/site/page-hero";
import { SectionHeading } from "@/components/site/section-heading";
import { Reveal } from "@/components/site/reveal";
import { CtaBand } from "@/components/site/cta-band";
import { images } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { basePath } from "@/lib/base-path";
import { getMarketplaceFlags } from "@/lib/flags";

// All narrative copy on this page was supplied by the client ("Proposed About page changes", pages 3 and 4 of the change document).
export const metadata: Metadata = {
  title: "About Us",
  description:
    "Hasiru Nidhi is a nature-inspired brand bringing people closer to nature through stays, experiences, products and green-living solutions.",
  alternates: { canonical: `${basePath}/about` },
};

const offers = [
  { title: "Nature Stays", copy: "Discover farmhouses, village homes, countryside cottages, homestays and eco-retreats hosted by independent property owners. Explore available properties, compare prices and send booking requests directly through our platform.", href: "/stays", cta: "Explore Nature Stays", image: images.farmhouseCottage },
  { title: "Experiences", copy: "Make your stay more memorable with activities inspired by nature and local living. From farm visits, traditional games and creative workshops to cycling, nature walks and peaceful outdoor experiences, discover different ways to enjoy your time away.", href: "/experiences", cta: "Explore Experiences", image: images.corporateRusticMeeting },
  { title: "Shop – Nature's Marketplace", copy: "Discover plants, fresh produce, handmade crafts, natural everyday essentials and thoughtfully selected products from local growers, artisans and independent sellers.", href: "/shop", cta: "Explore the Marketplace", image: images.carrotsHarvest },
  { title: "Gardening & Green Living Services", copy: "Bring more greenery into your surroundings with gardening, landscaping, garden design, plant selection and related services. Connect with our team to discuss your requirements.", href: "/gardening-landscaping", cta: "Explore Our Services", image: images.strawberryHarvest },
];

const values = [
  { icon: Leaf, title: "Nature First", copy: "We believe nature deserves care, respect and appreciation. We encourage experiences and choices that bring people closer to the natural world." },
  { icon: Compass, title: "Meaningful Experiences", copy: "We value experiences that go beyond ordinary travel — connecting people with local surroundings, traditional practices, outdoor activities and simpler ways of living." },
  { icon: HandHeart, title: "Supporting Local Communities", copy: "We believe local hosts, growers, artisans and independent businesses have something valuable to offer. We aim to create opportunities for them to share their work and connect with more people." },
  { icon: Sprout, title: "Responsible Living", copy: "We encourage thoughtful choices, greener spaces and sustainable practices that can make a positive difference in everyday life." },
];

const paragraph = "text-lg leading-relaxed text-ink/70";

export default async function AboutPage() {
  const flags = await getMarketplaceFlags();
  return (
    <>
      <PageHero
        eyebrow="About Hasiru Nidhi"
        title="A World Closer to Nature."
        description="Hasiru Nidhi is a nature-inspired brand bringing people closer to nature through meaningful stays, memorable outdoor experiences, thoughtfully selected products and green-living solutions."
        image={images.mistyHills}
        crumb="About"
      />

      <section className="bg-cream py-20 sm:py-24" aria-label="Who we are">
        <div className="container-nidhi grid gap-8 md:grid-cols-2">
          <Reveal>
            <p className="font-display text-2xl leading-snug text-forest-950 sm:text-3xl">We believe that nature is more than a destination. It is a way to live, explore, learn and reconnect.</p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className={paragraph}>Through a growing network of independent hosts, local makers, growers and service providers, we aim to make nature-inspired experiences and sustainable living more accessible.</p>
            <p className={`mt-5 ${paragraph}`}>From peaceful countryside escapes to creative outdoor activities, gardening solutions and products inspired by nature, Hasiru Nidhi brings different ways of embracing a greener, more meaningful lifestyle under one name.</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-forest-50 py-20 sm:py-24">
        <div className="container-nidhi">
          <SectionHeading
            eyebrow="What We Offer"
            title="Different Ways to Experience Nature."
            description="Hasiru Nidhi brings together nature-inspired experiences, products and services through one growing platform. Explore what interests you, discover local opportunities and connect with the people who make them possible."
          />
          <ul className="mt-12 grid gap-6 md:grid-cols-2">
            {offers.map((o, i) => (
              <li key={o.title} className="flex flex-col overflow-hidden rounded-[2rem] bg-white ring-1 ring-forest-900/8">
                <div className="relative aspect-[16/9]">
                  <Image src={o.image} alt="" fill sizes="(min-width: 768px) 45vw, 92vw" className="object-cover" />
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <span className="font-display text-sm text-earth-600" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-1 font-display text-2xl text-forest-950">{o.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">{o.copy}</p>
                  {o.href === "/shop" && !flags.products ? (
                    <p className="mt-4 flex min-h-11 items-center text-sm font-medium text-forest-700">Discover products as our marketplace grows.</p>
                  ) : (
                    <Link href={o.href} className="mt-4 inline-flex min-h-11 w-fit items-center gap-1.5 text-sm font-medium text-forest-700 hover:text-forest-900">{o.cta} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <div className="container-nidhi grid gap-14 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Our Story" title="It Started with a Simple Connection to Nature." />
            <Reveal delay={0.1}>
              <div className="mt-6 space-y-5">
                <p className={paragraph}>Hasiru Nidhi began with a simple belief: life feels better when we stay connected to nature.</p>
                <p className={paragraph}>What started as a working farm grew from a desire to create a space where people could experience the beauty of natural surroundings, discover traditional ways of living and slow down from the pace of everyday life.</p>
                <p className={paragraph}>The farm became the foundation of our journey, inspiring ideas around nature stays, outdoor activities, gardening and sustainable living.</p>
                <p className={paragraph}>Over time, that vision grew beyond one property. We began building a platform that connects travellers with independent property owners, brings local experiences closer to guests and creates opportunities for growers, makers and nature-focused service providers.</p>
                <p className={paragraph}>The name Hasiru Nidhi, which translates roughly to &quot;Green Treasure&quot; in Kannada, reflects the belief at the heart of everything we do: nature is one of our most valuable treasures, and it deserves to be experienced, appreciated and protected.</p>
              </div>
            </Reveal>
          </div>
          {/* Illustrative photographs; replace with the farm's own pictures when they are supplied. */}
          <div className="grid content-start gap-4 lg:sticky lg:top-28 lg:self-start">
            <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem]">
              <Image src={images.treeOfLife} alt="A single mature tree standing in open farmland" fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" />
            </Reveal>
            <Reveal delay={0.1} className="relative aspect-[16/9] overflow-hidden rounded-[2.5rem]">
              <Image src={images.heroSunriseFields} alt="Green paddy fields and palms in the early light" fill sizes="(min-width: 1024px) 45vw, 92vw" className="object-cover" />
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-sand-50 py-20 sm:py-28">
        <div className="container-nidhi">
          <SectionHeading eyebrow="Our Values" title="What Guides Everything We Do." align="center" className="mx-auto" />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2">
            {values.map((v) => (
              <li key={v.title} className="rounded-3xl bg-white p-8 ring-1 ring-forest-900/8">
                <v.icon className="h-7 w-7 text-forest-700" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl text-forest-950">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/70">{v.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest-950 py-24 sm:py-28">
        <Image src={images.aerialCanopy} alt="" fill sizes="100vw" quality={55} className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-forest-950/70" />
        <div className="container-nidhi relative">
          <SectionHeading eyebrow="Our Vision" title="Growing a World of Nature-Inspired Possibilities." tone="light" />
          <Reveal delay={0.1}>
            <div className="mt-6 max-w-3xl space-y-5 text-lg leading-relaxed text-cream/85">
              <p>We see Hasiru Nidhi growing into a platform that brings together people, places and ideas inspired by nature.</p>
              <p>Our journey is about creating more opportunities to discover unique stays, experience local traditions, support independent creators and explore greener ways of living.</p>
              <p>As we grow, we aim to welcome more hosts, local sellers, growers, artisans and service providers from different regions, making it easier for people to discover meaningful nature experiences and sustainable choices wherever their journey takes them.</p>
              <p className="font-display text-2xl text-sand-300">Our vision is simple: to make the world a little closer to nature, one experience at a time.</p>
            </div>
          </Reveal>
          <p className="mt-12 border-t border-cream/15 pt-6 text-sm text-cream/75">Hasiru Nidhi is operated by {siteConfig.legalName}.</p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
