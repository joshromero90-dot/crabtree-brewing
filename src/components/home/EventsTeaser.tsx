import { Button } from "@/components/ui/Button";
import { events } from "@/lib/site-config";
import { connection } from "next/server";
import { eventsThisWeek } from "@/lib/weekly-events";

export async function EventsTeaser() {
  // Evaluate the week at request time so it rolls over without another deploy.
  await connection();
  const weeklyEvents = eventsThisWeek(events);

  return (
    <section
      id="events"
      aria-labelledby="taproom-events-heading"
      className="grid scroll-mt-56 items-center gap-8 border-y-4 border-gold bg-blue-deep px-[5%] py-[clamp(2.5rem,6vw,4.75rem)] text-ink md:grid-cols-2 md:gap-[6%]"
    >
      <div>
        <p className="font-display text-sm font-bold tracking-[0.19em] uppercase">
          Happening at the Taproom
        </p>
        <h2 id="taproom-events-heading" className="mt-4 font-display text-[clamp(2.35rem,5.2vw,4.5rem)] font-bold leading-[0.94] tracking-[-0.055em] uppercase">
          See you at<br />Crabtree
        </h2>
        <div className="mt-8 sm:mt-12">
          <Button href="/events" variant="outline" onDark>
            Full Calendar
          </Button>
        </div>
      </div>

      <ul aria-label="This week's events" className="divide-y divide-ink/75 border-y border-ink/75">
        {weeklyEvents.map((event) => (
          <li key={event.slug} className="py-4 sm:py-5">
            <h3 className="text-base font-bold leading-tight sm:text-lg">
              {event.slug === "trivia-night" ? "Taproom Trivia" : event.title}
            </h3>
            <p className="mt-1.5 text-base sm:text-lg">
              {event.date} · {event.time}{event.slug === "trivia-night" && " · Free to play"}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
