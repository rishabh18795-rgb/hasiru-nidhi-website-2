import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { pillars, stayCategories } from "../../src/lib/content";
import { activityLabel, experienceCategories, pendingCategories } from "../../src/lib/experience-categories";
import { footerLinks, navLinks, siteConfig } from "../../src/lib/site";

const ROOT = path.resolve(__dirname, "../..");
const SRC = path.join(ROOT, "src");
const read = (f: string) => fs.readFileSync(path.join(SRC, f), "utf8");
/** Source text as a visitor reads it: JSX entities resolved and white space collapsed. */
const visible = (f: string) => read(f).replace(/&apos;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ");
function walk(dir: string, out: string[] = []): string[] {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else if (/\.(tsx?|json)$/.test(e.name)) out.push(full);
  }
  return out;
}

describe("client change document: wording is used exactly", () => {
  const home = visible("app/page.tsx");
  const about = visible("app/about/page.tsx");
  const market = visible("components/site/marketplace-showcase.tsx");
  const stays = visible("app/stays/page.tsx");

  it.each([
    "Hasiru Nidhi is a nature-inspired brand dedicated to bringing people closer to nature through meaningful stays, enriching outdoor experiences, sustainable products and green living solutions.",
    "Nature Comes First. Experiences Follow.",
    "Celebrating nature, growing greener spaces and supporting a deeper connection with the land.",
    "Step away from busy routines, embrace simpler moments and enjoy nature at your own pace.",
    "Reconnect with nature, local communities, traditional experiences and the beauty of mindful living.",
    "Four Ways to Connect with Nature.",
    "Have a Place in Nature? Let More People Discover It.",
    "Your place. Your way of hosting. A wider world of guests.",
    "More Than a Stay. A Closer Connection with Nature.",
    "Stays with a Story", "Discover Local Experiences", "A Growing Nature Community", "A Simpler Way to Explore",
    "Every property is reviewed by our team before it goes live.",
    "Send a booking request and let the host confirm your stay.",
    "Confirmed booking dates are blocked to prevent overlapping reservations.",
    "Review nightly rates, additional guest charges and applicable fees before submitting your request.",
  ])("homepage: %s", (text) => expect(home).toContain(text));

  it("marketplace and stays copy", () => {
    expect(market).toContain("Nature's Goodness, All in One Place.");
    expect(market).toContain("from local growers, skilled artisans and independent makers.");
    expect(market).toContain("Discover products as our marketplace grows.");
    expect(stays).toContain("Wake Up Closer to Nature.");
    expect(stays).toContain("Find your perfect escape, experience local living and create memorable moments away from the city.");
  });

  it.each([
    "A World Closer to Nature.", "Different Ways to Experience Nature.", "It Started with a Simple Connection to Nature.",
    "What Guides Everything We Do.", "Growing a World of Nature-Inspired Possibilities.",
    "Nature First", "Meaningful Experiences", "Supporting Local Communities", "Responsible Living",
    'which translates roughly to "Green Treasure" in Kannada',
    "Our vision is simple: to make the world a little closer to nature, one experience at a time.",
    "Explore Nature Stays", "Explore Experiences", "Explore the Marketplace", "Explore Our Services",
  ])("About page: %s", (text) => expect(about).toContain(text));

  it("footer description and brand-wide call to action", () => {
    expect(siteConfig.brandDescription).toBe("Hasiru Nidhi brings people closer to nature through unique stays, meaningful experiences, nature-inspired products and green-living solutions. Discover new ways to explore, connect and live closer to nature.");
    expect(read("components/site/cta-band.tsx")).toContain('"Let\'s Grow Closer to Nature."');
  });

  it("four pillars in order, each leading to a real section", () => {
    expect(pillars.map((p) => [p.label, p.title, p.href])).toEqual([
      ["01 — Stay", "Nature Stays", "/stays"], ["02 — Experience", "Nature Experiences", "/experiences"],
      ["03 — Grow", "Gardening Services", "/gardening"], ["04 — Design", "Landscaping", "/landscaping"],
    ]);
  });
});

describe("client change document: removals", () => {
  const files = walk(SRC);
  const hits = (pattern: RegExp) => files.filter((f) => pattern.test(fs.readFileSync(f, "utf8").replace(/[a-z0-9-]+\.(jpg|webp|png)/g, ""))).map((f) => path.relative(SRC, f));

  it("names no Bangalore location anywhere (the legal jurisdiction clause in the Terms is awaiting the owner's decision)", () => {
    expect(hits(/bengaluru|bangalore|kanakapura|harohalli|562112/i)).toEqual([path.join("app", "terms", "page.tsx")]);
  });
  it("shows no brand statistics and no old farm call to action", () => {
    expect(hits(/StatRow|Acres of working farmland|Kinds of experience|Kinds of nature stay|Come see it for yourself/i)).toEqual([]);
  });
  it("has no Nature Stay page or link, and redirects the old address", () => {
    expect(fs.existsSync(path.join(SRC, "app/nature-stay"))).toBe(false);
    expect(hits(/href[=:]\s*["'`{]*\/nature-stay/)).toEqual([]);
    const hrefs = [...navLinks.flatMap((l) => [l.href, ...("children" in l ? l.children.map((c) => c.href) : [])]), ...Object.values(footerLinks).flatMap((g) => g.map((l) => l.href))] as string[];
    expect(hrefs).not.toContain("/nature-stay");
    expect(fs.readFileSync(path.join(ROOT, "next.config.ts"), "utf8")).toMatch(/source: "\/nature-stay", destination: "\/stays", permanent: true/);
  });
  it("does not present gardening or landscaping services as certainly available", () => {
    expect(hits(/landscaping studio works with|open to day visitors|come back with a plan and a quote/i)).toEqual([]);
  });
  it("does not describe stock photographs as pictures of Hasiru Nidhi", () => {
    expect(hits(/alt="[^"]*Hasiru Nidhi(?! home)[^"]*"/)).toEqual([]);
  });
  it("makes no network or verified-seller claim", () => {
    expect(hits(/nationwide|across India|verified (local )?(sellers?|providers?)/i)).toEqual([]);
  });
});

describe("experience categories", () => {
  it("lists exactly the activities the client named, in two confirmed categories", () => {
    expect(experienceCategories.map((c) => [c.name, c.activities.map((a) => a.name)])).toEqual([
      ["Creative & Cultural", ["Flower Art / Rangoli with Flowers", "Leaf Art", "Clay Pot Painting", "Mehndi with Natural Henna", "Seed Art", "Kolam Drawing Competition"]],
      ["Kids & Family Fun", ["Lagori", "Kite Making + Flying", "Tug of War"]],
    ]);
  });
  it("keeps the other four as unnamed placeholders, six distinct pictures in all", () => {
    expect(pendingCategories.map((c) => c.label)).toEqual(["Category 3", "Category 4", "Category 5", "Category 6"]);
    expect(new Set([...experienceCategories, ...pendingCategories].map((c) => c.image)).size).toBe(6);
  });
  it("states no price and pre-fills enquiries only for known activities", () => {
    expect(JSON.stringify(experienceCategories)).not.toMatch(/₹|\bINR\b|\bfree\b/i);
    expect(activityLabel("lagori")).toBe("Lagori (Kids & Family Fun)");
    expect(activityLabel("<script>")).toBeNull();
  });
  it("offers the six stay categories", () => {
    expect(stayCategories.map((c) => c.slug)).toEqual(["farm-stay", "village-homestay", "cottage", "eco-retreat", "family-getaway", "cycling-friendly"]);
  });
});
