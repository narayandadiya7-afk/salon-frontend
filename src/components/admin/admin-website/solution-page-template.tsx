import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { BarChart3, Bell, CalendarCheck2, CreditCard, Globe2, Users } from "lucide-react";
import { SiteShell, PageHero } from "@/components/admin/admin-website/site-shell";
import { ClosingCta, SectionHeading } from "@/components/admin/admin-website/marketing-sections";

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
          <SectionHeading
            natural
            eyebrow="The challenges"
            title="Running this type of business has its own complexity."
          />
        </div>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {challenges.map((c, i) => (
            <div key={c.title} className="card-lux min-h-0 p-6 sm:p-8">
              <span className="numeral">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-4 font-display text-xl leading-tight sm:text-2xl">{c.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {c.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW FYNCHO HELPS */}
      <section className="border-y border-line bg-surface py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="scroll-reveal">
            <SectionHeading
              natural
              eyebrow="How Fyncho helps"
              title="One platform covering every part of the operation."
            />
          </div>
          <div className="mt-10 divide-y divide-line border-y border-line sm:mt-12">
            {howFynchoHelps.map((item, index) => (
              <div
                key={item.title}
                className="scroll-reveal grid gap-4 py-6 min-[640px]:gap-8 min-[1025px]:grid-cols-12 min-[1025px]:gap-12 sm:py-7"
              >
                <span className="font-mono text-xs text-brass min-[1025px]:col-span-1">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-xl leading-tight min-[1025px]:col-span-3 sm:text-2xl">
                  {item.title}
                </h3>
                <p className="min-[1025px]:col-span-8 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* USE CASES */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="grid gap-6 min-[640px]:gap-8 min-[1025px]:grid-cols-12 min-[1025px]:gap-12 min-[1025px]:gap-16">
          <div className="scroll-reveal min-[1025px]:col-span-5">
            <SectionHeading
              natural
              eyebrow="Use cases"
              title="Typical services and scenarios Fyncho handles."
            />
          </div>
          <ul className="scroll-reveal min-[1025px]:col-span-7 space-y-3">
            {useCases.map((uc) => (
              <li
                key={uc}
                className="flex items-start gap-3 border-b border-line pb-3 text-sm leading-relaxed last:border-b-0 sm:text-base"
              >
                <span className="mt-0.5 text-brass">✓</span>
                <span>{uc}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="border-y border-line bg-surface py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="scroll-reveal">
            <SectionHeading natural eyebrow="Benefits" title="What changes when you run on Fyncho." />
          </div>
          <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <article key={b} className="scroll-reveal border-t border-brass pt-6">
                <span className="font-mono text-xs text-brass">0{i + 1}</span>
                <p className="mt-4 font-display text-xl leading-snug sm:text-2xl">{b}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DASHBOARD PREVIEW */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="grid gap-6 min-[640px]:gap-8 min-[1025px]:grid-cols-12 min-[1025px]:gap-12 min-[1025px]:gap-16">
          <div className="scroll-reveal min-[1025px]:col-span-5">
            <span className="rule-brass mb-5" />
            <p className="eyebrow">Business dashboard</p>
            <h2 className="mt-4 text-4xl leading-tight text-wrap min-[1025px]:text-balance sm:text-5xl">
              One view of your whole operation.
            </h2>
            <p className="mt-4 text-wrap text-muted-foreground min-[1025px]:text-pretty">
              Appointments, revenue, customers, staff, services and reports — accessible from the
              moment your business goes live on Fyncho.
            </p>
            <Link
              href="/features"
              className="group mt-8 inline-flex items-center gap-2 whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-brass-soft transition-colors hover:text-brass"
            >
              Explore all features
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
          <figure className="scroll-reveal overflow-hidden rounded-xl border border-line bg-background shadow-lift">
            <Image
              src="/assets/admin-website/dashboard-preview.jpg"
              alt="Fyncho business dashboard"
              width={1408}
              height={912}
              sizes="(min-width: 1025px) 58vw, 92vw"
              className="aspect-[16/10] w-full object-cover"
              unoptimized
            />
          </figure>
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
        description="Create your account, choose your unique business address, and manage bookings, customers, and daily operations from one connected platform."
        secondary={{ label: "View Pricing", to: "/pricing" }}
      />
    </SiteShell>
  );
}
