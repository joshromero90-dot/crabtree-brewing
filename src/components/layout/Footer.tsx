import Link from "next/link";
import { site } from "@/lib/site-config";
import { formatHour } from "@/lib/hours";

export function Footer() {
  return (
    <footer className="border-t-4 border-gold bg-blue-deep">
      <div className="mx-auto max-w-[1180px] px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="font-display text-2xl tracking-wide text-ink uppercase">
              Crabtree
            </span>
            <p className="mt-3 max-w-xs font-sans text-sm text-ink/85">
              Greeley&rsquo;s original production brewery; proud to pour quality beer and
              foster genuine community since {site.established}.
            </p>
          </div>

          <div>
            <h3 className="font-sans text-[11px] font-bold tracking-[0.25em] text-gold uppercase">
              Taproom
            </h3>
            <address className="mt-3 flex flex-col gap-1 font-sans text-sm text-ink/90 not-italic">
              <a href={site.address.mapsHref} className="hover:text-ink" target="_blank">
                {site.address.line1}
                <br />
                {site.address.city}, {site.address.state} {site.address.zip}
              </a>
              <a href={site.phoneHref} className="mt-2 hover:text-ink">
                {site.phone}
              </a>
            </address>
          </div>

          <div>
            <h3 className="font-sans text-[11px] font-bold tracking-[0.25em] text-gold uppercase">
              Hours
            </h3>
            <ul className="mt-3 flex flex-col gap-1 font-sans text-sm text-ink/90">
              {site.hours.map((h) => (
                <li key={h.day} className="flex justify-between gap-6">
                  <span>{h.day}</span>
                  <span>
                    {h.open === null
                      ? "Closed"
                      : `${formatHour(h.open)}–${formatHour(h.close)}`}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-sans text-[11px] font-bold tracking-[0.25em] text-gold uppercase">
              Explore
            </h3>
            <ul className="mt-3 flex flex-col gap-2 font-sans text-sm text-ink/90">
              {[
                { href: "/beer", label: "Beer Menu" },
                { href: "/events", label: "Events" },
                { href: site.shopUrl, label: "Shop", external: true },
                { href: "/about", label: "Our Story" },
                { href: "/contact", label: "Contact" },
              ].map(({ href, label, external }) => (
                <li key={href}>
                  <Link
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="hover:text-ink"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-4">
              <a
                href={site.social.instagram}
                target="_blank"
                className="font-sans text-[11px] font-semibold tracking-[0.15em] text-ink/85 uppercase hover:text-gold"
              >
                Instagram
              </a>
              <a
                href={site.social.facebook}
                target="_blank"
                className="font-sans text-[11px] font-semibold tracking-[0.15em] text-ink/85 uppercase hover:text-gold"
              >
                Facebook
              </a>
              <a
                href={site.social.untappd}
                target="_blank"
                className="font-sans text-[11px] font-semibold tracking-[0.15em] text-ink/85 uppercase hover:text-gold"
              >
                Untappd
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-ink/35 pt-6 font-sans text-xs text-ink/75 sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {new Date().getFullYear()} {site.name}. Est. {site.established}. Drink
            responsibly.
          </span>
          <span>Greeley, Colorado</span>
        </div>
      </div>
    </footer>
  );
}
