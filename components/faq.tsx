import type { Dictionary } from "@/content/en";

export function Faq({ faq }: { faq: Dictionary["faq"] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  return (
    <section id="faq" className="shell grid gap-10 py-16 md:py-20 lg:grid-cols-[1fr_2fr]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <div>
        <h2 className="text-3xl text-balance md:text-[42px] md:leading-tight">{faq.title}</h2>
        <p className="mt-4 text-[17px]">{faq.text}</p>
      </div>
      <div className="border-t border-[#dcd6f5]">
        {faq.items.map((item) => (
          <details key={item.question} name="faq" className="group border-b border-[#dcd6f5]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-heading text-lg font-semibold text-ink hover:text-brand [&::-webkit-details-marker]:hidden">
              {item.question}
              <svg
                viewBox="0 0 24 24"
                className="size-6 flex-none text-brand transition-transform group-open:rotate-45 motion-reduce:transition-none"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <p className="max-w-2xl pb-6 leading-7">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
