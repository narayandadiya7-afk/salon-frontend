import type { Metadata } from "next";
import Image from "next/image";
import {
  BarChart3,
  Bell,
  CalendarCheck2,
  CalendarClock,
  Check,
  CreditCard,
  Crown,
  Globe2,
  Heart,
  LayoutDashboard,
  Sparkles,
  UserCog,
  Users,
} from "lucide-react";
import { SiteShell, PageHero } from "@/components/admin/admin-website/site-shell";
import {
  ClosingCta,
  SectionHeading,
} from "@/components/admin/admin-website/marketing-sections";
import { features } from "@/data/fyncho-website";

const TITLE = "Features — Business Management & Booking Software | Fyncho";
const DESCRIPTION =
  "Manage services, teams, customers, bookings, payments, memberships, loyalty and business performance from one professional platform with Fyncho.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

const featureIcons = [
  Globe2,
  CalendarCheck2,
  Users,
  UserCog,
  Sparkles,
  CalendarClock,
  CreditCard,
  Crown,
  Heart,
  Bell,
  BarChart3,
  LayoutDashboard,
];

const chapters = [
  {
    number: "01",
    eyebrow: "Present your business",
    title: "Give your business a professional place customers can return to.",
    description:
      "Fyncho brings your business information, services, team, gallery and contact details together in one professional online presence. Customers have a clear place to understand what you offer, see the quality of your work and move confidently into booking — all from one shareable link.",
    points: [
      "Unique business address customers can find and share",
      "Professional business presence that reflects your brand",
      "Service menus and team profiles with clear details",
      "Gallery, contact details and key information in one place",
    ],
    image: "/assets/admin-website/features-business-presence.png",
    imageLabel: "Designed to be shared",
    imageCaption: "One link that feels ready for every customer who finds you, wherever they discover your business.",
    prompt:
      "A premium editorial photograph of a modern beauty salon reception and brand identity wall: warm natural daylight, brass accents, a sleek wooden desk with a tablet showing a booking calendar, soft beige and cream palette, potted greenery, minimalist signage, shallow depth of field, luxury hospitality aesthetic, high-end commercial photography, 16:9 aspect ratio, no text overlays.",
  },
  {
    number: "02",
    eyebrow: "Make booking easier",
    title: "Let customers book around your real services and team availability.",
    description:
      "Fyncho connects services, durations, pricing, team availability and appointments so customers can find accurate, bookable times without relying on messages or manual coordination. Your calendar stays aligned with how your business actually runs.",
    points: [
      "Online booking available around the clock",
      "Clear service durations, pricing and descriptions",
      "Real team availability reflected in booking times",
      "Deposits and booking requirements configured for your services",
    ],
    image: "/assets/admin-website/features-booking.png",
    imageLabel: "Less back and forth",
    imageCaption: "Customers see the right times, understand what to expect and confirm on their own.",
    prompt:
      "A close-up editorial lifestyle shot of a customer's hand holding a smartphone showing a clean booking interface with service list and time slots, in a sunlit salon waiting area, soft bokeh background of styling stations, warm brass and cream tones, commercial photography, 16:9 aspect ratio, no text overlays.",
  },
  {
    number: "03",
    eyebrow: "Manage every customer",
    title: "Keep customer and appointment information together.",
    description:
      "Customer profiles and appointment history give your business a clear view of every relationship. Your team can manage bookings, preferences and customer information in one place, without keeping separate records across different systems or channels.",
    points: [
      "Customer profiles with contact details and preferences",
      "Complete appointment history for every visit",
      "Customer accounts for easier repeat booking",
      "Membership and loyalty information kept in context",
    ],
    image: "/assets/admin-website/features-customers.png",
    imageLabel: "Context at a glance",
    imageCaption: "Your team knows the story before the next visit begins, so every appointment feels personal.",
    prompt:
      "A warm portrait of a salon owner smiling while reviewing a customer profile on a laptop at a reception desk, soft window light, cream and brass interior, professional and inviting, commercial photography, 16:9 aspect ratio, no text overlays.",
  },
];

const deepDives = [
  {
    eyebrow: "Team & services",
    title: "Keep services, pricing and team availability aligned.",
    description:
      "Create services with clear descriptions, durations and pricing, then connect them to the team members who can deliver them. Availability reflects real working hours and capacity, so customers see accurate options and bookings stay reliable.",
    points: [
      "Service catalogue with pricing, durations and descriptions",
      "Team member profiles with roles and assigned services",
      "Working hours and availability based on real schedules",
      "Accurate booking options for every service and team member",
    ],
    image: "/assets/admin-website/features-team.png",
    imageLabel: "Built around your day",
    imageCaption: "Real hours and real capacity, reflected wherever customers look for availability.",
    prompt:
      "An overhead flat-lay of a salon team's weekly schedule on a tablet surrounded by scissors, brushes and a coffee cup on a marble surface, warm natural light, organized and professional, commercial lifestyle photography, 16:9 aspect ratio, no text overlays.",
    reverse: true,
  },
  {
    eyebrow: "Payments",
    title: "Accept deposits and payments as part of booking.",
    description:
      "Configure deposits and payment requirements for your business so customers can pay online when they book. Payments stay connected to appointments and customer records, giving you a clear view of what has been paid and what is due.",
    points: [
      "Online payments collected during the booking flow",
      "Deposits to secure appointments when required",
      "Payment requirements configured per service",
      "Transactions linked to appointments and customer records",
    ],
    image: "/assets/admin-website/features-payments.png",
    imageLabel: "Confidence at checkout",
    imageCaption: "A secure, familiar step your customers can trust at the moment they book.",
    prompt:
      "A clean editorial image of a payment terminal and a smartphone showing a deposit confirmation on a salon counter, with a small vase of flowers and brass details, warm daylight, commercial product photography, 16:9 aspect ratio, no text overlays.",
    reverse: false,
  },
];

function FeatureImageCard({
  src,
  alt,
  label,
  caption,
  url,
  aspect = "aspect-[16/9]",
  surface = false,
}: {
  src: string;
  alt: string;
  label?: string;
  caption?: string;
  url?: string;
  aspect?: string;
  surface?: boolean;
}) {
  return (
    <figure className={`overflow-hidden rounded-xl border border-line shadow-lift ${surface ? "bg-surface" : "bg-background"}`}>
      {url && (
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="size-2 rounded-full bg-muted-foreground/25" />
          <span className="size-2 rounded-full bg-muted-foreground/25" />
          <span className="size-2 rounded-full bg-muted-foreground/25" />
          <span className="ml-3 min-w-0 flex-1 truncate rounded-full border border-line bg-muted px-3 py-1 font-mono text-[10px] text-muted-foreground">
            {url}
          </span>
          <span className="ml-2 hidden rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-brass sm:block">
            Live
          </span>
        </div>
      )}
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={900}
        sizes="(min-width: 1024px) 58vw, 92vw"
        className={`${aspect} w-full object-cover`}
        unoptimized
      />
      {caption && (
        <figcaption className="flex min-h-24 items-end gap-4 border-t border-line bg-primary px-5 py-4 text-primary-foreground sm:px-7">
          <span
            aria-hidden="true"
            className="mb-1 h-10 w-px shrink-0 bg-brass"
          />
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass sm:text-[10px]">
              {label ?? "Fyncho business software"}
            </p>
            <p className="mt-1 font-display text-xl leading-tight sm:text-2xl">
              {caption}
            </p>
          </div>
        </figcaption>
      )}
    </figure>
  );
}

export default function FeaturesPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Platform features"
        topRight="One connected platform"
        kicker="Business management & booking software"
        title={
          <>
            Everything your business needs,{" "}
            <em className="italic text-brass">connected.</em>
          </>
        }
        intro="Fyncho brings your business presence, services, team, customers, bookings, payments, memberships and loyalty together in one connected platform. Manage your calendar, customer history and revenue from one place."
        image="/assets/admin-website/feature-banner.jpg"
        imageAlt="Professional service business workspace"
        secondaryCta={{ label: "Explore all features", to: "#platform-overview" }}
        panel={{
          title: "Inside the platform",
          badge: "12 tools",
          items: [
            { icon: Globe2, label: "Business presence" },
            { icon: CalendarCheck2, label: "Online booking" },
            { icon: Users, label: "Customers" },
            { icon: UserCog, label: "Team & services" },
            { icon: CreditCard, label: "Payments" },
            { icon: BarChart3, label: "Insights" },
          ],
          link: { label: "See how it works", to: "/how-it-works" },
        }}
        meta={[
          { label: "Presence", value: "Your business, your address" },
          { label: "Connected", value: "Bookings, customers & payments" },
          { label: "Built for", value: "Service-based businesses" },
        ]}
        metaClassName="contents"
        metaStripClassName="grid grid-cols-2 items-end gap-3 sm:grid-cols-[1fr_1fr_1fr_auto] sm:gap-8"
      />

      {/* ── CONNECTED PLATFORM & CARDS ───────────────────────────────── */}
      <section
        id="platform-overview"
        className="scroll-mt-20 pb-12 pt-8 sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-12 xl:pb-24 xl:pt-14"
      >
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            natural
            eyebrow="One connected platform"
            title="Your business information and daily operations stay connected."
            description="Services, team availability, customers, bookings and payments work together so you can manage the business from one place — with consistent information, fewer manual steps and no need to rely on disconnected tools."
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {features.map((f, i) => {
              const Icon = featureIcons[i] ?? Sparkles;
              return (
                <div
                  key={f.t}
                  className="group relative flex min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:min-h-72 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
                    <span className="flex size-12 items-center justify-center rounded-full border border-brass/30 bg-brass/10 text-brass transition-all duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-accent-foreground">
                      <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground/70">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl leading-tight sm:text-2xl">
                    {f.t}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {f.d}
                  </p>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl border-b-4 border-brass [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-400 group-hover:[clip-path:inset(0)]"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CHAPTERS WITH IMAGES ─────────────────────────────────────── */}
      {chapters.map((chapter, index) => (
        <section
          key={chapter.number}
          className={
            "py-12 sm:py-16 lg:py-20 xl:py-24 " +
            (index % 2 === 0 ? "border-y border-line bg-surface" : "")
          }
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid items-center gap-6 min-[640px]:gap-8 min-[1025px]:gap-12 min-[1025px]:grid-cols-12 min-[1025px]:gap-16">
              <div
                className={
                  "scroll-reveal min-[1025px]:col-span-5 " + (index % 2 === 1 ? "min-[1025px]:order-2" : "")
                }
              >
                <span className="rule-brass mb-5" />
                <p className="eyebrow">{chapter.eyebrow}</p>

                <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
                  {chapter.title}
                </h2>

                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {chapter.description}
                </p>

                <ul className="mt-8 space-y-3">
                  {chapter.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 border-b border-line pb-3 text-sm last:border-b-0"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brass/15 text-brass">
                        <Check size={12} strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={
                  "scroll-reveal min-[1025px]:col-span-7 " + (index % 2 === 1 ? "min-[1025px]:order-1" : "")
                }
              >
                <FeatureImageCard
                  src={chapter.image}
                  alt={`${chapter.eyebrow}: ${chapter.title}`}
                  label={chapter.imageLabel}
                  caption={chapter.imageCaption}
                  surface={index % 2 !== 0}
                  url={chapter.eyebrow === "Present your business" ? "glam-studio.fyncho.com" : undefined}
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ── DEEP DIVES ───────────────────────────────────────────────── */}
      {deepDives.map((dive, index) => (
        <section
          key={dive.eyebrow}
          className={
            "py-12 sm:py-16 lg:py-20 xl:py-24 " +
            (index % 2 === 1 ? "border-y border-line bg-surface" : "")
          }
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid items-center gap-6 min-[640px]:gap-8 min-[1025px]:gap-12 min-[1025px]:grid-cols-12 min-[1025px]:gap-16">
              <div
                className={"scroll-reveal min-[1025px]:col-span-5 " + (dive.reverse ? "min-[1025px]:order-2" : "")}
              >
                <span className="rule-brass mb-5" />
                <p className="eyebrow">{dive.eyebrow}</p>

                <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
                  {dive.title}
                </h2>

                <p className="mt-4 leading-relaxed text-muted-foreground">
                  {dive.description}
                </p>

                <ul className="mt-8 space-y-3">
                  {dive.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 border-b border-line pb-3 text-sm last:border-b-0"
                    >
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brass/15 text-brass">
                        <Check size={12} strokeWidth={3} aria-hidden="true" />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={"scroll-reveal min-[1025px]:col-span-7 " + (dive.reverse ? "min-[1025px]:order-1" : "")}
              >
                <FeatureImageCard
                  src={dive.image}
                  alt={`${dive.eyebrow}: ${dive.title}`}
                  label={dive.imageLabel}
                  caption={dive.imageCaption}
                  surface={index % 2 === 0}
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ── PLATFORM ECOSYSTEM ───────────────────────────────────────── */}
      <section className="border-y border-line py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="scroll-reveal min-[1025px]:max-w-2xl">
            <span className="rule-brass mb-5" />
            <p className="eyebrow">One connected platform</p>

            <h2 className="mt-4 text-4xl leading-tight text-wrap min-[1025px]:text-balance sm:text-5xl">
              Every feature works with the next.
            </h2>
            <p className="mt-4 text-wrap text-muted-foreground min-[1025px]:text-pretty">
              Services feed the booking calendar. Bookings build customer
              records. Payments attach to appointments. Your team sees the same
              schedule everywhere — with no disconnected tools, no duplicate
              entry and no manual coordination between systems, so the whole
              business stays aligned.
            </p>
          </div>

          <ol className="scroll-reveal mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {[
              {
                t: "Services catalogue",
                d: "Prices, durations and descriptions flow directly into the booking calendar your customers see, so every option is clear and up to date.",
              },
              {
                t: "Online bookings",
                d: "Customers reserve real availability based on your services and team schedules, and your calendar stays accurate automatically.",
              },
              {
                t: "Customer records",
                d: "Every appointment builds a profile with visit history, preferences, membership and loyalty progress your team can rely on.",
              },
              {
                t: "Payments & deposits",
                d: "Deposits and online payments connect to each appointment and customer record, making it easy to track what has been paid.",
              },
            ].map((step, index) => {
              const Icon = [Globe2, CalendarCheck2, Users, CreditCard][index] ?? Sparkles;
              return (
                <li
                  key={step.t}
                  className="group relative min-h-0 overflow-hidden rounded-xl border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:min-h-72 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
                    <span className="flex size-12 items-center justify-center rounded-full border border-brass/30 bg-brass/10 text-brass transition-all duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-accent-foreground">
                      <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl leading-tight sm:text-2xl">
                    {step.t}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {step.d}
                  </p>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl border-b-4 border-brass [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-400 group-hover:[clip-path:inset(0)]"
                  />
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* ── DASHBOARD DEEP DIVE ────────────────────────────────────────── */}
      <section className="border-y border-line bg-surface py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-6 min-[640px]:gap-8 min-[1025px]:gap-12 min-[1025px]:grid-cols-12 min-[1025px]:gap-16">
            <div className="scroll-reveal min-[1025px]:col-span-5 min-[1025px]:order-2">
              <span className="rule-brass mb-5" />
              <p className="eyebrow">Business command center</p>

              <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
                Run the whole business from one screen.
              </h2>

              <p className="mt-4 leading-relaxed text-muted-foreground">
                {"Today's appointments, tomorrow's revenue, your team's capacity"}
                and customer activity all live on the same dashboard. With no
                switching between tools and no duplicate entry, you get a clear
                view of the day ahead — and the insight to make better decisions
                as it unfolds.
              </p>

              <ul className="mt-8 space-y-3">
                {[
                  "Live appointment feed with status, customer and assigned team details",
                  "Revenue tracking by day, week and service category to spot trends",
                  "Team capacity and utilisation at a glance across your schedule",
                  "Customer history, preferences and upcoming visits in one view",
                  "No-show, cancellation and rebooking tracking to protect your time",
                  "Service performance and popular time slots to guide planning",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 border-b border-line pb-3 text-sm last:border-b-0"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brass/15 text-brass">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="scroll-reveal min-[1025px]:col-span-7 min-[1025px]:order-1">
              <div className="mx-auto w-full overflow-hidden rounded-xl border border-line bg-background shadow-lift">
                <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                  <span className="size-2 rounded-full bg-muted-foreground/25" />
                  <span className="size-2 rounded-full bg-muted-foreground/25" />
                  <span className="size-2 rounded-full bg-muted-foreground/25" />
                  <span className="ml-3 min-w-0 flex-1 truncate rounded-full border border-line bg-muted px-3 py-1 font-mono text-[9px] text-muted-foreground sm:text-[10px]">
                    Fyncho business dashboard
                  </span>
                  <span className="ml-2 hidden rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-brass sm:block">
                    Live
                  </span>
                </div>
                <Image
                  src="/assets/admin-website/dashboard-preview.jpg"
                  alt="Fyncho business dashboard showing appointments, revenue, customers, and services"
                  width={1408}
                  height={912}
                  sizes="(min-width: 1024px) 72vw, 92vw"
                  className="aspect-[16/10] w-full object-cover"
                  unoptimized
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MOBILE BOOKING ───────────────────────────────────────────── */}
      <section className="border-y border-line py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-6 min-[640px]:gap-8 min-[1025px]:gap-12 min-[1025px]:grid-cols-12 min-[1025px]:gap-16">
          <div className="scroll-reveal order-1 min-[1025px]:order-1 min-[1025px]:col-span-5">
            <span className="rule-brass mb-5" />
            <p className="eyebrow">The customer side</p>

            <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">
              Make it simple for customers to discover, book and return.
            </h2>

            <p className="mt-5 leading-relaxed text-muted-foreground">
              Customers can explore your services, see available times, choose a
              team member where applicable, complete the booking and manage their
              appointments through your Fyncho business presence — a smooth
              experience from first visit to every return.
            </p>

            <dl className="mt-8 divide-y divide-line border-y border-line">
              {[
                [
                  "Explore",
                  "Browse clear services, prices, durations, team profiles, gallery and business details before deciding to book.",
                ],
                [
                  "Book",
                  "Choose a service, select a preferred team member and pick from real available times, then confirm with any required payment.",
                ],
                [
                  "Return",
                  "Use customer accounts and appointment history to manage upcoming visits and rebook favourite services with ease.",
                ],
              ].map(([term, detail]) => (
                <div key={term} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-3 sm:gap-4">
                  <dt className="font-display text-xl">{term}</dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground sm:col-span-2">
                    {detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="scroll-reveal order-2 min-[1025px]:order-2 min-[1025px]:col-span-7">
            <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-lift">
              <Image
                src="/assets/admin-website/mobile-booking.png"
                alt="Fyncho customer booking experience"
                width={1600}
                height={900}
                sizes="(min-width: 1024px) 58vw, 92vw"
                className="aspect-[16/9] w-full object-cover"
                unoptimized
              />
              <div className="flex min-h-24 items-end gap-4 border-t border-line bg-primary px-5 py-4 text-primary-foreground sm:px-7">
                <span
                  aria-hidden="true"
                  className="mb-1 h-10 w-px shrink-0 bg-brass"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass sm:text-[10px]">
                    Ready whenever they are
                  </p>
                  <p className="mt-1 font-display text-xl leading-tight sm:text-2xl">
                    A complete experience, available around the clock.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>

      <ClosingCta
        title="Bring your business together in one platform."
        description="Manage your services, team, customers, bookings and payments from professional business software built for service businesses — with everything connected, easy to run and ready to grow with you."
        secondary={{ label: "View Pricing", to: "/pricing" }}
      />
    </SiteShell>
  );
}
