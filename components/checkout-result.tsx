import Link from "next/link";
import { Suspense } from "react";
import { DICTIONARIES } from "@/content/i18n";
import { localePath, type Locale } from "@/content/locale";
import { CONTACT } from "@/content/site";
import { readResult } from "@/lib/paymob";

type Props = {
  locale: Locale;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export function CheckoutResult(props: Props) {
  return (
    <div className="shell max-w-2xl py-20 text-center md:py-28">
      <Suspense fallback={<p>{DICTIONARIES[props.locale].checkout.checking}</p>}>
        <Result {...props} />
      </Suspense>
    </div>
  );
}

async function Result({ locale, searchParams }: Props) {
  const result = readResult(await searchParams);
  const t = DICTIONARIES[locale].checkout;
  const message = t.results[result.status];
  const next =
    result.status === "failed"
      ? { path: "/#pricing", label: t.retry }
      : { path: "/#meeting", label: t.book };

  return (
    <>
      <h1 className="text-3xl md:text-[42px] md:leading-tight">{message.title}</h1>
      <p className="mt-5 text-lg leading-8">{message.text}</p>
      {result.status !== "unverified" && (
        <p className="mt-6 inline-block bg-mist px-6 py-4 text-ink">
          {result.amount.toLocaleString("en-US")} {t.currency} · {t.reference}{" "}
          <bdi>{result.id}</bdi>
        </p>
      )}
      <p className="mt-8">
        <Link
          href={localePath(locale, next.path)}
          className="inline-block bg-brand px-8 py-4 font-heading font-medium text-white hover:bg-brand-dark"
        >
          {next.label}
        </Link>
      </p>
      <p className="mt-6">
        <a href={`mailto:${CONTACT.email}`} className="text-brand underline">
          {CONTACT.email}
        </a>
      </p>
    </>
  );
}
