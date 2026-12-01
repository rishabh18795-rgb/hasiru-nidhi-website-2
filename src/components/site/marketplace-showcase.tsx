import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { ProductCard } from "@/components/shop/product-card";
import { ServiceCard } from "@/components/services/service-card";
import { Reveal } from "@/components/site/reveal";
import { getMarketplaceFlags } from "@/lib/flags";
import { searchProducts } from "@/lib/data/shop";
import { searchServices } from "@/lib/data/services";
import { parseShopFilters } from "@/lib/shop/filters";
import { parseServiceFilters } from "@/lib/services/filters";
import { images } from "@/lib/content";

/**
 * Home-page window onto the marketplace. The introduction (client wording) always shows. Cards and links appear ONLY when an administrator has
 * switched Shop and/or Services on AND real approved listings exist, so nothing implies stock that is not there. Cards are the same ones
 * shoppers see in /shop and /services, with the sellers' own photographs and prices.
 */
export async function MarketplaceShowcase() {
  const flags = await getMarketplaceFlags();
  const [products, services] = await Promise.all([
    flags.products ? searchProducts(parseShopFilters({}), null, { featured: false, limit: 4 }) : null,
    flags.services ? searchServices(parseServiceFilters({}), { limit: 3 }) : null,
  ]);
  const productList = products?.results ?? [];
  const serviceList = services?.results ?? [];

  const more = "inline-flex items-center gap-1.5 text-sm font-medium text-forest-700 hover:text-forest-900";
  return (
    <section aria-labelledby="home-market-heading" className="bg-cream py-20 sm:py-24">
      <div className="container-nidhi">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <p className="text-eyebrow">The Marketplace</p>
            <h2 id="home-market-heading" className="mt-4 text-4xl font-medium leading-[1.08] tracking-tight text-forest-950 sm:text-5xl">Nature&apos;s Goodness, All in One Place.</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/70">Discover a thoughtfully brought-together collection of plants, organic produce, handcrafted treasures and sustainable products from local growers, skilled artisans and independent makers. Explore gardening solutions and connect with local experts who share a passion for greener living.</p>
            <p className="mt-4 text-lg leading-relaxed text-ink/70">From everyday essentials to unique finds, discover products and services that bring you closer to nature and support a more sustainable way of life.</p>
            <p className="mt-4 text-sm font-medium text-forest-800">Discover products as our marketplace grows. We are building opportunities for local growers and makers.</p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {flags.products ? <Link href="/shop" className={`${more} min-h-11`}>Explore the Marketplace <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link> : null}
              {flags.services ? <Link href="/services" className={`${more} min-h-11`}>Explore Services <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link> : null}
              {flags.vendorRegistration ? <Link href="/become-a-vendor" className={`${more} min-h-11`}>Sell with us <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link> : null}
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem]">
            <Image src={images.carrotsHarvest} alt="A colourful harvest of fresh vegetables" fill sizes="(min-width: 1024px) 45vw, 90vw" className="object-cover" />
          </div>
        </div>

        {productList.length > 0 ? (
          <div className="mt-14">
            <div className="flex items-end justify-between gap-4 border-b border-forest-900/10 pb-4">
              <h3 className="font-display text-2xl text-forest-950">Shop</h3>
              <Link href="/shop" className={more}>Browse the shop <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
            </div>
            <ul className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
              {productList.map((p, i) => <li key={p.id}><Reveal delay={i * 0.06} className="h-full [&>article]:h-full"><ProductCard product={p} /></Reveal></li>)}
            </ul>
          </div>
        ) : null}

        {serviceList.length > 0 ? (
          <div className="mt-16">
            <div className="flex items-end justify-between gap-4 border-b border-forest-900/10 pb-4">
              <h3 className="font-display text-2xl text-forest-950">Services</h3>
              <Link href="/services" className={more}>Browse services <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" /></Link>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
              {serviceList.map((s, i) => <li key={s.id}><Reveal delay={i * 0.06} className="h-full [&>article]:h-full"><ServiceCard service={s} /></Reveal></li>)}
            </ul>
          </div>
        ) : null}
      </div>
    </section>
  );
}
