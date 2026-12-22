import Image from "next/image";

export function PageHero({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b-4 border-gold bg-blue-deep text-ink">
      <div
        className="pointer-events-none absolute top-1/2 -right-24 h-[320px] w-[320px] -translate-y-1/2 opacity-[0.14] sm:-right-32 sm:h-[420px] sm:w-[420px] lg:-right-40 lg:h-[520px] lg:w-[520px]"
        aria-hidden
      >
        <Image src="/logo.png" alt="" fill className="object-contain" />
      </div>

      <div className="relative mx-auto max-w-7xl px-[5%] py-14 sm:py-20">
        <p className="font-display text-xs font-bold tracking-[0.19em] text-gold">{eyebrow}</p>
        <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,6rem)] leading-none tracking-[-0.055em] text-ink [text-shadow:2px_3px_0_#102f43]">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-5 max-w-2xl text-balance font-sans text-base text-ink/90 sm:text-lg">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
