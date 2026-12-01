import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, BadgeCheck, CalendarCheck, ChevronDown, Compass, Home, Leaf, Receipt, Search, ShieldCheck, Users } from "lucide-react";

import { LinkButton } from "@/components/site/link-button";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/site/reveal";
import { SectionHeading } from "@/components/site/section-heading";
import { PillarCard } from "@/components/site/pillar-card";
import { ExperienceCard } from "@/components/site/experience-card";
import { TestimonialCard } from "@/components/site/testimonial-card";
import { CtaBand } from "@/components/site/cta-band";
import { HeroBackdrop } from "@/components/site/hero-backdrop";
import { MarketplaceShowcase } from "@/components/site/marketplace-showcase";
import {
  experiences,
  images,
  pillars,
  testimonials,
  blogPosts,
} from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { StaySearchBar } from "@/components/stays/search-bar";
import { StayCard } from "@/components/stays/stay-card";
import { StayCarousel } from "@/components/stays/stay-carousel";
import { getFeaturedStays } from "@/lib/data/stays";
import { getCatalog } from "@/lib/data/catalog";
import { gardeningServices } from "@/lib/validation/enquiries";

export const metadata: Metadata = {
  title: `${siteConfig.name} — ${siteConfig.tagline}`,
  description: siteConfig.description,
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [featuredStays, catalog] = await Promise.all([getFeaturedStays(9), getCatalog()]);
  const featuredExperiences = experiences.slice(0, 6);
  const recentPosts = blogPosts.slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section data-hero className="relative flex min-h-[100svh] items-center overflow-hidden bg-forest-950 py-32">
        <HeroBackdrop />
        <div className="container-nidhi relative flex flex-col items-start pt-20">
          <div className="hero-rise">
            <h1 className="max-w-4xl font-display text-4xl font-medium leading-[1.1] tracking-tight text-cream sm:text-6xl lg:text-[4.25rem]">
              Hasiru Nidhi –
              <br />
              A World Closer to Nature
            </h1>
          </div>
          <div className="hero-rise" style={{ animationDelay: "0.08s" }}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-cream/85 sm:text-lg">
              Hasiru Nidhi is a nature-inspired brand dedicated to bringing people closer to nature through meaningful stays, enriching outdoor experiences, sustainable products and green living solutions. From peaceful countryside retreats and immersive nature experiences to gardening, landscaping and thoughtfully selected eco-friendly products, we bring together opportunities that inspire people to reconnect with nature, embrace sustainable living and create meaningful experiences.
            </p>
          </div>
          <div className="hero-rise" style={{ animationDelay: "0.14s" }}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <LinkButton
                href="/stays"
                size="lg"
                className="rounded-full bg-sand-400 px-8 text-forest-950 hover:bg-sand-300"
              >
                Explore Stays
                <ArrowUpRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton
                href="/host/register"
                variant="outline"
                size="lg"
                className="rounded-full border-cream/30 bg-transparent px-8 text-cream hover:bg-cream/10"
              >
                Become a Host
              </LinkButton>
            </div>
          </div>
          <div className="hero-rise mt-10 w-full max-w-5xl" style={{ animationDelay: "0.18s" }}>
            <StaySearchBar tone="dark" />
            <p className="mt-3 max-w-xl text-sm text-cream/75">Search by PIN code or place. You will see the full price breakdown before you send a request, and nothing is charged online.</p>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-2 text-cream/75">
          <span className="text-[11px] uppercase tracking-[0.3em]">Scroll</span>
          <ChevronDown className="h-4 w-4 animate-bounce" />
        </div>
      </section>

      {/* PHILOSOPHY / STORY */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="container-nidhi grid gap-14 lg:grid-cols-2 lg:items-center">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem]">
            <Image
              src={images.treeOfLife}
              alt="A single mature tree standing in open farmland"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="Our Philosophy"
              title="Nature Comes First. Experiences Follow."
              description="We believe that experiencing nature should be more than just visiting a beautiful place. It should be about slowing down, discovering local landscapes, connecting with the land and embracing a simpler way of living."
            />
            <Reveal delay={0.1}>
              <p className="mt-5 text-lg leading-relaxed text-ink/70">At Hasiru Nidhi, we bring together nature-inspired stays, meaningful outdoor experiences and sustainable living opportunities that encourage people to reconnect with the world around them.</p>
            </Reveal>
            <Reveal delay={0.15} className="mt-8 grid gap-6 sm:grid-cols-3">
              {[
                { label: "Cultivate", copy: "Celebrating nature, growing greener spaces and supporting a deeper connection with the land." },
                { label: "Slow Down", copy: "Step away from busy routines, embrace simpler moments and enjoy nature at your own pace." },
                { label: "Reconnect", copy: "Reconnect with nature, local communities, traditional experiences and the beauty of mindful living." },
              ].map((item) => (
                <div key={item.label}>
                  <h3 className="font-display text-lg text-forest-800">{item.label}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{item.copy}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOUR PILLARS */}
      <section className="bg-forest-950 py-20 sm:py-28">
        <div className="container-nidhi">
          <SectionHeading
            eyebrow="Four Pillars"
            title="Four Ways to Connect with Nature."
            description="Stay, experience, grow and design — four ways to embrace nature, discover meaningful experiences and bring greener living into everyday life."
            tone="light"
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.slug} delay={i * 0.08}>
                <PillarCard pillar={pillar} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED STAYS + CATEGORIES */}
      {featuredStays.length > 0 || catalog.categories.length > 0 ? (
        <section className="bg-cream py-20 sm:py-28">
          <div className="container-nidhi">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Explore Stays" title="Find your quiet place in nature." className="mb-0" />
              <Reveal delay={0.1}>
                <Link href="/stays" className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-700 hover:text-forest-900">
                  Browse all stays <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </Reveal>
            </div>
            {catalog.categories.length > 0 ? (
              <ul className="mt-8 flex flex-wrap gap-3" aria-label="Browse by type">
                {catalog.categories.slice(0, 6).map((c) => (
                  <li key={c.slug}>
                    <Link href={`/stays?category=${c.slug}`} className="inline-flex rounded-full bg-white px-5 py-2.5 text-sm text-forest-900 ring-1 ring-forest-900/12 transition-colors hover:bg-forest-50">
                      {c.name}
                    </Link>
                  </li>
                ))}
                {catalog.categories.length > 6 ? (
                  <li>
                    <Link href="/stays" className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-forest-700 underline-offset-4 hover:text-forest-900 hover:underline">
                      All {catalog.categories.length} types <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </li>
                ) : null}
              </ul>
            ) : null}
            {featuredStays.length > 0 ? (
              <div className="mt-10">
                <StayCarousel label="Featured stays">
                  {featuredStays.map((s) => <StayCard key={s.id} stay={s} />)}
                </StayCarousel>
              </div>
            ) : null}
          </div>
        </section>
      ) : null}

      {/* MARKETPLACE: brand introduction always; product and service cards only while switched ON and real listings exist */}
      <MarketplaceShowcase />

      {/* GARDENING SERVICES: a separate service line with its own enquiry flow (never part of stay search or booking) */}
      <section id="gardening-services" aria-labelledby="home-gardening-heading" className="bg-forest-50 py-24 sm:py-28">
        <div className="container-nidhi">
          <div className="grid overflow-hidden rounded-[2.5rem] bg-forest-900 text-cream lg:grid-cols-2">
            <div className="relative min-h-[18rem] lg:min-h-[30rem]">
              <Image
                src={images.gardeningTools}
                alt="A child holding a large leaf in a garden"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <p className="inline-flex items-center gap-2 text-eyebrow text-sand-300!">
                <Leaf className="h-4 w-4" aria-hidden="true" /> Gardening Services
              </p>
              <h2 id="home-gardening-heading" className="mt-4 font-display text-4xl font-medium leading-tight sm:text-5xl">
                Gardens designed, planted and cared for.
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-cream/75">
                A separate service from our stays. Tell us about your garden, terrace or lawn and
                our team will reply about what we can currently take on. Gardening enquiries never create a stay booking.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2" aria-label="Gardening services">
                {gardeningServices.slice(0, 6).map((service) => (
                  <li key={service.value} className="rounded-full bg-cream/10 px-3.5 py-1.5 text-sm text-cream/90 ring-1 ring-cream/20">
                    {service.label}
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <LinkButton href="/gardening#enquire" size="lg" className="rounded-full bg-sand-400 px-7 text-forest-950 hover:bg-sand-300">
                  Enquire Now <ArrowUpRight className="h-4 w-4" />
                </LinkButton>
                <LinkButton href="/gardening" variant="outline" size="lg" className="rounded-full border-cream/30 bg-transparent px-7 text-cream hover:bg-cream/10">
                  About gardening services
                </LinkButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCES GRID */}
      <section className="bg-cream py-20 sm:py-28">
        <div className="container-nidhi">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              eyebrow="Experiences"
              title="Slow ways to spend time outdoors."
              className="mb-0"
            />
            <Reveal delay={0.1}>
              <Link
                href="/experiences"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-700 hover:text-forest-900"
              >
                View all experiences
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>
          <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredExperiences.map((experience) => (
              <StaggerItem key={experience.title}>
                <ExperienceCard experience={experience} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* TESTIMONIALS — only rendered when real, verified quotes exist */}
      {testimonials.length > 0 ? (
      <section className="bg-forest-50 py-20 sm:py-28">
        <div className="container-nidhi">
          <SectionHeading
            eyebrow="Guest Notes"
            title="What a day here tends to leave behind."
            align="center"
            className="mx-auto"
          />
          <StaggerGroup className="mt-14 grid gap-6 lg:grid-cols-2">
            {testimonials.map((testimonial) => (
              <StaggerItem key={testimonial.name}>
                <TestimonialCard testimonial={testimonial} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>
      ) : null}

      {/* PARTNER WITH US */}
      <section className="bg-forest-950 py-20 sm:py-24">
        <div className="container-nidhi grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="For Property Owners"
              title="Have a Place in Nature? Let More People Discover It."
              description="Have a farmhouse, cottage, homestay or countryside retreat? Bring your property to Hasiru Nidhi and connect with people looking for meaningful nature getaways."
              tone="light"
            />
            <Reveal delay={0.1}>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-cream/75">Showcase your space with your own photographs, set your prices and manage your property details and booking preferences. We help bring your property to a wider audience while you stay in control of your hosting journey.</p>
              <p className="mt-5 font-display text-xl text-sand-300">Your place. Your way of hosting. A wider world of guests.</p>
            </Reveal>
            <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-4">
              <LinkButton href="/host/register" size="lg" className="rounded-full bg-sand-400 px-8 text-forest-950 hover:bg-sand-300">
                Become a Host <ArrowUpRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton href="/list-your-property" variant="outline" size="lg" className="rounded-full border-cream/30 bg-transparent px-8 text-cream hover:bg-cream/10">
                List Your Property
              </LinkButton>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="relative aspect-[4/3] overflow-hidden rounded-[2rem]">
            <Image
              src={images.cozyInterior}
              alt="A shaded farmhouse verandah corridor"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </section>

      {/* TRUST + COMPANY: client wording; each "Book with Confidence" statement is enforced by the platform (listing approval, request-to-book,
          the confirmed-booking overlap constraint and the price breakdown) */}
      <section aria-labelledby="trust-heading" className="bg-cream py-20 sm:py-24">
        <div className="container-nidhi">
          <p className="text-eyebrow">Why Hasiru Nidhi</p>
          <h2 id="trust-heading" className="mt-4 max-w-3xl text-4xl font-medium leading-[1.08] tracking-tight text-forest-950 sm:text-5xl">More Than a Stay. A Closer Connection with Nature.</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink/70">We bring together unique nature stays, local experiences and sustainable living opportunities to help you discover places where you can slow down, explore and reconnect with nature.</p>
          {[
            { heading: "Discover the Difference", items: [
              { icon: Home, title: "Stays with a Story", copy: "Discover farmhouses, village homes, countryside cottages and eco-retreats, each offering its own setting and character." },
              { icon: Compass, title: "Discover Local Experiences", copy: "Go beyond your stay and explore outdoor activities and experiences that connect you with the local surroundings." },
              { icon: Users, title: "A Growing Nature Community", copy: "Connect with independent property owners, local hosts and people who share a passion for nature and sustainable living." },
              { icon: Search, title: "A Simpler Way to Explore", copy: "Find stays, compare available options and send booking requests through one convenient platform." },
            ] },
            { heading: "Book with Confidence", items: [
              { icon: ShieldCheck, title: "Reviewed Listings", copy: "Every property is reviewed by our team before it goes live." },
              { icon: BadgeCheck, title: "Booking on Your Terms", copy: "Send a booking request and let the host confirm your stay." },
              { icon: CalendarCheck, title: "Reliable Booking Dates", copy: "Confirmed booking dates are blocked to prevent overlapping reservations." },
              { icon: Receipt, title: "Transparent Pricing", copy: "Review nightly rates, additional guest charges and applicable fees before submitting your request." },
            ] },
          ].map((group, g) => (
            <div key={group.heading} className="mt-12 border-t border-forest-900/10 pt-10">
              <h3 className="text-eyebrow">{group.heading}</h3>
              <ul className="mt-8 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-y-0 lg:divide-x lg:divide-forest-900/10">
                {group.items.map((item, i) => (
                  <li key={item.title} className="pr-4 lg:px-8 lg:first:pl-0 lg:last:pr-0">
                    <div className="flex items-center justify-between">
                      <item.icon className="h-6 w-6 text-forest-700" aria-hidden="true" />
                      <span className="font-display text-sm text-earth-600" aria-hidden="true">{String(g * 4 + i + 1).padStart(2, "0")}</span>
                    </div>
                    <h4 className="mt-4 font-display text-lg text-forest-950">{item.title}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink/70">{item.copy}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="mt-10 text-sm text-ink/65">
            Hasiru Nidhi is operated by Hasiru Nidhi Horizons Private Limited. Read our{" "}
            <Link href="/terms" className="underline">Terms</Link>,{" "}
            <Link href="/privacy" className="underline">Privacy Policy</Link> and{" "}
            <Link href="/cancellation-policy" className="underline">Cancellation Policy</Link>.
          </p>
        </div>
      </section>

      {/* GALLERY TEASER */}
      <section className="bg-cream pb-20 pt-4 sm:pb-28 sm:pt-6">
        <div className="container-nidhi">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="A Glimpse" title="Nature, in a few frames." className="mb-0" />
            <Reveal delay={0.1}>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-700 hover:text-forest-900"
              >
                Open full gallery
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:grid-rows-2">
            {[
              { src: images.rosePathway, alt: "A red-soil forest path", lead: true },
              { src: images.strawberryHarvest, alt: "A gardener among flower beds" },
              { src: images.bonfireGroup, alt: "Friends around an evening bonfire" },
              { src: images.breakfastSpread, alt: "A South Indian breakfast on a banana leaf" },
              { src: images.milkyWay, alt: "The Milky Way in a night sky" },
            ].map((item, i) => (
              <Reveal
                key={item.src}
                delay={(i % 4) * 0.06}
                className={`relative overflow-hidden rounded-2xl ${item.lead ? "col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto" : "aspect-square"}`}
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes={item.lead ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                  className="object-cover transition-transform duration-700 hover:scale-105 motion-reduce:transition-none"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNAL TEASER */}
      <section className="bg-sand-50 py-20 sm:py-28">
        <div className="container-nidhi">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading eyebrow="The Journal" title="Notes from the ground." className="mb-0" />
            <Reveal delay={0.1}>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-700 hover:text-forest-900"
              >
                Read the journal
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </Reveal>
          </div>
          <StaggerGroup className="mt-14 grid gap-6 lg:grid-cols-3">
            {recentPosts.map((post) => (
              <StaggerItem key={post.slug} className="h-full">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-forest-900/8"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      fill
                      sizes="(min-width: 1024px) 33vw, 90vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-medium uppercase tracking-wider text-forest-600">
                      {post.category}
                    </p>
                    <h3 className="mt-2 font-display text-lg leading-snug text-forest-950">
                      {post.title}
                    </h3>
                    <p className="mt-auto pt-4 text-xs text-ink/65">{post.readTime}</p>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
