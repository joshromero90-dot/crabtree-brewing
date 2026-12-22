import { NavLink } from "./NavLink";
import { Logo } from "./Logo";
import { StatusTicker } from "./StatusTicker";
import { MobileNav } from "./MobileNav";
import { ResponsiveHeader } from "./ResponsiveHeader";
import { site } from "@/lib/site-config";

const NAV = [
  { href: "/beer", label: "Beer" },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About" },
  { href: site.shopUrl, label: "Shop", external: true },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <ResponsiveHeader>
      <StatusTicker />
      <div className="border-b border-ink-3 bg-ink/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <Logo />
          <nav className="site-nav hidden items-center gap-6 lg:flex xl:gap-8">
            {NAV.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="font-sans text-xs font-semibold tracking-[0.18em] text-cream/60 uppercase border border-transparent px-2 py-1.5 transition-colors hover:border-gold hover:bg-gold/15 hover:text-cream focus-visible:border-gold focus-visible:bg-gold/15 focus-visible:text-cream active:bg-gold/25 aria-[current=page]:border-gold aria-[current=page]:bg-gold/15 aria-[current=page]:text-cream"
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <NavLink
            href="/taproom"
            className="site-button site-button-solid hidden shrink-0 border-2 border-gold bg-gold px-4 py-2 font-sans text-xs font-bold tracking-[0.15em] text-cream uppercase transition-colors hover:bg-transparent hover:text-gold-dim aria-[current=page]:hover:bg-gold aria-[current=page]:hover:text-cream lg:block"
          >
            Visit Us
          </NavLink>
          <MobileNav />
        </div>
      </div>
    </ResponsiveHeader>
  );
}
