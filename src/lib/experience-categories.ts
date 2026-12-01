import { images } from "@/lib/content";

/**
 * The six experience categories the client asked for. Only two have been named and listed by the client (website change document, page 2);
 * the other four are deliberately placeholders until the client supplies them. Do not invent categories or activities here.
 *
 * Activity names are the client's. The one-line descriptions are DRAFTS awaiting client approval; they describe the activity only and
 * make no claim about price, schedule or availability, because none has been supplied.
 */
export interface Activity {
  slug: string;
  name: string;
  description: string;
  /** A photograph that really shows this activity. Left out until the client supplies one; the page then shows a marked placeholder. */
  image?: string;
}

export interface ExperienceCategory {
  slug: string;
  name: string;
  summary: string;
  image: string;
  activities: Activity[];
}

export const experienceCategories: ExperienceCategory[] = [
  {
    slug: "creative-cultural",
    name: "Creative & Cultural",
    summary: "Hands-on art and craft inspired by flowers, leaves, seeds, clay and local tradition.",
    image: images.eucalyptusBranch,
    activities: [
      { slug: "flower-rangoli", name: "Flower Art / Rangoli with Flowers", description: "Arrange petals and blooms into colourful rangoli patterns." },
      { slug: "leaf-art", name: "Leaf Art", description: "Turn leaves of different shapes and shades into pictures and designs." },
      { slug: "clay-pot-painting", name: "Clay Pot Painting", description: "Decorate a clay pot with your own colours and patterns." },
      { slug: "mehndi-natural-henna", name: "Mehndi with Natural Henna", description: "Hand designs drawn with natural henna paste." },
      { slug: "seed-art", name: "Seed Art", description: "Create pictures and patterns using seeds of many colours and sizes." },
      { slug: "kolam-drawing-competition", name: "Kolam Drawing Competition", description: "A friendly contest of kolam patterns drawn by hand." },
    ],
  },
  {
    slug: "kids-family-fun",
    name: "Kids & Family Fun",
    summary: "Traditional games and outdoor play that children and grown-ups can enjoy together.",
    image: images.kidsPlayingMisty,
    activities: [
      { slug: "lagori", name: "Lagori", description: "The traditional team game of knocking over a stack of stones and rebuilding it." },
      { slug: "kite-making-flying", name: "Kite Making + Flying", description: "Build a kite and then try it out in the open air." },
      { slug: "tug-of-war", name: "Tug of War", description: "Two teams, one rope: a classic test of teamwork." },
    ],
  },
];

/** Remaining categories, awaiting the client's list. The pictures are general nature scenes, not photographs of any offered activity. */
export const pendingCategories = [
  { key: "category-3", label: "Category 3", image: images.forestRoadGold },
  { key: "category-4", label: "Category 4", image: images.mistyHills },
  { key: "category-5", label: "Category 5", image: images.forestPath },
  { key: "category-6", label: "Category 6", image: images.milkyWay },
];

export const getExperienceCategory = (slug: string) => experienceCategories.find((c) => c.slug === slug);

/** "Activity (Category)" for a known activity slug, otherwise null. Used to pre-fill an enquiry without echoing arbitrary URL text. */
export function activityLabel(slug: string): string | null {
  for (const c of experienceCategories) {
    const a = c.activities.find((x) => x.slug === slug);
    if (a) return `${a.name} (${c.name})`;
  }
  return null;
}
