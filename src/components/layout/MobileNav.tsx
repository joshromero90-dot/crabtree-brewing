"use client";

import { NavLink } from "./NavLink";
import { useState } from "react";
import { site } from "@/lib/site-config";

const NAV = [
  { href: "/beer", label: "Beer" },
  { href: "/events", label: "Events" },
  { href: "/about", label: "About" },
  { href: site.shopUrl, label: "Shop", external: true },
  { href: "/contact", label: "Contact" },
];

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Toggle menu"
        className="flex h-9 w-9 flex-col items-center justify-center gap-[5px] border border-ink-3"
      >
        <span
          className={`h-[2px] w-4 bg-cream transition-transform ${open ? "translate-y-[7px] rotate-45" : ""}`}
        />
        <span className={`h-[2px] w-4 bg-cream transition-opacity ${open ? "opacity-0" : ""}`} />
        <span
          className={`h-[2px] w-4 bg-cream transition-transform ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute inset-x-0 top-full z-40 border-b border-ink-3 bg-ink px-6 py-6 shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
          <nav className="site-nav flex flex-col gap-3">
            {NAV.map((item) => (
              <NavLink
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="font-display text-2xl tracking-wide text-cream uppercase border border-transparent px-2 py-1.5 transition-colors hover:border-gold hover:bg-gold/15 hover:text-cream focus-visible:border-gold focus-visible:bg-gold/15 focus-visible:text-cream active:bg-gold/25 aria-[current=page]:border-gold aria-[current=page]:bg-gold/15 aria-[current=page]:text-cream"
              >
                {item.label}
              </NavLink>
            ))}
            <NavLink
              href="/taproom"
              onClick={() => setOpen(false)}
              className="site-button site-button-solid mt-2 w-fit border-2 border-gold bg-gold px-4 py-2 font-sans text-xs font-bold tracking-[0.15em] text-cream uppercase"
            >
              Visit Us
            </NavLink>
          </nav>
        </div>
      )}
    </div>
  );
}
