import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { LinkButton } from "@/components/site/link-button";
import { Reveal } from "@/components/site/reveal";
import { images } from "@/lib/content";
import { siteConfig } from "@/lib/site";

interface CtaBandProps {
  eyebrow?: string;
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

/**
 * Closing call to action. Without props it shows the brand-wide message and three routes supplied by the client; a page that passes its own
 * title keeps its own two buttons.
 */
export function CtaBand(props: CtaBandProps) {
  const brand = props.title === undefined;
  const eyebrow = props.eyebrow ?? (brand ? "Be Part of the Journey" : undefined);
  const title = props.title ?? "Let's Grow Closer to Nature.";
  const description = props.description ?? "Whether you're looking for a peaceful getaway, exploring new experiences, searching for nature-inspired products or interested in sharing your property with others, there's a place for you in the Hasiru Nidhi journey.";
  const primaryLabel = props.primaryLabel ?? (brand ? "Explore Stays" : "Send an enquiry");
  const primaryHref = props.primaryHref ?? (brand ? "/stays" : "/book");
  const secondary = brand
    ? [{ label: "Discover Experiences", href: "/experiences" }, { label: "Become a Host", href: "/become-a-host" }]
    : [{
        label: props.secondaryLabel ?? (siteConfig.contact.phone ? "Call " + siteConfig.contact.phoneDisplay : "Send us a message"),
        href: props.secondaryHref ?? (siteConfig.contact.phone ? `tel:${siteConfig.contact.phone.replace(/\s/g, "")}` : "/contact"),
      }];
  return (
    <section className="relative overflow-hidden bg-forest-950 py-28">
      <Image
        src={images.mistyHills}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-forest-950 via-forest-950/85 to-forest-950" />
      <div className="container-nidhi relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          {eyebrow ? <p className="text-eyebrow mb-4 text-sand-300!">{eyebrow}</p> : null}
          <h2 className="text-4xl font-medium leading-[1.1] tracking-tight text-cream sm:text-5xl">
            {title}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-cream/75">
            {description}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <LinkButton
              href={primaryHref}
              size="lg"
              className="rounded-full bg-sand-400 px-8 text-forest-950 hover:bg-sand-300"
            >
              {primaryLabel}
              <ArrowUpRight className="h-4 w-4" />
            </LinkButton>
            {secondary.map((item) => (
              <LinkButton
                key={item.href}
                href={item.href}
                variant="outline"
                size="lg"
                className="rounded-full border-cream/25 bg-transparent px-8 text-cream hover:bg-cream/10"
              >
                {item.label}
              </LinkButton>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
