import type { ReactNode } from "react";
import Link from "next/link";
import {
  BarChart3,
  Bell,
  CalendarCheck2,
  Check,
  Clock3,
  CreditCard,
  Crown,
  Globe2,
  Image as ImageIcon,
  Sparkles,
  UserCog,
  Users,
} from "lucide-react";
import { SiteShell, PageHero } from "@/components/admin/admin-website/site-shell";
import { ClosingCta } from "@/components/admin/admin-website/marketing-sections";

export interface SolutionFeature {
  title: string;
  description: string;
}

export interface SolutionChallenge {
  title: string;
  description: string;
}

export interface RelatedSolution {
  label: string;
  to: string;
}

export interface SolutionPageProps {
  eyebrow: string;
  heroTitle: ReactNode;
  heroIntro: string;
  heroImage: string;
  heroImageAlt: string;
  /** 3–5 key business challenges this type faces */
  challenges: SolutionChallenge[];
  /** How Fyncho addresses them — map to real implemented features */
  howFynchoHelps: SolutionFeature[];
  /** Category-specific use case examples */
  useCases: string[];
  /** 3 benefit statements */
  benefits: string[];
  /** Internal links to related solution pages */
  relatedSolutions: RelatedSolution[];
}

/** Shared card and checklist styles used across the marketing pages. */
const cardClass =
  "scroll-reveal group relative flex min-h-0 flex-col overflow-hidden rounded-xl border border-line p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:min-h-72 sm:p-8";

const cardHeaderClass = "flex items-start justify-between gap-4 border-b border-line pb-5";

const cardBadgeClass =
  "flex size-11 items-center justify-center rounded-full border border-brass/30 bg-brass/10 text-brass transition-all duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-accent-foreground";

const cardNumeralClass = "font-mono text-xs tracking-[0.18em] text-muted-foreground/70";

const cardTitleClass = "mt-6 font-display text-xl leading-tight sm:text-2xl";

const cardCopyClass = "mt-3 text-sm leading-relaxed text-muted-foreground";

const cardUnderlineClass =
  "pointer-events-none absolute inset-0 rounded-xl border-b-4 border-brass [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-400 group-hover:[clip-path:inset(0)]";

const checklistItemClass =
  "flex items-start gap-3 border-b border-line pb-3 text-sm last:border-b-0";

const checkBadgeClass =
  "mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brass/15 text-brass";

const challengeIcons = [
  Sparkles,
  CalendarCheck2,
  Users,
  CreditCard,
  BarChart3,
] as const;

/** Pick a feature icon from the item title so each card reads clearly. */
function helpIconFor(title: string) {
  const t = title.toLowerCase();
  if (t.includes("gallery")) return ImageIcon;
  if (t.includes("loyalty") || t.includes("membership")) return Crown;
  if (t.includes("payment") || t.includes("deposit") && !t.includes("reminder")) return CreditCard;
  if (t.includes("reminder") || t.includes("notification") || t.includes("deposit")) return Bell;
  if (t.includes("team") || t.includes("staff")) return UserCog;
  if (t.includes("customer")) return Users;
  if (t.includes("booking")) return CalendarCheck2;
  if (t.includes("service") || t.includes("duration")) return Clock3;
  if (t.includes("presence")) return Globe2;
  return Sparkles;
}

/** Plain section heading matching About, Features and How It Works. */
function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="min-[1201px]:max-w-2xl">
      <span className="rule-brass mb-5" />
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-4 text-3xl leading-[1.14] sm:text-[2.5rem]">{title}</h2>
      {description && (
        <p className="mt-4 text-wrap leading-relaxed text-muted-foreground min-[1201px]:text-pretty">
          {description}
        </p>
      )}
    </div>
  );
}

export function SolutionPageTemplate({
  eyebrow,
  heroTitle,
  heroIntro,
  heroImage,
  heroImageAlt,
  challenges,
  howFynchoHelps,
  useCases,
  benefits,
  relatedSolutions,
}: SolutionPageProps) {
  return (
    <SiteShell>
      <PageHero
        eyebrow={eyebrow}
        topRight="Built for your trade"
        kicker="Business software for your business"
        title={heroTitle}
        intro={heroIntro}
        image={heroImage}
        imageAlt={heroImageAlt}
        secondaryCta={{ label: "See all features", to: "/features" }}
        panel={{
          title: "Included for your business",
          badge: "One platform",
          items: [
            { icon: Globe2, label: "Business presence" },
            { icon: CalendarCheck2, label: "Online bookings" },
            { icon: Users, label: "Customer records" },
            { icon: CreditCard, label: "Payments & deposits" },
            { icon: Bell, label: "Reminders" },
            { icon: BarChart3, label: "Reports & insights" },
          ],
          link: { label: "Explore all features", to: "/features" },
        }}
        meta={[
          { label: "Presence", value: "Your business. Your address." },
          { label: "Booking", value: "Available around the clock" },
          { label: "Growth", value: "One connected platform" },
        ]}
      />

      {/* CHALLENGES */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="scroll-reveal">
          <SectionIntro
            eyebrow="The challenges"
            title="Running this type of business has its own complexity."
          />
        </div>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 wide:grid-cols-3">
          {challenges.map((c, i) => {
            const Icon = challengeIcons[i % challengeIcons.length];

            return (
              <article key={c.title} className={`${cardClass} bg-surface`}>
                <div className={cardHeaderClass}>
                  <span className={cardBadgeClass}>
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className={cardNumeralClass}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className={cardTitleClass}>{c.title}</h3>
                <p className={cardCopyClass}>{c.description}</p>

                <span aria-hidden="true" className={cardUnderlineClass} />
              </article>
            );
          })}
        </div>
      </section>

      {/* HOW FYNCHO HELPS */}
      <section className="border-y border-line bg-surface py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="scroll-reveal">
            <SectionIntro
              eyebrow="How Fyncho helps"
              title="One platform covering every part of the operation."
            />
          </div>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 wide:grid-cols-3">
            {howFynchoHelps.map((item, i) => {
              const Icon = helpIconFor(item.title);

              return (
                <article key={item.title} className={`${cardClass} bg-background`}>
                  <div className={cardHeaderClass}>
                    <span className={cardBadgeClass}>
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className={cardNumeralClass}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className={cardTitleClass}>{item.title}</h3>
                  <p className={cardCopyClass}>{item.description}</p>

                  <span aria-hidden="true" className={cardUnderlineClass} />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="scroll-reveal">
          <SectionIntro
            eyebrow="Use cases"
            title="Typical services and scenarios Fyncho handles."
          />
        </div>
        <ul className="mt-10 grid gap-x-10 gap-y-3 sm:mt-12 sm:grid-cols-2">
          {useCases.map((uc) => (
            <li key={uc} className={checklistItemClass}>
              <span className={checkBadgeClass}>
                <Check size={12} strokeWidth={3} aria-hidden="true" />
              </span>
              <span>{uc}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* BENEFITS */}
      <section className="border-y border-line bg-surface py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="scroll-reveal">
            <SectionIntro
              eyebrow="Benefits"
              title="What changes when you run on Fyncho."
            />
          </div>
          <ul className="mt-10 grid gap-x-10 gap-y-3 sm:mt-12 sm:grid-cols-2">
            {benefits.map((b) => (
              <li key={b} className={checklistItemClass}>
                <span className={checkBadgeClass}>
                  <Check size={12} strokeWidth={3} aria-hidden="true" />
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* BUSINESS DASHBOARD */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="scroll-reveal rounded-xl border border-line bg-surface p-6 shadow-card sm:p-10">
          <div className="flex flex-col gap-6 min-[1201px]:flex-row min-[1201px]:items-end min-[1201px]:justify-between">
            <SectionIntro
              eyebrow="Business dashboard"
              title="One view of your whole operation."
              description="Appointments, revenue, customers, staff, services and reports — accessible from the moment your business goes live on Fyncho."
            />
            <Link
              href="/features"
              className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap text-xs font-semibold uppercase tracking-[0.14em] text-brass-soft transition-colors hover:text-brass"
            >
              Explore all features
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* RELATED SOLUTIONS */}
      {relatedSolutions.length > 0 && (
        <section className="border-y border-line bg-surface py-12 sm:py-16 lg:py-20 xl:py-24">
          <div className="mx-auto max-w-7xl px-6">
            <p className="eyebrow mb-6 scroll-reveal sm:mb-8">Related solutions</p>
            <div className="scroll-reveal flex flex-wrap gap-2.5 sm:gap-3">
              {relatedSolutions.map((r) => (
                <Link
                  key={r.to}
                  href={r.to}
                  className="rounded-full border border-line bg-background px-4 py-2.5 text-xs text-muted-foreground transition-colors hover:border-brass hover:text-foreground sm:px-5 sm:text-sm"
                >
                  {r.label}
                </Link>
              ))}
              <Link
                href="/solutions"
                className="group inline-flex items-center gap-2 rounded-full border border-brass/40 bg-background px-4 py-2.5 text-xs text-brass-soft transition-colors hover:border-brass hover:text-brass sm:px-5 sm:text-sm"
              >
                All solutions
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </section>
      )}

      <ClosingCta
        title="Ready to take your business online?"
        description="Create your account, choose your unique business address, add your services and team, then bring your customers, bookings, appointments, and payments together in one connected platform."
        secondary={{ label: "View Pricing", to: "/pricing" }}
      />
    </SiteShell>
  );
}
