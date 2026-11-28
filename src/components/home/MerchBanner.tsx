import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site-config";
import Image from "next/image";

const PINT_GLASS_URL = "https://crabtree-brewing-company.square.site/product/crabtree-brewing-20th-anniversary-embossed-pint-glass/NRQVMQZHY3CJ6AHE52NRPAXA?cp=true&sa=false&sbp=false&q=false&category_id=3";

export function MerchBanner() {
  return (
    <section className="border-b-4 border-gold bg-blue-deep">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 lg:grid-cols-[1.2fr_1fr] lg:gap-16">
        <div>
          <span className="font-sans text-[11px] font-bold tracking-[0.3em] text-ink/60 uppercase">
            Shirts · Hats · Glassware
          </span>
          <h2 className="mt-3 font-display text-3xl tracking-wide text-ink uppercase sm:text-4xl">
            Take the Taproom Home
          </h2>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href={site.shopUrl} onDark external>
              Shop Merch
            </Button>
            <Button href={PINT_GLASS_URL} variant="outline" onDark external className="text-center">
              Shop 20th Anniversary Pint Glass
            </Button>
          </div>
        </div>
        <a
          href={PINT_GLASS_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Shop the 20th Anniversary Pint Glass (opens in a new tab)"
          className="block w-full max-w-md justify-self-center overflow-hidden border-2 border-gold/60 transition-colors hover:border-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold lg:justify-self-end"
        >
          <Image
            src="/gallery/20th-anniversary-pint-glasses.webp"
            alt="Three Crabtree 20th anniversary embossed pint glasses filled with dark, golden, and amber beer."
            width={1000}
            height={1000}
            sizes="(min-width: 1024px) 448px, (min-width: 640px) 448px, calc(100vw - 48px)"
            className="h-auto w-full"
          />
        </a>
      </div>
    </section>
  );
}
