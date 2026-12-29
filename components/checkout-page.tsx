import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CheckoutForm } from "@/components/checkout-form";
import { DICTIONARIES } from "@/content/i18n";
import { localePath, type Locale } from "@/content/locale";
import { deposit, isPackageId, PRICES, type PackageId } from "@/lib/packages";
import { paymentsEnabled } from "@/lib/paymob";

type Props = { locale: Locale; params: Promise<{ package: string }> };

/** The URL is read inside Suspense so the page frame is shared by every checkout link. */
export function CheckoutPage(props: Props) {
  return (
    <div className="shell min-h-[640px] py-14 md:py-20">
      <Suspense
        fallback={
          <h1 className="text-3xl md:text-[42px] md:leading-tight">
            {DICTIONARIES[props.locale].checkout.title}
          </h1>
        }
      >
        <SelectedPackage {...props} />
      </Suspense>
    </div>
  );
}

async function SelectedPackage({ locale, params }: Props) {
  const { package: id } = await params;
  if (!isPackageId(id)) notFound();
  return <Checkout locale={locale} id={id} />;
}

function Checkout({ locale, id }: { locale: Locale; id: PackageId }) {
  const { checkout: t, pricing } = DICTIONARIES[locale];
  const pack = pricing.items.find((item) => item.id === id)!;
  const money = (value: number) => `${value.toLocaleString("en-US")} ${t.currency}`;
  const due = deposit(id);
  const enabled = paymentsEnabled();

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
      <div>
        <h1 className="text-3xl md:text-[42px] md:leading-tight">{t.title}</h1>
        <p className="mt-4 mb-10 leading-7">{t.text}</p>
        {!enabled && (
          <p className="mb-8 border-s-4 border-sun bg-mist p-5 leading-7 text-ink">
            <strong>{t.soon.title}</strong> {t.soon.text}{" "}
            <Link href={localePath(locale, "/#meeting")} className="text-brand underline">
              {t.book}
            </Link>
          </p>
        )}
        <CheckoutForm
          id={id}
          locale={locale}
          t={t}
          payLabel={`${t.pay} ${money(due)}`}
          enabled={enabled}
        />
        <p className="mt-6 text-sm leading-6">
          {t.agree}{" "}
          <Link href={localePath(locale, "/terms")} className="text-brand underline">
            {t.terms}
          </Link>{" "}
          {t.and}{" "}
          <Link href={localePath(locale, "/refund")} className="text-brand underline">
            {t.refund}
          </Link>
          .
        </p>
      </div>
      <aside className="self-start bg-mist p-8">
        <h2 className="text-2xl">{pack.name}</h2>
        <p className="mt-3 leading-7">{pack.text}</p>
        <dl className="mt-6 space-y-3 border-t border-[#dcd6f5] pt-6">
          <div className="flex justify-between gap-4">
            <dt>{t.total}</dt>
            <dd>{money(PRICES[id])}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt>{t.later}</dt>
            <dd>{money(PRICES[id] - due)}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-[#dcd6f5] pt-4 text-lg font-bold text-ink">
            <dt>{t.now}</dt>
            <dd>{money(due)}</dd>
          </div>
        </dl>
        <p className="mt-6 text-sm leading-6">{t.excluded}</p>
      </aside>
    </div>
  );
}
