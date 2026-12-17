import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { events } from "@/lib/site-config";

const DESCRIPTION =
  "Weekly trivia and poker nights plus seasonal releases at Crabtree Brewing's taproom in Greeley, CO. Looking for events in Greeley this week? Start here.";

export const metadata: Metadata = {
  title: "Events in Greeley, CO",
  description: DESCRIPTION,
  alternates: { canonical: "/events" },
  openGraph: {
    title: "Events in Greeley, CO | Crabtree Brewing Company",
    description: DESCRIPTION,
    url: "/events",
    images: [{ url: "/gallery/taphouse-05.jpg", width: 900, height: 598, alt: "A bartender serving guests at the busy Crabtree Brewing bar" }],
  },
  twitter: {
    title: "Events in Greeley, CO | Crabtree Brewing Company",
    description: DESCRIPTION,
    images: ["/gallery/taphouse-05.jpg"],
  },
};

export default function EventsPage() {
  return (
    <>
      {/* Dated Event markup belongs on individual event pages. Weekly
          listings here do not have reliable occurrence dates or unique URLs. */}
      <PageHero
        eyebrow="Taproom Calendar"
        title="Trivia & Events"
        subtitle="Weekly regulars and one-off specials. Check back — this list grows as we lock in the calendar."
      />

      <section className="mx-auto max-w-4xl px-6 py-16">
        <ul className="flex flex-col divide-y divide-ink-3 border-t border-b border-ink-3">
          {events.map((event) => (
            <li key={event.slug} id={event.slug} className="scroll-mt-72 flex flex-col gap-3 py-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="font-display text-2xl tracking-wide text-cream uppercase">
                    {event.title}
                  </h2>
                  {event.recurring && (
                    <span className="border border-blue px-2 py-0.5 font-sans text-[10px] font-bold tracking-[0.1em] text-blue uppercase">
                      Weekly
                    </span>
                  )}
                </div>
                <p className="mt-2 max-w-lg font-sans text-sm text-cream/50">
                  {event.description}
                </p>
              </div>
              <div className="shrink-0 sm:text-right">
                <div className="font-sans text-sm font-bold tracking-[0.05em] text-gold-dim uppercase">
                  {event.date}
                </div>
                <div className="font-sans text-sm text-cream/40">{event.time}</div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
