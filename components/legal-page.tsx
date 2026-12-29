import { DICTIONARIES } from "@/content/i18n";
import type { Locale } from "@/content/locale";
import type { LegalDocument } from "@/content/legal/types";

export function LegalPage({ locale, document }: { locale: Locale; document: LegalDocument }) {
  const t = DICTIONARIES[locale].legal;
  return (
    <>
      <div className="bg-ink py-14 text-white md:py-20">
        <div className="shell">
          <p className="font-heading font-semibold text-sun">{t.kicker}</p>
          <h1 className="mt-3 text-4xl text-white md:text-5xl">{document.title}</h1>
          <p className="mt-4 text-lg text-white/85">{document.description}</p>
          <p className="mt-4 text-sm text-white/75">{t.updated}: {document.updated}</p>
        </div>
      </div>
      <div className="shell grid gap-12 py-14 lg:grid-cols-[260px_1fr]">
        <nav aria-label={t.contents} className="self-start lg:sticky lg:top-28">
          <h2 className="mb-3 text-lg">{t.contents}</h2>
          <ol className="list-decimal space-y-2 ps-8 text-[15px] lg:max-h-[70vh] lg:overflow-y-auto">
            {document.sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`} className="hover:text-brand hover:underline">
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="legal-body max-w-3xl min-w-0">
          <div className="bg-mist p-6">
            <strong>{t.summary}</strong>
            <p>{document.summary}</p>
          </div>
          {document.sections.map((section, i) => (
            <section key={section.id} id={section.id} className="mt-10">
              <h2 className="text-2xl">
                {i + 1}. {section.title}
              </h2>
              {section.body}
            </section>
          ))}
        </article>
      </div>
    </>
  );
}
