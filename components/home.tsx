import Image from "next/image";
import Link from "next/link";
import { BookingCalendar } from "@/components/booking-calendar";
import { ContactForm } from "@/components/contact-form";
import { Counter } from "@/components/counter";
import { HeroAnimation } from "@/components/hero-animation";
import { Faq } from "@/components/faq";
import { Reviews } from "@/components/reviews";
import { ServiceIcon } from "@/components/service-icon";
import type { Dictionary } from "@/content/en";
import { DICTIONARIES } from "@/content/i18n";
import { localePath, type Locale } from "@/content/locale";
import { BOOKING_LINK, CONTACT, SITE, TECH } from "@/content/site";

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/icon.png`,
  slogan: SITE.slogan,
};

export function Home({ locale }: { locale: Locale }) {
  const t = DICTIONARIES[locale];
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD).replace(/</g, "\\u003c") }}
      />
      <Hero t={t} />
      <Stats t={t} />
      <Services t={t} />
      <Tech t={t} />
      <Pricing t={t} locale={locale} />
      <Reviews t={t.reviews} />
      <Faq faq={t.faq} />
      <Meeting t={t} />
    </>
  );
}

type Props = { t: Dictionary };

function Hero({ t }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-night text-white">
      <Circuit />
      <div className="shell grid items-center gap-8 py-14 md:min-h-[min(80vh,720px)] md:grid-cols-2">
        <div>
          <p className="font-heading text-lg font-semibold">{t.tagline}</p>
          <h1 className="mt-4 text-4xl leading-tight text-balance text-white lg:text-[52px]">
            {t.hero.title}
          </h1>
          <p className="mt-5 max-w-lg text-lg leading-8 text-white/85">
            {t.hero.text}
          </p>
          <a
            href="#meeting"
            className="mt-9 inline-block bg-brand px-8 py-4 font-heading font-medium hover:bg-brand-dark"
          >
            {t.hero.cta}
          </a>
        </div>
        <HeroAnimation />
      </div>
    </section>
  );
}

/** Circuit-board traces behind the hero. */
function Circuit() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 720"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 -z-10 size-full text-[#c8322a] opacity-35"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M0 90h260l70 70h300l60-60h340l80 80h330M0 130h230l70 70h360l60-60h280l90 90h350M0 590h180l80-80h260M1440 560h-210l-90 90H820M1440 610h-190l-70 70H900M560 0v50l60 60M980 0v70l-50 50M0 540h150l60-60h180" />
      <g fill="currentColor" stroke="none">
        <circle cx="520" cy="510" r="6" />
        <circle cx="390" cy="480" r="6" />
        <circle cx="820" cy="650" r="6" />
        <circle cx="900" cy="680" r="6" />
        <circle cx="620" cy="110" r="6" />
        <circle cx="930" cy="120" r="6" />
      </g>
    </svg>
  );
}

function Stats({ t }: Props) {
  return (
    <section aria-label={t.stats.label} className="shell py-10">
      <dl className="grid gap-8 text-center sm:grid-cols-3">
        {t.stats.items.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse">
            <dt className="mt-1 text-lg">{stat.label}</dt>
            <dd className="font-heading text-5xl font-semibold text-ink">
              <Counter value={stat.value} suffix={stat.suffix} />
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Services({ t }: Props) {
  return (
    <section id="services" className="bg-mist py-16 md:py-20">
      <div className="shell">
        <h2 className="text-center text-3xl md:text-[42px]">{t.services.title}</h2>
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.services.items.map((service) => (
            <li key={service.title} className="bg-white p-8">
              <ServiceIcon name={service.icon} />
              <h3 className="mt-5 text-xl font-semibold">{service.title}</h3>
              <p className="mt-3 leading-7">{service.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Tech({ t }: Props) {
  const logos = (copy: boolean) =>
    TECH.map((tech) => (
      <li key={tech.name} className="relative mx-7 h-20 w-36 flex-none">
        <Image
          src={tech.src}
          alt={copy ? "" : tech.name}
          fill
          sizes="144px"
          loading="eager"
          className="object-contain"
        />
      </li>
    ));
  return (
    <section aria-label={t.techLabel} className="py-10">
      <div className="marquee" dir="ltr">
        <div>
          <ul className="flex">{logos(false)}</ul>
          <ul className="flex" aria-hidden="true" data-copy>
            {logos(true)}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Pricing({ t, locale }: Props & { locale: Locale }) {
  return (
    <section id="pricing" className="bg-mist py-16 md:py-20">
      <div className="shell">
        <h2 className="text-3xl md:text-[42px]">{t.pricing.title}</h2>
        <p className="mt-4 text-[17px]">
          {t.pricing.text}
        </p>
        <div className="mt-12 grid items-center gap-7 lg:grid-cols-3">
          {t.pricing.items.map((pack) => (
            <PackageCard key={pack.name} pack={pack} t={t} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}

function PackageCard({ pack, t, locale }: Props & { locale: Locale; pack: Dictionary["pricing"]["items"][number] }) {
  const { popular } = pack;
  return (
    <article
      className={`p-8 ${popular ? "bg-brand pt-0 text-white shadow-2xl shadow-brand/40" : "bg-white"}`}
    >
      {popular && (
        <p className="mb-6 inline-block bg-sun px-3.5 py-2 font-heading text-[13px] font-semibold text-ink">
          {t.pricing.popular}
        </p>
      )}
      <h3 className={`text-2xl ${popular ? "text-white" : ""}`}>{pack.name}</h3>
      <p
        className={`mt-5 font-heading text-5xl font-bold tracking-tight rtl:text-4xl rtl:tracking-normal ${popular ? "" : "text-brand"}`}
      >
        {pack.price}
      </p>
      <p className={`mt-3 text-xl ${popular ? "text-white/80" : "text-[#6b6f88]"}`}>
        <span className="sr-only">{t.pricing.original} </span>
        <s>{pack.was}</s>
      </p>
      <p
        className={`mt-3 inline-block px-3 py-1 font-heading text-sm font-semibold ${popular ? "bg-sun text-ink" : "bg-mist text-brand"}`}
      >
        {pack.save}
      </p>
      <p className="mt-6 leading-7">{pack.text}</p>
      <div className={`mt-6 border-t pt-5 ${popular ? "border-white/35" : "border-[#dcd6f5]"}`}>
        <div aria-hidden="true" className="flex gap-1.5">
          {t.services.items.map((service, i) => (
            <span
              key={service.title}
              className={`h-2 w-6 ${popular ? "bg-white" : "bg-brand"} ${i < pack.services ? "" : "opacity-25"}`}
            />
          ))}
        </div>
        <p
          className={`mt-3 font-heading text-sm font-semibold ${popular ? "text-white" : "text-ink"}`}
        >
          {pack.coverage}
        </p>
      </div>
      <div className="mt-7 grid gap-3 text-center font-heading font-semibold">
        <Link
          href={localePath(locale, `/checkout/${pack.id}`)}
          className={`px-5 py-3.5 ${popular ? "bg-sun text-ink hover:bg-white" : "bg-brand text-white hover:bg-brand-dark"}`}
        >
          {t.checkout.depositButton}
        </Link>
        <a
          href="#meeting"
          className={`border px-5 py-3.5 ${popular ? "border-white/60 text-white hover:bg-white/10" : "border-brand text-brand hover:bg-mist"}`}
        >
          {t.checkout.meetingFirst}
        </a>
      </div>
    </article>
  );
}

function Meeting({ t }: Props) {
  return (
    <section id="meeting" className="bg-mist py-16 md:py-20">
      <div className="shell">
        <h2 className="text-2xl text-brand md:text-3xl">{t.meeting.title}</h2>
        <p className="mt-4 mb-10 max-w-3xl leading-7">{t.meeting.text}</p>
        {BOOKING_LINK ? (
          <>
            <BookingCalendar link={BOOKING_LINK} loading={t.booking.loading} />
            <p className="mt-8 text-center">
              {t.booking.alternative}{" "}
              <a href={`mailto:${CONTACT.email}`} className="text-brand underline">
                {CONTACT.email}
              </a>
            </p>
          </>
        ) : (
          <ContactForm t={t.form} />
        )}
      </div>
    </section>
  );
}
