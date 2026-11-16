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
  MetricBand,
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
      "Fyncho brings your business information, services, team, gallery and contact details together in one professional online presence. Customers have a clear place to understand what you offer and move into booking.",
    points: [
      "Unique business address",
      "Professional business presence",
      "Service and team profiles",
      "Gallery and contact details",
    ],
    image: "/assets/admin-website/features-business-presence.png",
    imageLabel: "Designed to be shared",
    imageCaption: "One link that feels ready for every customer who finds you.",
    prompt:
      "A premium editorial photograph of a modern beauty salon reception and brand identity wall: warm natural daylight, brass accents, a sleek wooden desk with a tablet showing a booking calendar, soft beige and cream palette, potted greenery, minimalist signage, shallow depth of field, luxury hospitality aesthetic, high-end commercial photography, 16:9 aspect ratio, no text overlays.",
  },
  {
    number: "02",
    eyebrow: "Make booking easier",
    title: "Let customers book around your real services and team availability.",
    description:
      "Fyncho connects services, durations, team availability and appointments so customers can find bookable times without relying on messages or manual coordination.",
    points: [
      "Online booking",
      "Service durations and pricing",
      "Team availability",
      "Deposits and booking requirements",
    ],
    image: "/assets/admin-website/features-booking.png",
    imageLabel: "Less back and forth",
    imageCaption: "Customers see the right times and confirm on their own.",
    prompt:
      "A close-up editorial lifestyle shot of a customer's hand holding a smartphone showing a clean booking interface with service list and time slots, in a sunlit salon waiting area, soft bokeh background of styling stations, warm brass and cream tones, commercial photography, 16:9 aspect ratio, no text overlays.",
  },
  {
    number: "03",
    eyebrow: "Manage every customer",
    title: "Keep customer and appointment information together.",
    description:
      "Customer profiles and appointment history give your business a clear view of its customer relationships. Your team can manage bookings and customer information without keeping separate records across different systems.",
    points: [
      "Customer profiles",
      "Appointment history",
      "Customer accounts",
      "Membership and loyalty information",
    ],
    image: "/assets/admin-website/features-customers.png",
    imageLabel: "Context at a glance",
    imageCaption: "Your team knows the story before the next visit begins.",
    prompt:
      "A warm portrait of a salon owner smiling while reviewing a customer profile on a laptop at a reception desk, soft window light, cream and brass interior, professional and inviting, commercial photography, 16:9 aspect ratio, no text overlays.",
  },
];

const deepDives = [
  {
    eyebrow: "Team & services",
    title: "Keep services, pricing and team availability aligned.",
    description:
      "Create services with clear descriptions, durations and pricing, then connect them to the team members who can deliver them. Availability reflects real working hours, so bookings stay accurate.",
    points: [
      "Service catalogue with pricing",
      "Durations and descriptions",
      "Team member profiles",
      "Working hours and availability",
    ],
    image: "/assets/admin-website/features-team.png",
    imageLabel: "Built around your day",
    imageCaption: "Real hours and real capacity, reflected wherever customers look.",
    prompt:
      "An overhead flat-lay of a salon team's weekly schedule on a tablet surrounded by scissors, brushes and a coffee cup on a marble surface, warm natural light, organized and professional, commercial lifestyle photography, 16:9 aspect ratio, no text overlays.",
    reverse: false,
  },
  {
    eyebrow: "Payments",
    title: "Accept deposits and payments as part of booking.",
    description:
      "Configure deposits and payment requirements for your business so customers can pay online when they book. Payments stay connected to appointments and customers.",
    points: [
      "Online payments",
      "Deposits on booking",
      "Payment requirements per service",
      "Connected to appointments",
    ],
    image: "/assets/admin-website/features-payments.png",
    imageLabel: "Confidence at checkout",
    imageCaption: "A secure, familiar step your customers can trust.",
    prompt:
      "A clean editorial image of a payment terminal and a smartphone showing a deposit confirmation on a salon counter, with a small vase of flowers and brass details, warm daylight, commercial product photography, 16:9 aspect ratio, no text overlays.",
    reverse: true,
  },
];

const bookingFlow = [
  {
    t: "Discover your business",
    d: "Customers arrive at your own address, ready to explore what you offer.",
  },
  {
    t: "Choose a service",
    d: "Clear descriptions, durations, and pricing help them choose with confidence.",
  },
  {
    t: "Pick a professional and time",
    d: "Availability reflects your real services, team, and working hours.",
  },
  {
    t: "Confirm and pay",
    d: "Customers log in, complete the booking, and pay a deposit or the full amount when needed.",
  },
  {
    t: "Return and book again",
    d: "Confirmations, reminders, and appointment history make the next visit easy.",
  },
];

const bookingFlowIcons = [Globe2, Sparkles, CalendarClock, Check, CalendarCheck2];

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
          <span className="ml-3 flex-1 truncate rounded-full border border-line bg-muted px-3 py-1 font-mono text-[10px] text-muted-foreground">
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
          <div className="min-w-0">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass sm:text-[10px]">
              {label ?? "Fyncho business software"}
            </p>
            <p className="mt-1 w-full text-balance font-display text-xl leading-tight sm:text-2xl">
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
        title={<>Everything your service business needs to run in one place.</>}
        intro="Fyncho brings your business presence, services, team, customers, bookings, payments and day-to-day management together in one connected platform."
        image="/assets/admin-website/feature-banner.jpg"
        imageAlt="Professional service business workspace"
      />

      {/* ── FEATURE GRID ─────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => {
            const Icon = featureIcons[i] ?? Sparkles;
            return (
              <div
                key={f.t}
                className="group relative flex min-h-72 flex-col overflow-hidden rounded-xl border border-line bg-surface p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:p-8"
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
            <div className="grid items-center gap-6 sm:gap-8 lg:gap-12 lg:grid-cols-12 lg:gap-16">
              <div
                className={
                  "scroll-reveal lg:col-span-5 " + (index % 2 === 1 ? "lg:order-2" : "")
                }
              >
                <span className="rule-brass mb-5" />
                <p className="eyebrow">{chapter.eyebrow}</p>

                <h2 className="mt-4 text-4xl leading-tight text-balance sm:text-5xl">
                  {chapter.title}
                </h2>

                <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">
                  {chapter.description}
                </p>

                <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                  {chapter.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-sm text-foreground"
                    >
                      <Check
                        size={14}
                        strokeWidth={2.5}
                        aria-hidden="true"
                        className="text-brass"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={
                  "scroll-reveal lg:col-span-7 " + (index % 2 === 1 ? "lg:order-1" : "")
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

      {/* ── METRICS ──────────────────────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            eyebrow="Built as one system"
            title="Your business information and daily operations stay connected."
            description="Services, team availability, customers, bookings and payments work together so you can manage the business from one place instead of relying on disconnected tools."
          />

          <div className="mt-12">
            <MetricBand
              items={[
                {
                  value: "24/7",
                  label: "Online booking",
                  detail: "Customers can explore services and book when it suits them.",
                },
                {
                  value: "1",
                  label: "Business platform",
                  detail: "Services, team, customers and bookings in one place.",
                },
                {
                  value: "1%",
                  label: "Fyncho fee",
                  detail: "A simple percentage-based model as your business grows.",
                },
                {
                  value: "1",
                  label: "Business address",
                  detail: "A professional place customers can easily find and share.",
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* ── DEEP DIVES ───────────────────────────────────────────────── */}
      {deepDives.map((dive, index) => (
        <section
          key={dive.eyebrow}
          className={
            "py-12 sm:py-16 lg:py-20 xl:py-24 " +
            (index % 2 === 0 ? "border-y border-line bg-surface" : "")
          }
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid items-center gap-6 sm:gap-8 lg:gap-12 lg:grid-cols-12 lg:gap-16">
              <div
                className={"scroll-reveal lg:col-span-5 " + (dive.reverse ? "lg:order-2" : "")}
              >
                <span className="rule-brass mb-5" />
                <p className="eyebrow">{dive.eyebrow}</p>

                <h2 className="mt-4 text-4xl leading-tight text-balance sm:text-5xl">
                  {dive.title}
                </h2>

                <p className="mt-4 leading-relaxed text-pretty text-muted-foreground">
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
                className={"scroll-reveal lg:col-span-7 " + (dive.reverse ? "lg:order-1" : "")}
              >
                <FeatureImageCard
                  src={dive.image}
                  alt={`${dive.eyebrow}: ${dive.title}`}
                  label={dive.imageLabel}
                  caption={dive.imageCaption}
                  surface={index % 2 !== 0}
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* ── CUSTOMER JOURNEY ─────────────────────────────────────────── */}
      <section className="border-y border-line bg-surface py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="scroll-reveal max-w-2xl">
            <span className="rule-brass mb-5" />
            <p className="eyebrow">The customer journey</p>

            <h2 className="mt-4 text-4xl leading-tight text-balance sm:text-5xl">
              Five steps from discovery to repeat booking.
            </h2>
            <p className="mt-4 max-w-[52ch] text-pretty text-muted-foreground">
              A seamless path from first visit to loyal customer — discover, book,
              confirm, and return with ease.
            </p>
          </div>

          <ol className="scroll-reveal mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {bookingFlow.map((step, index) => {
              const Icon = bookingFlowIcons[index] ?? Sparkles;
              return (
                <li
                  key={step.t}
                  className="group relative flex min-h-72 flex-col overflow-hidden rounded-xl border border-line bg-background p-7 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:p-8"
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

      {/* ── DASHBOARD ────────────────────────────────────────────────── */}
      <section className="py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="scroll-reveal grid items-end gap-8 lg:grid-cols-12 lg:gap-6 sm:gap-8 lg:gap-12">
            <div className="lg:col-span-7">
              <span className="rule-brass mb-5" />
              <p className="eyebrow">Business management dashboard</p>

              <h2 className="mt-4 text-4xl leading-tight text-balance sm:text-5xl">
                A clear view of your business, every day.
              </h2>

              <p className="mt-4 max-w-[52ch] text-pretty text-muted-foreground">
                See appointments, customers, services, team activity, revenue and
                business performance from the same management dashboard.
              </p>
            </div>
          </div>

          <div className="scroll-reveal mt-12 grid gap-6 sm:gap-8 lg:gap-12 lg:grid-cols-12 lg:gap-8 sm:gap-12 lg:gap-16 lg:items-stretch">
            <div className="order-2 mx-auto w-full overflow-hidden rounded-xl border border-line bg-surface shadow-lift lg:order-2 lg:col-span-7">
              <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                <span className="size-2 rounded-full bg-muted-foreground/25" />
                <span className="size-2 rounded-full bg-muted-foreground/25" />
                <span className="size-2 rounded-full bg-muted-foreground/25" />
                <span className="ml-3 min-w-0 flex-1 truncate rounded-full border border-line bg-muted px-3 py-1 font-mono text-[9px] text-muted-foreground sm:text-[10px]">
                  Fyncho business dashboard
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

            <div className="order-1 min-h-full rounded-xl border border-line bg-surface p-6 shadow-card sm:p-8 lg:order-1 lg:col-span-5">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass">
                Everything in reach
              </p>
              <p className="mt-4 font-display text-2xl leading-tight sm:text-3xl">
                Appointments, revenue and team activity, side by side.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-line bg-line min-[425px]:grid-cols-2 lg:grid-cols-1">
                {[
                  "Appointments",
                  "Revenue",
                  "Customers",
                  "Team",
                  "Services",
                  "Reports",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 bg-surface px-4 py-3 text-sm text-muted-foreground"
                  >
                    <Check
                      size={13}
                      strokeWidth={2.5}
                      aria-hidden="true"
                      className="shrink-0 text-brass"
                    />
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MOBILE BOOKING ───────────────────────────────────────────── */}
      <section className="border-y border-line bg-surface py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-center gap-6 sm:gap-8 lg:gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="scroll-reveal order-1 lg:order-2 lg:col-span-5">
            <span className="rule-brass mb-5" />
            <p className="eyebrow">The customer side</p>

            <h2 className="mt-4 text-4xl leading-tight text-balance sm:text-5xl">
              Make it simple for customers to discover, book and return.
            </h2>

            <p className="mt-5 leading-relaxed text-pretty text-muted-foreground">
              Customers can explore your services, see available times, choose a
              team member where applicable, complete the booking and manage their
              appointments through your Fyncho business presence.
            </p>

            <dl className="mt-8 divide-y divide-line border-y border-line">
              {[
                [
                  "Explore",
                  "Clear services, prices, durations, team information and business details.",
                ],
                [
                  "Book",
                  "Available appointment times based on your services and team availability.",
                ],
                [
                  "Return",
                  "Customer accounts, appointment history and an easier path to book again.",
                ],
              ].map(([term, detail]) => (
                <div key={term} className="grid grid-cols-3 gap-4 py-5">
                  <dt className="font-display text-xl">{term}</dt>
                  <dd className="col-span-2 text-sm leading-relaxed text-muted-foreground">
                    {detail}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="scroll-reveal order-2 lg:order-1 lg:col-span-7">
            <div className="overflow-hidden rounded-xl border border-line bg-background shadow-lift">
              <Image
                src="/assets/admin-website/mobile-booking.jpg"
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
                <div className="min-w-0">
                  <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass sm:text-[10px]">
                    Ready whenever they are
                  </p>
                  <p className="mt-1 w-full text-balance font-display text-xl leading-tight sm:text-2xl">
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
        description="Manage your services, team, customers, bookings and payments from professional business software built for service businesses."
        secondary={{ label: "View Pricing", to: "/pricing" }}
      />
    </SiteShell>
  );
}
