import type { Dictionary } from "@/content/en";
import { REVIEWS, type Review } from "@/content/reviews";

const AVATAR_COLORS = ["#5b2ee8", "#0f8a5f", "#c8492a", "#2a5bd7", "#8a3fd1", "#b5620f"];

/** Zero-width non-joiner keeps Arabic initials from connecting into one glyph. */
const initials = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("\u200c");

type Labels = Dictionary["reviews"];

function Card({ review, color, t }: { review: Review; color: string; t: Labels }) {
  const arabic = review.lang === "ar";
  return (
    <article
      lang={review.lang}
      dir={arabic ? "rtl" : "ltr"}
      className={`mr-6 flex w-[300px] flex-none flex-col bg-white p-6 sm:w-[380px] sm:p-7 ${arabic ? "font-arabic" : "font-latin"}`}
    >
      <div
        role="img"
        aria-label={t.stars}
        className="mb-3 text-lg leading-none tracking-[3px] text-brand"
      >
        ★★★★★
      </div>
      <p className="mb-5 flex-1 leading-7 text-[#2b2f48]">{review.text}</p>
      <span className="mb-5 self-start bg-mist px-2.5 py-1 text-[13px] font-semibold text-brand">
        {review.service}
      </span>
      <div className="flex items-center gap-3.5 border-t border-[#e7e3f8] pt-4 text-sm">
        <span
          aria-hidden="true"
          className="grid size-12 flex-none place-items-center rounded-full font-semibold text-white"
          style={{ backgroundColor: color }}
        >
          {initials(review.name)}
        </span>
        <div>
          <strong className="block text-base text-ink">{review.name}</strong>
          <span className="block">{review.role}</span>
          <span className="block">{review.place}</span>
        </div>
      </div>
    </article>
  );
}

type RowProps = { reviews: Review[]; offset: number; reverse?: boolean; t: Labels };

function Row({ reviews, offset, reverse, t }: RowProps) {
  const cards = reviews.map((review, i) => (
    <Card
      key={review.name}
      review={review}
      t={t}
      color={AVATAR_COLORS[(i + offset) % AVATAR_COLORS.length]}
    />
  ));
  return (
    <div className="marquee" dir="ltr" tabIndex={0} role="group" aria-label={t.label}>
      <div className={reverse ? "[animation-direction:reverse]" : undefined}>
        <div className="flex">{cards}</div>
        <div className="flex" aria-hidden="true" data-copy>
          {cards}
        </div>
      </div>
    </div>
  );
}

export function Reviews({ t }: { t: Labels }) {
  const half = Math.ceil(REVIEWS.length / 2);
  return (
    <section id="reviews" className="overflow-hidden bg-ink py-16 md:py-20">
      <div className="shell mb-12">
        <h2 className="text-3xl text-white md:text-[42px] md:leading-tight">{t.title}</h2>
        <p className="mt-3 text-[17px] text-[#b9bcd6]">
          {t.text}
        </p>
      </div>
      <div className="space-y-6">
        <Row reviews={REVIEWS.slice(0, half)} offset={0} t={t} />
        <Row reviews={REVIEWS.slice(half)} offset={half} reverse t={t} />
      </div>
    </section>
  );
}
