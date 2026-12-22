import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site-config";
import Image from "next/image";

export function AboutTeaser() {
  return (
    <section className="relative overflow-hidden border-b border-ink-3 bg-ink">
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-[21fr_23fr] lg:gap-16">
        <div className="max-w-2xl">
          <Eyebrow>Since {site.established}</Eyebrow>
          <h2 className="mt-4 font-display text-4xl leading-none tracking-[-0.04em] text-blue-deep sm:text-6xl">
            Greeley&rsquo;s OG Brewery
          </h2>
          <p className="mt-6 font-sans text-base text-cream/60">
            What started as a homebrewing habit in {site.established} became Greeley&rsquo;s
            original production brewery. Today, it&rsquo;s a beloved Greeley institution that
            provides great beer and a great spot to hang out and meet new friends. Come for
            the brew, stay for the vibes.
          </p>
          <div className="mt-8">
            <Button href="/about" variant="outline">
              Our Story
            </Button>
          </div>
        </div>
        <figure className="w-full max-w-[589px] justify-self-center lg:justify-self-end">
          <div className="overflow-hidden border-2 border-ink-3 shadow-lg">
            <Image
              src="/gallery/oktobrewfest-2026-booth.webp"
              alt="Three people raising beers at Crabtree Brewing's autumn-decorated booth at OktoBrewfest 2026"
              width={1400}
              height={1050}
              sizes="(min-width: 1228px) 558px, (min-width: 1024px) calc(52.27vw - 84px), (min-width: 640px) min(589px, calc(100vw - 96px)), calc(100vw - 64px)"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-3 font-sans text-xs tracking-wide text-cream/60">
            OktoBrewfest 2026
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
