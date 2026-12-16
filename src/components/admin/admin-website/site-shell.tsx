import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, type LucideIcon } from "lucide-react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

type HeroCta = { label: string; to: string };

type HeroPanelData = {
  title?: string;
  badge?: string;
  items: Array<{ icon: LucideIcon; label: string }>;
  link?: HeroCta;
};

export const BANNER_VIEWPORT_HEIGHT_CLASS = "min-h-[calc(100svh-4rem)]";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="avivane-site min-h-screen bg-background">
      <SiteHeader />
      {/* `overflow-x-clip` keeps decorative bleeds (glows, badges offset past
          their card) from widening the document, which otherwise leaves an
          empty strip on the right of the page when the browser is zoomed out.
          It is scoped to <main> so the sticky header is unaffected. */}
      <main className="overflow-x-clip">{children}</main>
      <SiteFooter />
    </div>
  );
}

export function HeroShell({
  eyebrow,
  topRight = "Beauty & Wellness Platform",
  image,
  imageAlt,
  imagePrompt,
  videoSrc,
  poster,
  children,
  bottom,
  heightClassName = BANNER_VIEWPORT_HEIGHT_CLASS,
}: {
  eyebrow: string;
  topRight?: string;
  image?: string;
  imageAlt?: string;
  /** When set, the banner image is replaced by a prompt placeholder. */
  imagePrompt?: string;
  videoSrc?: string;
  poster?: string;
  children: ReactNode;
  bottom?: ReactNode;
  heightClassName?: string;
}) {
  return (
    <section
      className={
        "page-banner relative isolate flex " +
        heightClassName +
        " flex-col overflow-hidden bg-primary"
      }
    >
      {imagePrompt ? (
        <div className="absolute inset-0 bg-primary" aria-hidden="true" />
      ) : videoSrc ? (
        <>
          {poster && (
            <img
              src={poster}
              alt={imageAlt ?? ""}
              width={1920}
              height={1088}
              className="banner-image absolute inset-0 h-full w-full object-cover sm:hidden"
            />
          )}
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            aria-label={imageAlt}
            className="banner-image absolute inset-0 h-full w-full object-cover hidden sm:block"
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        </>
      ) : (
        <img
          src={image}
          alt={imageAlt ?? ""}
          width={1920}
          height={1088}
          className="banner-image absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div className="banner-shade absolute inset-0" />

      {/* Same container as the header (mx-auto max-w-7xl with the shared
          content width): the frame lines up with the header and page-section
          content by construction, and the inner padding keeps the banner inset. */}
      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 py-6">
        <div className="flex flex-1 flex-col border border-primary-foreground/15 px-4 pb-4 pt-6 sm:px-4 sm:pb-8 lg:px-6">
          <div className="anim-rise flex items-center justify-between border-b border-primary-foreground/20 pb-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-primary-foreground/70">
              Fyncho <span className="mx-2 text-brass">/</span> {eyebrow}
            </p>
            <p className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-primary-foreground/50 sm:block">
              {topRight}
            </p>
          </div>

          <div className="flex flex-1 flex-col justify-center py-10 lg:py-14">{children}</div>

          {bottom && (
            <div className="anim-rise-4 border-t border-primary-foreground/20 pt-5">
              {bottom}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * The floating "what's included" card shown on the right of a hero. Shared by
 * the homepage hero and every PageHero so the panel is maintained in one place.
 */
export function HeroPanel({ title, badge, items, link }: HeroPanelData) {
  return (
    <aside
      aria-label={title ?? "What is included"}
      className="anim-rise-4 hidden lg:col-span-4 lg:block"
    >
      <div className="float-soft rounded-2xl border border-primary-foreground/15 bg-primary/35 p-5 shadow-lift backdrop-blur-md">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-primary-foreground/55">
            {title ?? "Inside the platform"}
          </p>
          {badge && (
            <span className="rounded-full bg-brass/15 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-brass">
              {badge}
            </span>
          )}
        </div>

        <ul className="mt-4 grid grid-cols-2 gap-2">
          {items.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex min-h-12 items-center gap-2.5 rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 px-3 py-2.5"
            >
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-brass/30 bg-brass/10 text-brass">
                <Icon size={13} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="min-w-0 text-[11px] font-medium leading-snug text-primary-foreground/90">
                {label}
              </span>
            </li>
          ))}
        </ul>

        {link && (
          <Link
            href={link.to}
            className="group mt-5 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-brass transition-colors hover:text-primary-foreground"
          >
            {link.label}
            <ArrowRight
              size={14}
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
    </aside>
  );
}

/**
 * Shared subpage hero. It follows the same visual grammar as the homepage
 * hero (eyebrow, display headline, intro, pill CTAs, floating panel and meta
 * strip) while each page supplies its own message, image and panel content.
 */
export function PageHero({
  eyebrow,
  topRight = "Beauty & Wellness Platform",
  kicker = "Business management & booking software",
  title,
  intro,
  image,
  imageAlt,
  imagePrompt,
  videoSrc,
  poster,
  primaryCta = { label: "Get Your Business Software", to: "/register" },
  secondaryCta,
  panel,
  meta = [
    { label: "Presence", value: "Your business. Your address." },
    { label: "Experience", value: "Beautiful from first click." },
    { label: "Growth", value: "One connected platform." },
  ],
  metaClassName = "contents",
  metaStripClassName = "grid grid-cols-2 items-start gap-3 sm:grid-cols-[1fr_1fr_1fr_auto] sm:gap-8",
  heightClassName = BANNER_VIEWPORT_HEIGHT_CLASS,
  bottom,
}: {
  eyebrow: string;
  topRight?: string;
  kicker?: string;
  title: ReactNode;
  intro: string;
  image?: string;
  imageAlt: string;
  /** When set, the hero banner shows a copyable prompt instead of its image. */
  imagePrompt?: string;
  videoSrc?: string;
  poster?: string;
  primaryCta?: HeroCta;
  secondaryCta?: HeroCta;
  panel?: HeroPanelData;
  meta?: Array<{ label: string; value: string }>;
  metaClassName?: string;
  metaStripClassName?: string;
  heightClassName?: string;
  /** Overrides the default meta strip at the bottom of the hero. */
  bottom?: ReactNode;
}) {
  return (
    <HeroShell
      eyebrow={eyebrow}
      topRight={topRight}
      image={image}
      imageAlt={imageAlt}
      imagePrompt={imagePrompt}
      videoSrc={videoSrc}
      poster={poster}
      heightClassName={heightClassName}
      bottom={
        bottom ?? (
          <div className={metaStripClassName}>
            <dl className={`gap-3 sm:gap-6 ${metaClassName}`}>
              {meta.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-primary-foreground/45">
                    {item.label}
                  </dt>
                  <dd className="mt-2 text-xs text-primary-foreground/80">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
            <div className="inline-flex items-center gap-3 justify-self-start font-mono text-[10px] uppercase tracking-[0.2em] text-primary-foreground/60 sm:justify-self-end">
              Explore
              <span
                aria-hidden="true"
                className="flex size-9 items-center justify-center rounded-full border border-primary-foreground/25 text-brass"
              >
                ↓
              </span>
            </div>
          </div>
        )
      }
    >
      <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
        <div className={panel ? "min-w-0 lg:col-span-8" : "min-w-0 lg:col-span-12"}>
          <p className="anim-rise eyebrow text-brass">{kicker}</p>

          <h1 className="anim-rise-2 mt-5 max-w-5xl font-display text-5xl leading-[0.92] text-pretty text-primary-foreground sm:text-7xl lg:text-8xl">
            {title}
          </h1>

          <p className="anim-rise-3 mt-6 max-w-[60ch] text-base leading-relaxed text-pretty text-primary-foreground/75 sm:text-lg">
            {intro}
          </p>

          <div className="anim-rise-3 mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <Link
              href={primaryCta.to}
              className="btn-shine w-full rounded-full bg-brass px-7 py-3.5 text-center text-sm font-semibold text-accent-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-surface hover:text-foreground hover:shadow-lift sm:w-auto"
            >
              {primaryCta.label}
            </Link>
            {secondaryCta && (
              <Link
                href={secondaryCta.to}
                className="w-full rounded-full px-7 py-3.5 text-center text-sm font-semibold text-primary-foreground ring-1 ring-primary-foreground/35 transition-colors hover:bg-primary-foreground/10 sm:w-auto"
              >
                {secondaryCta.label}
              </Link>
            )}
          </div>

          {imagePrompt && (
            <div
              aria-label="Banner image prompt"
              className="anim-rise-3 mt-8 max-w-3xl rounded-xl border border-brass/30 bg-primary/70 p-5 shadow-lift backdrop-blur-sm sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass sm:text-[10px]">
                  Banner image prompt
                </p>
                <span className="rounded-full border border-brass/30 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-brass">
                  Awaiting generation
                </span>
              </div>

              <p className="mt-3 select-all cursor-text text-wrap text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
                {imagePrompt}
              </p>

              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.14em] text-primary-foreground/45">
                {image}
              </p>
            </div>
          )}
        </div>

        {panel && <HeroPanel {...panel} />}
      </div>
    </HeroShell>
  );
}
