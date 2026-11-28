import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { CategoryNav } from "@/components/beer/CategoryNav";
import { BackToTop } from "@/components/ui/BackToTop";
import { beers, beerCategoryOrder, mocktailMenu } from "@/lib/site-config";
import { slugify } from "@/lib/slugify";

const DESCRIPTION =
  "Explore the beer menu at Crabtree Brewing in Greeley, CO — blondes, sours, stouts, hard seltzers, seasonal beers, and non-alcoholic options. See what's pouring now.";

export const metadata: Metadata = {
  title: "Beer Menu: Pumpkin Beer & More",
  description: DESCRIPTION,
  alternates: { canonical: "/beer" },
  openGraph: {
    title: "Beer Menu | Crabtree Brewing Company",
    description: DESCRIPTION,
    url: "/beer",
    images: [{ url: "/gallery/hero-beers.jpg", width: 1600, height: 1067, alt: "Crabtree Brewing Company beers on tap" }],
  },
  twitter: {
    title: "Beer Menu | Crabtree Brewing Company",
    description: DESCRIPTION,
    images: ["/gallery/hero-beers.jpg"],
  },
};

export default function BeerPage() {
  const categories = beerCategoryOrder
    .map((category) => ({
      category,
      items: beers.filter((b) => b.category === category),
    }))
    .filter((c) => c.items.length > 0 || c.category === "Pale Ales");

  return (
    <>
      <PageHero
        eyebrow="20+ On Tap"
        title="Beer Menu"
        subtitle="Tap into over 20+ beer and non-alcoholic options. Pulled from the current tap list — always double check with the taproom for what's actually pouring today."
      />

      <CategoryNav categories={categories.map((c) => c.category)} />

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="flex flex-col gap-16">
          {categories.map(({ category, items }) => (
            <div key={category} id={slugify(category)} className="scroll-mt-[250px]">
              <h2 className="font-display text-2xl tracking-wide text-gold-dim uppercase">
                {category}
              </h2>
              <div className="mt-6 grid gap-px overflow-hidden border border-ink-3 sm:grid-cols-2">
                {category === "Pale Ales" && items.length === 0 && (
                  <div className="flex min-h-36 items-center justify-center bg-ink-2 p-7 sm:col-span-2">
                    <span className="beer-status-badge bg-blue font-sans text-[9px] font-bold tracking-[0.1em] text-ink uppercase">
                      Coming Soon
                    </span>
                  </div>
                )}
                {items.map((beer) => (
                  <div
                    key={beer.slug}
                    className="relative flex flex-col justify-between overflow-hidden bg-ink-2 p-7"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-2xl tracking-wide text-cream uppercase">
                          {beer.name}
                        </h3>
                        <span className="shrink-0 font-sans text-xs font-bold text-gold-dim">
                          {beer.abv}
                        </span>
                      </div>
                      <span className="mt-1 block font-sans text-[11px] font-bold tracking-[0.15em] text-blue uppercase">
                        {beer.style}
                      </span>
                      <p className={`mt-4 font-sans text-sm text-cream/50 ${beer.soldOut || beer.nowPouring ? "pr-28" : ""}`}>{beer.description}</p>
                    </div>
                    {beer.soldOut ? (
                      <span className="beer-status-badge absolute right-4 bottom-3 bg-blue font-sans text-[9px] font-bold tracking-[0.1em] text-ink uppercase">
                        Back Soon
                      </span>
                    ) : beer.nowPouring ? (
                      <span className="beer-status-badge absolute right-4 bottom-3 bg-gold font-sans text-[9px] font-bold tracking-[0.1em] text-cream uppercase">
                        Now Pouring!
                      </span>
                    ) : null}
                  </div>
                ))}
                {category === "Non-Alcoholic" && (
                  mocktailMenu.drinks.map((drink) => (
                    <div key={drink.name} className="bg-ink-2 p-7">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-2xl tracking-wide text-cream uppercase">
                          {drink.name}
                        </h3>
                        <span className="shrink-0 font-sans text-xs font-bold text-gold-dim">
                          0%
                        </span>
                      </div>
                      <span className="mt-1 block font-sans text-[11px] font-bold tracking-[0.15em] text-blue uppercase">
                        {mocktailMenu.title} · Mocktail
                      </span>
                      <p className="mt-4 font-sans text-sm text-cream/50">{drink.description}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <BackToTop />
    </>
  );
}
