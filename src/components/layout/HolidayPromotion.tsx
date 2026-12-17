"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { holidayReleaseParty as party } from "@/lib/site-config";

// December 24 at midnight in Greeley (Mountain Standard Time).
const EXPIRES_AT = Date.parse("2026-12-24T00:00:00-07:00");
const DISMISSED_KEY = "crabtree-holiday-release-2026-dismissed";

export function HolidayPromotion() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    const remaining = EXPIRES_AT - Date.now();
    if (!element || remaining <= 0) return;
    try {
      if (sessionStorage.getItem(DISMISSED_KEY) === "true") return;
    } catch {
      // The popup still works when browser storage is unavailable.
    }
    element.showModal();
    const timer = window.setTimeout(() => element.close(), remaining);
    return () => {
      window.clearTimeout(timer);
      element.close();
    };
  }, []);

  function dismiss() {
    try {
      sessionStorage.setItem(DISMISSED_KEY, "true");
    } catch {
      // Dismiss even when browser storage is unavailable.
    }
    dialog.current?.close();
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="holiday-promotion-title"
      onCancel={(event) => { event.preventDefault(); dismiss(); }}
      onClick={(event) => { if (event.target === event.currentTarget) dismiss(); }}
      className="today-promotion fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto border-2 border-gold bg-ink p-0 text-cream shadow-2xl backdrop:bg-black/65"
    >
      <div className="relative p-5 sm:p-8">
        <button type="button" autoFocus onClick={dismiss} aria-label="Close holiday announcement"
          className="absolute top-2 right-2 flex h-11 w-11 items-center justify-center text-2xl focus-visible:outline-2 focus-visible:outline-blue">
          ×
        </button>
        <h2 id="holiday-promotion-title" className="pr-10 font-display text-2xl uppercase sm:text-3xl">
          {party.title}
        </h2>
        <p className="mt-2 font-bold text-blue">{party.date} · {party.time}</p>
        <p className="mt-3 text-sm leading-relaxed">{party.description}</p>
        <Link href={`/events#${party.slug}`} onClick={dismiss}
          className="mt-4 inline-flex bg-gold px-5 py-3 text-sm font-bold text-cream focus-visible:outline-2 focus-visible:outline-blue">
          View event details
        </Link>
        <Image
          src="/gallery/holiday-ale-release-2026.webp"
          alt="Holiday Ale release poster with a festive snowman framed by holly and hops."
          width={1200}
          height={1553}
          sizes="(min-width: 640px) 576px, calc(100vw - 76px)"
          className="mt-5 h-auto w-full"
        />
      </div>
    </dialog>
  );
}
