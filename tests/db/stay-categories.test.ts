import { beforeAll, describe, expect, it } from "vitest";

import { stayCategories } from "../../src/lib/content";
import { as, categoryId, createDb, createUser, insertApprovedProperty, type Db } from "./harness";

/** The six category cards on Explore Stays must filter real property data, not merely change the address bar. */
let db: Db;

beforeAll(async () => {
  db = await createDb();
  const host = await createUser(db, "host@example.test", { account_type: "host" });
  for (const c of stayCategories) {
    const id = await insertApprovedProperty(db, host, { slug: `only-${c.slug}`, name: `Stay ${c.slug}` });
    await db.query("update public.properties set category_id = $2 where id = $1", [id, await categoryId(db, c.slug)]);
  }
  const draft = await insertApprovedProperty(db, host, { slug: "hidden-draft", name: "Hidden" });
  await db.query("update public.properties set status = 'draft' where id = $1", [draft]);
});

const bySlug = (category: string | null) =>
  as<{ slug: string }>(db, null, "select slug from public.search_properties(p_category => $1) order by slug", [category]).then((r) => r.map((x) => x.slug));

describe("Explore Stays category cards", () => {
  it.each(stayCategories.map((c) => c.slug))("%s exists in the database and returns only its own approved listing", async (slug) => {
    expect(await bySlug(slug)).toEqual([`only-${slug}`]);
  });
  it("returns every approved listing, and no draft, without a category", async () => {
    expect(await bySlug(null)).toEqual(stayCategories.map((c) => `only-${c.slug}`).sort());
  });
  it("returns nothing for an unknown category instead of ignoring it", async () => {
    expect(await bySlug("not-a-category")).toEqual([]);
  });
});
