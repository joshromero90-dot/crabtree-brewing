import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="relative isolate grid min-h-[30rem] place-items-center overflow-hidden bg-blue-deep px-5 py-16 text-center text-ink sm:min-h-[37rem]">
      <Image
        src="/gallery/crabtree-taphouse-hero.webp"
        alt="Inside the Crabtree taphouse, with a brick bar, warm pendant lights, and wood tables"
        fill
        sizes="(min-width: 1280px) 1180px, 100vw"
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-b from-blue-deep/25 via-[#0b2233]/55 to-[#0b2233]/85" aria-hidden="true" />
      <div className="relative">
        <p className="text-xs font-bold tracking-[0.2em] uppercase">
          Est. {site.established} · Greeley, Colorado
        </p>
        <h1 className="mt-5 font-display text-[clamp(2.9rem,9vw,8.25rem)] leading-[0.9] tracking-[-0.055em] [text-shadow:3px_4px_0_#0e4368,5px_6px_0_#76500f]">
          Crabtree <span className="block">Brewing Co.</span>
        </h1>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/beer" onDark>View Beer Menu</Button>
          <Button href="/taproom" variant="outline" onDark>Plan Your Visit</Button>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-4 bg-ink [clip-path:polygon(0_55%,8%_27%,17%_56%,29%_20%,40%_47%,52%_12%,65%_44%,78%_19%,90%_53%,100%_26%,100%_100%,0_100%)]" aria-hidden="true" />
    </section>
  );
}
