import Link from "next/link";
import type { ReactNode } from "react";

/** Internal destinations the marketing site can link a call to action to. */
type MarketingRoute =
  | "/"
  | "/pricing"
  | "/features"
  | "/how-it-works"
  | "/customers"
  | "/contact"
  | "/about"
  | "/solutions"
  | "/resources"
  | "/register";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  natural = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  /**
   * At 1200px and below — the range where image-based sections stack their
   * image under the text — drop the max-width and balanced wrapping so the
   * text runs naturally full width. From 1201px the original constrained
   * style is kept.
   */
  natural?: boolean;
}) {
  const width = natural
    ? align === "center"
      ? "mx-auto text-center min-[1201px]:max-w-3xl"
      : "min-[1201px]:max-w-2xl"
    : align === "center"
      ? "mx-auto max-w-3xl text-center"
      : "max-w-2xl";

  const headingWrap = natural ? "text-wrap min-[1201px]:text-balance" : "text-balance";
  const descriptionWrap = natural ? "text-wrap min-[1201px]:text-pretty" : "text-pretty";

  return (
    <div className={width}>
      <span className={align === "center" ? "rule-brass mx-auto mb-5" : "rule-brass mb-5"} />
      <p className="eyebrow">{eyebrow}</p>
      <h2 className={`mt-4 text-3xl leading-[1.14] sm:text-[2.5rem] ${headingWrap}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg ${descriptionWrap}`}>
          {description}
        </p>
      )}
    </div>
  );
}

export function MetricBand({
  items,
}: {
  items: Array<{ value: string; label: string; detail?: string }>;
}) {
  return (
    <dl className="grid grid-cols-2 overflow-hidden border-y border-line lg:grid-cols-4">
      {items.map((item, index) => (
        <div
          key={item.label}
          className={
            "group min-h-44 border-line px-5 py-7 transition-colors duration-300 hover:bg-background/60 sm:px-7 sm:py-8 lg:min-h-48 lg:px-8 " +
            (index % 2 === 1 ? "border-l " : "") +
            (index >= 2 ? "border-t lg:border-t-0 " : "") +
            (index % 4 !== 0 ? "lg:border-l " : "")
          }
        >
          <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {item.label}
          </dt>
          <dd className="mt-4 font-display text-5xl leading-none transition-colors duration-300 group-hover:text-brass-soft sm:text-6xl">
            {item.value}
          </dd>
          {item.detail && (
            <p className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">{item.detail}</p>
          )}
        </div>
      ))}
    </dl>
  );
}

export function ClosingCta({
  title,
  description,
  primary,
  secondary,
}: {
  title: string;
  description: string;
  primary?: { label: string; to: MarketingRoute };
  secondary?: { label: string; to: MarketingRoute };
}) {
  return (
    <section className="closing-glow relative isolate overflow-hidden bg-primary py-24 sm:py-32">
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <span className="rule-brass mx-auto mb-6" />
        <p className="eyebrow">Your business, ready for what is next</p>
        <h2 className="mt-5 font-display text-3xl leading-[1.12] text-balance text-primary-foreground sm:text-[2.75rem]">
          {title}
        </h2>
        <p className="mx-auto mt-6 max-w-[58ch] text-lg leading-relaxed text-pretty text-primary-foreground/70">
          {description}
        </p>
        <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <Link
            href={primary ? primary.to : "/register"}
            className="w-full rounded-full bg-brass px-8 py-4 text-center text-sm font-semibold text-primary transition-transform duration-300 hover:-translate-y-0.5 hover:bg-primary-foreground sm:w-auto"
          >
            {primary ? primary.label : "Get Your Business Software"}
          </Link>
          {secondary && (
            <Link
              href={secondary.to}
              className="w-full rounded-full px-8 py-4 text-center text-sm font-semibold text-primary-foreground ring-1 ring-primary-foreground/25 transition-colors hover:bg-primary-foreground/10 sm:w-auto"
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}