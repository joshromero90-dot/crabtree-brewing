const FAQS: { question: string; answer: string; link?: { href: string; text: string } }[] = [
  {
    question: "What are Crabtree Brewing's taproom hours?",
    answer:
      "We're open every day except Monday — Tuesday, Wednesday, and Thursday from 2 PM, and Friday, Saturday, and Sunday from noon. Sunday hours are noon–8 PM. See the full schedule on our Taproom page for other closing times.",
  },
  {
    question: "Where is Crabtree Brewing located?",
    answer:
      "Our taproom is at 2961 29th St, Greeley, CO 80631 — Greeley's original production brewery, pouring since 2006.",
  },
  {
    question: "Is Crabtree Brewing dog and family friendly?",
    answer:
      "You bet — the whole family is welcome throughout the taproom. Good dogs are welcome too, out on the patio: leash on, best behavior on, tail wags encouraged.",
  },
  {
    question: "Is outside food allowed?",
    answer:
      "No. Outside food and water bottles are not allowed, as we now have an in-house kitchen operated by Rubbin' Butts BBQ. Follow them on Facebook by",
    link: {
      href: "https://www.facebook.com/share/19n4gWe3ou/?mibextid=wwXIfr",
      text: "clicking here!",
    },
  },
  {
    question: "Does Crabtree Brewing have events?",
    answer:
      "Yes — trivia night is every Wednesday at 7 PM, and we host seasonal releases. See the full events calendar for what's coming up.",
  },
  {
    question: "How many beers does Crabtree Brewing have on tap?",
    answer:
      "20+ beers across blondes, pilsners, IPAs, sours, ambers, and stouts, plus seasonal releases like our fall pumpkin beer. See the full beer menu for what's pouring now.",
  },
];

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: [faq.answer, faq.link?.text].filter(Boolean).join(" ") },
  })),
};

export function TaproomFAQ() {
  return (
    <>
      <section className="border-t border-ink-3 bg-ink-2">
        <div className="mx-auto max-w-3xl px-6 py-16">
          <h2 className="font-display text-3xl tracking-wide text-cream uppercase">
            Frequently Asked Questions
          </h2>
          <div className="mt-8 flex flex-col divide-y divide-ink-3 border-t border-b border-ink-3">
            {FAQS.map((faq) => (
              <div key={faq.question} className="py-6">
                <h3 className="font-sans text-base font-bold text-cream">{faq.question}</h3>
                <p className="mt-2 font-sans text-sm text-cream/60">
                  {faq.answer}
                  {faq.link && (
                    <>
                      {" "}
                      <a
                        href={faq.link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-deep underline underline-offset-4 hover:text-gold-dim focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-deep"
                      >
                        {faq.link.text}
                      </a>
                    </>
                  )}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
    </>
  );
}
