import Link from "next/link";
import { DICTIONARIES } from "@/content/i18n";
import { localePath, type Locale } from "@/content/locale";
import { CONTACT } from "@/content/site";

export function ContactPage({ locale }: { locale: Locale }) {
  const t = DICTIONARIES[locale].contact;
  return (
    <div className="shell py-14 md:py-20">
      <h1 className="text-3xl md:text-[42px] md:leading-tight">{t.pageTitle}</h1>
      <p className="mt-4 text-lg leading-8">{t.pageText}</p>
      <dl className="mt-10 grid gap-5 md:grid-cols-3">
        <div className="bg-mist p-7">
          <dt className="font-heading font-semibold text-ink">{t.email}</dt>
          <dd className="mt-2">
            <a href={`mailto:${CONTACT.email}`} className="break-words text-brand underline">
              {CONTACT.email}
            </a>
          </dd>
        </div>
        <div className="bg-mist p-7">
          <dt className="font-heading font-semibold text-ink">{t.phone}</dt>
          <dd className="mt-2">
            <a href={`tel:${CONTACT.phone}`} className="text-brand underline">
              <bdi dir="ltr">{CONTACT.phone}</bdi>
            </a>
          </dd>
        </div>
        <div className="bg-mist p-7">
          <dt className="font-heading font-semibold text-ink">{t.addressLabel}</dt>
          <dd className="mt-2">{t.address}</dd>
        </div>
      </dl>
      <Link
        href={localePath(locale, "/#meeting")}
        className="mt-10 inline-block bg-brand px-8 py-4 font-heading font-medium text-white hover:bg-brand-dark"
      >
        {t.book}
      </Link>
    </div>
  );
}
