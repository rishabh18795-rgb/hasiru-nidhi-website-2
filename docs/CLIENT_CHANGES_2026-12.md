# Client change document (4 pages): requirement checklist and open decisions

Source: "website changes-hasiru nidhi.pdf" and the owner's implementation brief of 1 December 2026.
Branch `marketplace/develop`. Staging and preview only. **Nothing in production, `main` or any database schema is changed.**

Backup taken before the work: `~/hasiru-backups/2026-12-01-client-redesign/` (Git bundle, source archive, staging data export)
and the local tag `backup/pre-client-redesign-2026-12-01`.

## 1. Requirement to implementation

| # | Requirement (PDF page) | Where | Status |
|---|---|---|---|
| 1 | Hero: "Hasiru Nidhi – A World Closer to Nature" and brand paragraph (p1) | `/` `src/app/page.tsx` | Done, exact wording. Replaces "Escape the City. Embrace Nature." and the old tagline |
| 2 | Our Philosophy: new title, two paragraphs, Cultivate / Slow Down / Reconnect (p1) | `/` | Done, exact |
| 3 | Four pillars: Stay, Experience, Grow, Design (p1) | `/` `src/lib/content.ts` | Done, exact. Cards link to `/stays`, `/experiences`, `/gardening`, `/landscaping` |
| 4 | Remove the Nature Stays section from the homepage (p1) | `/` | Done |
| 5 | "Wake Up Closer to Nature." copy (p1) | `/stays` | Done, exact. Placed on Explore Stays because the homepage section is removed (see decision A) |
| 6 | Explore Stays is the one page for discovery, filtering, booking (p1) | `/stays` | Done. Search, filters and booking logic unchanged |
| 7 | Six categories, horizontally scrollable, each applies its filter (p1) | `/stays` `category-scroller.tsx` | Done. Filter verified against property data (`tests/db/stay-categories.test.ts`) |
| 8 | Concise "How to Book" (p1) | `/stays#how-to-book` | Done. Duplicate instructions removed |
| 9 | Remove the Nature Stay page and links; keep old URLs working (p1) | `next.config.ts`, navigation, footer, sitemap | Done. `/nature-stay` and `/nature-stays` redirect permanently (308) to `/stays` |
| 10 | Marketplace copy (p1) | `/` `marketplace-showcase.tsx` | Done, exact, plus "Discover products as our marketplace grows." The section now shows even with no listings |
| 11 | Property owners copy and Become a Host / List Your Property (p1) | `/` | Done, exact |
| 12 | Why Hasiru Nidhi: 01 to 08 (p2) | `/` | Done, exact. Claims checked, see section 3 |
| 13 | Footer description (p4) | footer | Done, exact |
| 14 | No Bangalore locations (p2) | whole site | Done, except the Terms jurisdiction clause (decision B). Address and map removed |
| 15 | Experiences: six large image cards; category shows its activities (p2) | `/experiences`, `/experiences/[category]` | Two categories and nine activities done. Four categories are marked placeholders (decision C) |
| 16 | Activity descriptions, images, price and availability (p2) | category pages | Draft descriptions; "Photo to come" panels; no price or availability published (decisions C, D) |
| 17 | Path to stays and back to categories; enquiry (p2) | category pages | Done. "Enquire" pre-fills the contact form |
| 18 | About page: all ten sections (p3, p4) | `/about` | Done, client wording |
| 19 | Four values (p3) | `/about` | Done |
| 20 | Vision without claiming operations (p4) | `/about` | Done, client wording |
| 21 | Brand-wide closing call to action, three buttons (p4) | `cta-band.tsx` | Done. Replaces "Come see it for yourself." and the old default |
| 22 | Remove 12 / 8 / 6 statistics (p4) | `/about` | Done. The statistics component is deleted |
| 23 | Legal company name kept; location narrative removed (p4) | `/about`, footer | Done |
| 24 | No claims of a large network, verified sellers or wide availability (p4) | shop, services, vendor pages | "Verified seller/provider" wording replaced by "approved"; gardening wording softened |
| 25 | Distinct imagery; keep some farm images for the story (p4) | various | Partly. All current photographs are illustrative stock, not pictures of the farm (decision E) |

## 2. Routes

| Route | Change |
|---|---|
| `/nature-stay`, `/nature-stays` | Redirect to `/stays` (308) |
| `/experiences/creative-cultural`, `/experiences/kids-family-fun` | New |
| `/experiences/<anything else>` | 404 |
| `/`, `/stays`, `/experiences`, `/about`, `/contact` | Updated |

## 3. Claims checked against how the platform works

| Claim | Basis |
|---|---|
| Every property is reviewed before it goes live | Hosts cannot change a listing's status; only an administrator's review approves it. Later changes to name, description, type, city or state send it back for review. **Photo and price changes do not.** |
| The host confirms your stay | Bookings are requests until the host accepts |
| Confirmed dates are blocked | Database constraint: no two confirmed bookings of a property can overlap |
| Nightly rate, extra guest charges and fees shown before the request | Price breakdown in the booking panel |

## 4. Decisions needed from the owner or client

- **A. "Nature Stays" copy.** The document both rewrites the homepage Nature Stays section and asks to remove it. It was removed from the homepage and the new copy placed on Explore Stays. Confirm.
- **B. Terms jurisdiction clause** still names "Bengaluru, Karnataka". It is a legal term, so it was not edited. Ask your lawyer. Also confirm whether a registered address must appear on the site; set `NEXT_PUBLIC_BUSINESS_ADDRESS` to show one.
- **C. Experience categories 3 to 6** and their activities. The document refers to a shared PDF that does not list them.
- **D. Activity details:** approve the draft one-line descriptions; supply price, availability and who runs each activity.
- **E. Photographs:** supply photographs of the nine activities and of the farm, or approve sourcing licensed stock photographs.
- **F. Gardening and landscaping:** can the team accept and deliver enquiries today? The site now says the team will reply about what it can take on. The About page uses the client's "Connect with our team".
- **G. "Etc."** The document ends several activity lists with "etc." Supply any further activities.
- **H. Headline and tagline:** "Escape the City. Embrace Nature." and "Cultivating Nature, Creating Memories" are no longer shown. Confirm.
- **I. Business records:** the demo listings used for demo mode now have neutral place names. Real listings show whatever location their host enters.
