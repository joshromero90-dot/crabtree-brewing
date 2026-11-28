"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { isPromotionDay, PROMOTION_DATE } from "@/lib/promotion";

const DISMISSED_KEY = `crabtree-promotion-dismissed-${PROMOTION_DATE}`;

export function TodayPromotion() {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    let dismissed = false;
    try { dismissed = sessionStorage.getItem(DISMISSED_KEY) === "true"; } catch {}
    if (!isPromotionDay() || dismissed) return;
    element.showModal();
    // Remove an already-open promotion after midnight, even on an idle tab.
    const timer = window.setInterval(() => {
      if (!isPromotionDay()) {
        element.close();
        clearInterval(timer);
      }
    }, 1000);
    const stopTimer = () => clearInterval(timer);
    element.addEventListener("close", stopTimer);
    return () => {
      clearInterval(timer);
      element.removeEventListener("close", stopTimer);
      element.close();
    };
  }, []);

  function dismiss() {
    try { sessionStorage.setItem(DISMISSED_KEY, "true"); } catch {}
    dialog.current?.close();
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="today-promotion-title"
      aria-describedby="today-promotion-intro"
      onCancel={(event) => { event.preventDefault(); dismiss(); }}
      onClick={(event) => { if (event.target === event.currentTarget) dismiss(); }}
      className="today-promotion fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto border-2 border-gold bg-ink p-0 text-cream shadow-2xl backdrop:bg-black/65"
    >
      <div className="relative p-6 sm:p-10">
        <button
          type="button"
          autoFocus
          onClick={dismiss}
          aria-label="Close promotion"
          className="absolute top-2 right-2 flex h-11 w-11 items-center justify-center text-2xl text-cream focus-visible:outline-2 focus-visible:outline-blue"
        >
          ×
        </button>
        <p className="pr-8 font-sans text-sm font-bold tracking-[0.15em] text-blue uppercase">
          Today only · November 28
        </p>
        <h2 id="today-promotion-title" className="mt-3 pr-4 font-display text-4xl sm:text-5xl leading-tight uppercase">
          Small Business Saturday at Crabtree!
        </h2>
        <p id="today-promotion-intro" className="mt-4 text-base leading-relaxed sm:text-lg text-cream/80">
          Shop local, support your favorite local brewery, and score some great deals!
        </p>
        <ul className="mt-6 space-y-5 border-y border-ink-3 py-6 text-base leading-relaxed sm:text-lg">
          <li>
            <h3 className="font-bold text-blue uppercase">Spend $20, get entered!</h3>
            <p className="mt-1">Every $20 spent earns you an entry to win a holiday sweatshirt AND a 4-pack!</p>
          </li>
          <li>
            <h3 className="font-bold text-blue uppercase">20% off all 4-packs!</h3>
          </li>
          <li>
            <h3 className="font-bold text-blue uppercase">Free pint glass!</h3>
            <p className="mt-1">Get one FREE pint glass for every $20 spent on Crabtree merch!</p>
          </li>
        </ul>
        <p className="mt-5 text-base leading-relaxed sm:text-lg text-cream/80">
          Come grab some beer, pick up some Crabtree gear, and get a little holiday shopping done while supporting local!
        </p>
        <p className="mt-4 font-sans text-sm font-bold tracking-wide text-blue uppercase">
          Shop small. Drink local. Support Crabtree!
        </p>
        <Image
          src="/gallery/small-business-saturday-2026-original.webp"
          alt="Two people showing a holiday sweatshirt and a four-pack in the Crabtree taproom."
          width={1200}
          height={900}
          sizes="(min-width: 640px) 480px, calc(100vw - 80px)"
          className="mx-auto mt-6 h-auto w-full max-w-[480px] border border-ink-3"
        />
        <button type="button" onClick={dismiss} className="mt-6 w-full border-2 border-gold bg-gold px-5 py-4 text-sm font-bold tracking-widest uppercase focus-visible:outline-2 focus-visible:outline-blue">
          Continue to the website
        </button>
      </div>
    </dialog>
  );
}
