import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ComponentType } from "react";
import {
  ArrowRight,
  BarChart3,
  CalendarCheck2,
  Check,
  CreditCard,
  Globe2,
  Sparkles,
  Users,
} from "lucide-react";
import { SiteShell, PageHero } from "@/components/admin/admin-website/site-shell";
import { ClosingCta } from "@/components/admin/admin-website/marketing-sections";
import { FaqItem } from "@/components/admin/admin-website/faq-item";

/**
 * Fyncho uses a percentage-based platform fee rather than monthly plans.
 * Keep the percentage configurable so it can be changed from one place.
 */
const configured = Number.parseFloat(process.env.NEXT_PUBLIC_PLATFORM_FEE_PERCENTAGE ?? "");
const PLATFORM_FEE_PERCENTAGE = Number.isFinite(configured) ? configured : 1;

const PLATFORM_FEE_LABEL = `${PLATFORM_FEE_PERCENTAGE}%`;
const PLATFORM_FEE_LONG_LABEL = `${PLATFORM_FEE_PERCENTAGE} percent`;

const TITLE = "Pricing — Simple Percentage-Based Pricing | Fyncho";
const DESCRIPTION = `Fyncho has no monthly subscription, setup fee or feature tiers. Businesses pay ${PLATFORM_FEE_LONG_LABEL} on eligible booking and payment value processed through Fyncho, plus any applicable payment gateway processing fees.`;

export const metadata: Metadata = {
  title: `${TITLE} | Fyncho`,
  description: DESCRIPTION,
  openGraph: {
    title: `${TITLE} | Fyncho`,
    description: DESCRIPTION,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

const pricingBanner = {
  src: "/assets/admin-website/pricing-banner.png",
  generated: true,
  alt: "Service business owners reviewing simple transparent pricing in a refined studio",
  prompt:
    "A premium editorial hero photograph of a refined service business interior in warm cream and brass, a confident woman business owner and a male team member reviewing a clean booking and payment dashboard together at an elegant reception desk, laptop and tablet showing a simple summary, soft natural window light, potted greenery, calm professional atmosphere, shallow depth of field, generous negative space on the left for headline text, high-end hospitality photography, 16:9 aspect ratio, no text overlays.",
} as const;

const GATEWAY_LABEL = "Payment gateway processing fee";
const GATEWAY_VALUE = "Applicable";
const GATEWAY_DETAIL =
  "A separate fee may apply to online payments depending on the payment gateway and payment method.";

const chargeTone = {
  onDark: {
    rule: "border-primary-foreground/15",
    label: "text-primary-foreground/80",
    value: "text-brass",
    body: "text-primary-foreground/60",
  },
  onLight: {
    rule: "border-line",
    label: "text-foreground",
    value: "text-brass-soft",
    body: "text-muted-foreground",
  },
} as const;

function GatewayCharge({ tone }: { tone: keyof typeof chargeTone }) {
  const t = chargeTone[tone];

  return (
    <div className={`mt-8 border-t ${t.rule} pt-6`}>
      <p className={`font-mono text-[10px] uppercase tracking-[0.2em] ${t.label}`}>
        <span className="text-brass">+</span> {GATEWAY_LABEL}
      </p>

      <p className={`mt-3 max-w-[42ch] text-sm leading-relaxed ${t.body}`}>
        <span className={`font-semibold ${t.value}`}>{GATEWAY_VALUE}</span> —{" "}
        {GATEWAY_DETAIL}
      </p>
    </div>
  );
}

const assurances = [
  {
    title: "No monthly subscription",
    description:
      "There is no fixed monthly software subscription. Your Fyncho platform fee follows the eligible booking and payment value processed through the platform.",
  },
  {
    title: "No setup fee",
    description:
      "Creating your business and setting up your Fyncho business software does not require a separate setup fee.",
  },
  {
    title: "No feature tiers",
    description:
      "There are no Starter, Professional or Business plans. The Fyncho platform is available without feature-based subscription tiers.",
  },
];

const steps = [
  {
    n: "01",
    t: "Set up your business",
    d: "Create your Fyncho business software, add your services and team, configure your booking settings and publish your business presence.",
  },
  {
    n: "02",
    t: "Accept bookings",
    d: "Customers explore your services, see available appointment times and book through your Fyncho business software.",
  },
  {
    n: "03",
    t: "Pay as you grow",
    d: `Fyncho charges ${PLATFORM_FEE_LABEL} on eligible booking and payment value processed through the platform. Your platform fee therefore follows the activity coming through Fyncho.`,
  },
];

const included = [
  {
    title: "Your business presence",
    points: [
      "Professional business software",
      "Unique business address",
      "Services, gallery and team profiles",
      "Business information and contact details",
    ],
  },
  {
    title: "The booking journey",
    points: [
      "Online booking",
      "Service availability",
      "Booking status and queue visibility",
      "Appointment reminders and notifications",
    ],
  },
  {
    title: "Services and team",
    points: [
      "Service descriptions, durations and pricing",
      "Team management",
      "Working hours and availability",
      "Staff roles and permissions",
    ],
  },
  {
    title: "Customers",
    points: [
      "Customer management",
      "Customer accounts",
      "Appointment history",
      "Memberships and loyalty",
    ],
  },
  {
    title: "Payments",
    points: [
      "Online payment collection",
      "Booking deposits",
      "Payment requirements",
      "Payment and booking information",
    ],
  },
  {
    title: "Business management",
    points: [
      "Business management dashboard",
      "Revenue reports",
      "Business activity overview",
      "Team performance insights",
    ],
  },
];

const includedIcons = [Globe2, CalendarCheck2, Users, Sparkles, CreditCard, BarChart3] as const;

const includedHighlights = [
  [
    "One platform",
    "Services, bookings, customers and payments stay connected in one place. Your calendar and customers records all live on the same platform.",
  ],
  ["No tiers", "No feature-based subscription plans and no add-on modules. Everything is included in the platform fee, so nothing is locked behind a higher plan."],
  [
    "Ready from day one",
    "Every capability is available as soon as your business goes live. No setup wait, no feature unlocks, and no upgrade required to start taking bookings.",
  ],
] as const;

const audiences = [
  {
    title: "Independent",
    description:
      "For independent professionals and business owners who want professional tools to manage services, customers, bookings and daily operations.",
  },
  {
    title: "Growing Team",
    description:
      "For businesses with a growing team that need to manage staff, services, schedules, appointments and customers in one place.",
  },
  {
    title: "Specialist Studio",
    description:
      "For focused service businesses where specialised services, customer relationships and a smooth booking experience matter most.",
  },
  {
    title: "Multi-location Group",
    description:
      "For businesses operating across multiple locations that want to manage their business activity through one platform.",
  },
];

const faqs = [
  {
    q: "Is there a monthly subscription?",
    a: "No. Fyncho uses a percentage-based platform fee instead of a fixed monthly subscription.",
  },
  {
    q: "What percentage does Fyncho charge?",
    a: `The Fyncho platform fee is ${PLATFORM_FEE_LABEL} on eligible booking and payment value processed through Fyncho.`,
  },
  {
    q: "Are features restricted by plan?",
    a: "No. Fyncho does not use feature-based subscription tiers. The platform is available without separate feature plans.",
  },
  {
    q: "Is there a setup fee?",
    a: "No. Fyncho does not charge a separate setup fee for creating and setting up your business software.",
  },
  {
    q: "Are payment gateway fees included in the Fyncho fee?",
    a: `No. The ${PLATFORM_FEE_LABEL} Fyncho platform fee is separate from any payment gateway processing fee that may apply to online payments.`,
  },
  {
    q: "How much is the payment gateway fee?",
    a: "Payment gateway processing fees vary by gateway, payment method and market. They are separate from the Fyncho platform fee and are not included in the percentage shown above.",
  },
  {
    q: "What happens if I have fewer bookings?",
    a: `Because the platform fee is a percentage of what you process, you pay less in quieter months and more when you take more bookings and payments.`,
  },
  {
    q: "What happens as my business grows?",
    a: `The platform fee remains ${PLATFORM_FEE_LABEL}. As more eligible booking and payment value is processed through Fyncho, the amount paid in platform fees increases proportionally.`,
  },
];

type ChargeLine = {
  label: string;
  detail: string;
  rate?: string;
  rateNote?: string;
};

const charges: ChargeLine[] = [
  {
    label: "Fyncho platform fee",
    detail:
      `A usage-based platform fee of ${PLATFORM_FEE_LABEL} on eligible booking and payment value processed through your Fyncho business software. You pay nothing toward a fixed monthly software subscription — the fee scales with your activity, so quieter months cost less and every feature stays included with no tiers or upgrade paths.`,
    rate: PLATFORM_FEE_LABEL,
  },
  {
    label: "Payment gateway processing fee",
    detail:
      "A separate third-party processing fee may apply when customers pay online. The exact amount depends on the payment gateway, payment method and market where the transaction takes place, and it is charged independently of the Fyncho platform fee. It is not included in the platform fee percentage and appears as its own line item.",
    rateNote: "Applicable",
  },
];

const modelComparison = {
  traditional: {
    label: "Subscription model",
    headline: "Fixed monthly payment",
    detail:
      "A flat monthly software charge you pay every month whether your business is fully booked or quiet. It stays the same regardless of how many appointments you take or payments you process, and useful features are often locked behind pricier tiers.",
    formula: "Monthly subscription → fixed software cost",
  },
  fyncho: {
    label: "Fyncho model",
    headline: `${PLATFORM_FEE_LABEL} on eligible processed value`,
    detail:
      "A percentage-based platform fee that scales with the eligible booking and payment value processed through Fyncho. You pay more when you take more bookings and payments, and less when things are quieter — there's no flat monthly charge to cover when business slows down.",
    formula: "Processed booking value → platform fee → usage-based cost",
  },
};

/**
 * Each image keeps its prompt beside the asset path. Set `generated` to `false`
 * on an image that should show its prompt instead, then set it back to `true`
 * once the generated image has been saved at `src`.
 */
const pricingImages = {
  model: {
    src: "/assets/admin-website/pricing-different-work-banner.png",
    generated: true,
    alt: "Refined service business workspace with a clear pricing card",
    label: "Simple by design",
    caption: "One clear platform fee instead of tiers and monthly subscriptions.",
    prompt:
      "A premium editorial commercial photograph of a refined service business counter with a tablet showing a single clean pricing card, a brass pen and a small vase of flowers, warm natural daylight, cream and beige palette with brass accents, minimalist luxury hospitality feel, shallow depth of field, high-end commercial photography, 16:9 aspect ratio, no text overlays.",
  },
  booking: {
    src: "/assets/admin-website/pricing-mobile-booking.webp",
    generated: true,
    alt: "Customer booking an appointment on a phone in a salon",
    label: "Booking in motion",
    caption: "Every booking feeds the same connected platform, from first click to payment.",
    prompt:
      "A close-up editorial lifestyle photograph of a customer's hand holding a smartphone showing a clean booking confirmation in a sunlit salon waiting area, soft bokeh of styling stations, warm cream and brass tones, natural daylight, high-end commercial photography, 16:9 aspect ratio, no text overlays.",
  },
  included: {
    src: "/assets/admin-website/dashboard-preview.jpg",
    generated: true,
    alt: "Fyncho business management dashboard showing appointments, revenue and customers",
    label: "Inside the platform",
    caption: "Services, bookings, customers and revenue stay in one view.",
    prompt:
      "A premium editorial photograph of a laptop on a warm stone reception desk displaying a clean business dashboard with calendar, revenue and customer panels, softly blurred salon interior behind it, cream and brass palette, natural window light, shallow depth of field, high-end commercial photography, 16:9 aspect ratio, no text overlays.",
  },
  audiences: {
    src: "/assets/admin-website/pricing-fyncho-for-banner.png",
    generated: true,
    alt: "Woman salon owner and male spa professional reviewing one platform together",
    label: "One platform, many businesses",
    caption: "Built around the way different service businesses actually work.",
    prompt:
      "A warm editorial photograph of a refined cream and brass studio where a woman salon owner and a male spa professional review a single tablet dashboard together, subtle salon styling tools and spa treatment products arranged neatly in the background, a clinic reception detail and a studio workspace suggested in the same calm interior, soft natural window light, potted greenery, calm professional hospitality atmosphere, high-end editorial photography, 16:9 aspect ratio, no text overlays.",
  },
  payments: {
    src: "/assets/admin-website/pricing-payment-transparency.png",
    generated: true,
    alt: "Payment terminal and phone showing a booking payment confirmation",
    label: "Clear at checkout",
    caption: "The platform fee and any gateway fee stay separate and easy to understand.",
    prompt:
      "A clean editorial photograph of a payment terminal beside a smartphone showing a payment confirmation on a salon counter, folded towels and brass details in soft daylight, cream palette, high-end commercial product photography, 16:9 aspect ratio, no text overlays.",
  },
} as const;

type PricingImage = (typeof pricingImages)[keyof typeof pricingImages];

/** Shown in place of an image until its prompt has been generated. */
function ImagePromptPlaceholder({ image }: { image: PricingImage }) {
  return (
    <div className="flex min-h-72 w-full flex-col justify-between gap-5 bg-primary p-6 text-primary-foreground sm:min-h-80 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass sm:text-[10px]">
          Image prompt
        </p>
        <span className="rounded-full border border-brass/30 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-brass">
          Awaiting generation
        </span>
      </div>

      <p className="select-text text-wrap text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
        {image.prompt}
      </p>

      <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-primary-foreground/45">
        {image.src}
      </p>
    </div>
  );
}

/** Shared two-column split used by the Home, Features and Solutions pages. */
const splitGrid =
  "grid gap-6 min-[640px]:gap-8 min-[1201px]:grid-cols-12 min-[1201px]:gap-12 min-[1201px]:gap-16";

/** Plain section heading matching the Features and Home content sections. */
function SectionIntro({
  eyebrow,
  title,
  description,
  className = "min-[1201px]:max-w-2xl",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <span className="rule-brass mb-5" />
      <p className="eyebrow">{eyebrow}</p>

      <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">{title}</h2>

      {description && (
        <p className="mt-4 text-wrap leading-relaxed text-muted-foreground min-[1201px]:text-pretty">{description}</p>
      )}
    </div>
  );
}

/** Icon bubble and numeral header shared by the content cards on other pages. */
function CardHeader({
  icon: Icon,
  numeral,
  dark = false,
}: {
  icon: ComponentType<{ size?: number; strokeWidth?: number; "aria-hidden"?: boolean }>;
  numeral: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`flex items-start justify-between gap-4 border-b pb-5 ${
        dark ? "border-primary-foreground/20" : "border-line"
      }`}
    >
      <span
        className={`flex size-11 items-center justify-center rounded-full border transition-all duration-300 ${
          dark
            ? "border-brass/40 bg-brass/15 text-brass group-hover:border-brass group-hover:bg-brass group-hover:text-primary"
            : "border-brass/30 bg-brass/10 text-brass group-hover:border-brass group-hover:bg-brass group-hover:text-accent-foreground"
        }`}
      >
        <Icon size={18} strokeWidth={1.75} aria-hidden />
      </span>
      <span className="numeral">{numeral}</span>
    </div>
  );
}

function PricingImageCard({
  image,
  aspect = "aspect-[16/9]",
  surface = false,
}: {
  image: PricingImage;
  aspect?: string;
  surface?: boolean;
}) {
  return (
    <figure
      className={`scroll-reveal overflow-hidden rounded-xl border border-line shadow-lift ${
        surface ? "bg-surface" : "bg-background"
      }`}
    >
      {image.generated ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={1600}
          height={900}
          sizes="(min-width: 1025px) 58vw, 92vw"
          className={`${aspect} w-full object-cover`}
          unoptimized
        />
      ) : (
        <ImagePromptPlaceholder image={image} />
      )}
      <figcaption className="flex min-h-24 items-end gap-4 border-t border-line bg-primary px-5 py-4 text-primary-foreground sm:px-7">
        <span aria-hidden="true" className="mb-1 h-10 w-px shrink-0 bg-brass" />
        <div className="min-w-0 flex-1">
          <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass sm:text-[10px]">
            {image.label}
          </p>
          <p className="mt-1 font-display text-xl leading-tight sm:text-2xl">
            {image.caption}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}

export default function PricingPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Pricing"
        topRight="Simple, transparent pricing"
        kicker="No monthly subscription"
        title={
          <>
            Pay as your business <em className="italic text-brass">grows.</em>
          </>
        }
        intro={`No monthly subscription. No feature tiers. Fyncho charges ${PLATFORM_FEE_LABEL} on eligible booking and payment value processed through the platform. Online payments may also carry a separate payment gateway processing fee.`}
        image={pricingBanner.src}
        imageAlt={pricingBanner.alt}
        imagePrompt={pricingBanner.generated ? undefined : pricingBanner.prompt}
        secondaryCta={{ label: "See how it works", to: "/how-it-works" }}
        panel={{
          title: "Included from day one",
          badge: "No tiers",
          items: [
            { icon: Sparkles, label: "Every feature" },
            { icon: Globe2, label: "Business address" },
            { icon: CalendarCheck2, label: "Online bookings" },
            { icon: Users, label: "Customer records" },
            { icon: CreditCard, label: "Payments & deposits" },
            { icon: BarChart3, label: "Reports & insights" },
          ],
          link: { label: "Explore all features", to: "/features" },
        }}
        meta={[
          { label: "Model", value: "One clear platform fee" },
          { label: "Commitment", value: "No monthly subscription" },
          { label: "Included", value: "Every feature, no tiers" },
        ]}
      />

      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-6 py-10 shadow-lift ring-1 ring-brass/30 sm:px-10 sm:py-14 lg:px-14 lg:py-20">
          <div className="grid gap-6 min-[640px]:gap-8 min-[1024px]:grid-cols-12 min-[1024px]:gap-12 min-[1024px]:items-start">
            <div className="scroll-reveal min-[1024px]:col-span-6">
              <span className="rule-brass" />

              <p className="eyebrow mt-7">One clear platform fee</p>

              <p className="mt-5 font-display text-6xl leading-[0.85] text-brass sm:text-8xl min-[1024px]:text-9xl">
                {PLATFORM_FEE_LABEL}
              </p>

              <p className="mt-6 max-w-[34ch] text-lg leading-relaxed text-primary-foreground/70">
                on eligible booking and payment value processed through your Fyncho
                business software.
              </p>

              <GatewayCharge tone="onDark" />
            </div>

            <ul className="scroll-reveal divide-y divide-primary-foreground/15 border-y border-primary-foreground/15 min-[1024px]:col-span-6">
              {assurances.map((item) => (
                <li key={item.title} className="py-6">
                  <div>
                    <h2 className="font-display text-xl text-primary-foreground sm:text-2xl">
                      {item.title}
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-primary-foreground/60 min-[1024px]:max-w-[44ch]">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionIntro
            eyebrow="Why it works differently"
            title="A pricing model that follows your booking activity."
            description="Instead of a fixed monthly subscription, your Fyncho platform fee is a percentage of eligible booking and payment value processed through the platform. The fee follows your activity, so you pay less in quieter months. Online payments may carry a separate gateway fee, and every feature is included with no tiers."
          />

          <div className={`mt-10 ${splitGrid} min-[1201px]:items-center sm:mt-12`}>
            <div className="grid h-full gap-4 min-[1024px]:col-span-12 min-[1024px]:grid-cols-2">
              <div className="scroll-reveal group relative flex h-full flex-col overflow-hidden rounded-xl border border-line bg-background p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:p-6">
                <CardHeader icon={CreditCard} numeral="01" />

                <p className="mt-4 font-display text-xl leading-tight sm:text-2xl">
                  {modelComparison.traditional.headline}
                </p>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {modelComparison.traditional.detail}
                </p>

                <p className="mt-4 border-t border-line pt-4 font-mono text-xs leading-relaxed text-muted-foreground">
                  {modelComparison.traditional.formula}
                </p>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl border-b-4 border-brass [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-400 group-hover:[clip-path:inset(0)]"
                />
              </div>

              <div className="scroll-reveal group relative flex h-full flex-col overflow-hidden rounded-xl bg-primary p-5 text-primary-foreground shadow-card ring-1 ring-brass/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift sm:p-6">
                <CardHeader icon={Sparkles} numeral="02" dark />

                <p className="mt-4 font-display text-xl leading-tight sm:text-2xl">
                  {modelComparison.fyncho.headline}
                </p>

                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">
                  {modelComparison.fyncho.detail}
                </p>

                <p className="mt-4 border-t border-primary-foreground/20 pt-4 font-mono text-xs leading-relaxed text-primary-foreground/60">
                  {modelComparison.fyncho.formula}
                </p>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl border-b-4 border-brass [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-400 group-hover:[clip-path:inset(0)]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className={`${splitGrid} items-center`}>
          <div className="scroll-reveal min-[1201px]:col-span-5">
            <SectionIntro
              eyebrow="How it works"
              title="Three steps, and the platform fee follows the value processed."
              description="Set up your business, start accepting bookings and let the percentage-based platform fee follow the eligible booking and payment value processed through Fyncho."
            />

            <ul className="mt-8 space-y-3">
              {steps.map((step) => (
                <li
                  key={step.n}
                  className="flex items-start gap-3 border-b border-line pb-3 text-sm last:border-b-0"
                >
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brass/15 text-brass">
                    <Check size={12} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{step.d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="scroll-reveal min-[1201px]:col-span-7">
            <PricingImageCard image={pricingImages.booking} surface />
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className={`${splitGrid} items-center`}>
            <div className="scroll-reveal min-[1201px]:order-2 min-[1201px]:col-span-5">
              <SectionIntro
                eyebrow="No feature restrictions"
                title="Everything you need. One platform."
                description="Every capability below is part of the standard Fyncho platform — online bookings, payments, customer records, reports, and more — all included from day one. No feature-based subscription tiers or paywalled add-ons."
              />

              <ul className="mt-8 space-y-3">
                {includedHighlights.map(([, copy]) => (
                  <li
                    key={copy}
                    className="flex items-start gap-3 border-b border-line pb-3 text-sm last:border-b-0"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brass/15 text-brass">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{copy}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="scroll-reveal min-[1201px]:order-1 min-[1201px]:col-span-7">
              <div className="overflow-hidden rounded-xl border border-line bg-background shadow-lift">
                <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                  <span className="size-2 rounded-full bg-muted-foreground/25" />
                  <span className="size-2 rounded-full bg-muted-foreground/25" />
                  <span className="size-2 rounded-full bg-muted-foreground/25" />
                  <span className="ml-3 min-w-0 flex-1 truncate rounded-full border border-line bg-muted px-3 py-1 font-mono text-[9px] text-muted-foreground sm:text-[10px]">
                    Fyncho business dashboard
                  </span>
                </div>
                <Image
                  src={pricingImages.included.src}
                  alt={pricingImages.included.alt}
                  width={1408}
                  height={912}
                  sizes="(min-width: 1024px) 72vw, 92vw"
                  className="aspect-[16/10] w-full object-cover"
                  unoptimized
                />
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 wide:grid-cols-3">
            {included.map((group, i) => {
              const Icon = includedIcons[i] ?? Sparkles;

              return (
                <div
                  key={group.title}
                  className="scroll-reveal group relative flex min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-background p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:p-8"
                >
                  <CardHeader icon={Icon} numeral={String(i + 1).padStart(2, "0")} />

                  <h3 className="mt-5 font-display text-xl leading-tight sm:text-2xl">
                    {group.title}
                  </h3>

                  <ul className="mt-5 space-y-3 text-sm leading-relaxed sm:text-base">
                    {group.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-muted-foreground"
                      >
                        <span aria-hidden="true" className="text-brass">
                          ✓
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>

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

      <section className="border-y border-line py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className={`${splitGrid} items-center`}>
            <div className="scroll-reveal min-[1201px]:col-span-5">
              <SectionIntro
                eyebrow="Who Fyncho is for"
                title="The same platform, whichever kind of service business you run."
                description="These are business types, not pricing tiers. Whether you run a salon, spa, clinic, or studio, the platform and percentage-based pricing model stay the same — no feature tiers, no upgrade paths, and one clear rate for everyone."
              />

              <ul className="mt-8 space-y-3">
                {audiences.map((audience) => (
                  <li
                    key={audience.title}
                    className="flex items-start gap-3 border-b border-line pb-3 text-sm last:border-b-0"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brass/15 text-brass">
                      <Check size={12} strokeWidth={3} aria-hidden="true" />
                    </span>
                    <span>{audience.description}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="scroll-reveal min-[1201px]:col-span-7">
              <PricingImageCard image={pricingImages.audiences} surface />
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionIntro
            eyebrow="Payment transparency"
            title="Your platform fee and payment gateway fee are separate."
            description={`When customers pay online through Fyncho, the Fyncho platform fee and any payment gateway processing fee are separate charges. Fyncho's platform fee remains ${PLATFORM_FEE_LABEL}, while any payment gateway processing fee depends on the gateway and payment method used.`}
          />

          <div className={`mt-10 ${splitGrid} min-[1201px]:items-center sm:mt-12`}>
            <div className="grid h-full gap-4 min-[1024px]:col-span-12 min-[1024px]:grid-cols-2">
              {charges.map((charge, i) => {
                const Icon = i === 0 ? CreditCard : Globe2;
                const dark = i === 1;

                return (
                  <div
                    key={charge.label}
                    className={`scroll-reveal group relative flex h-full flex-col overflow-hidden rounded-xl p-5 shadow-card transition-all duration-300 hover:-translate-y-1 sm:p-6 ${
                      dark
                        ? "bg-primary text-primary-foreground ring-1 ring-brass/40 hover:shadow-lift"
                        : "border border-line bg-background hover:border-brass/40 hover:shadow-lift"
                    }`}
                  >
                    <CardHeader
                      icon={Icon}
                      numeral={String(i + 1).padStart(2, "0")}
                      dark={dark}
                    />

                    <div className="mt-4 flex items-baseline justify-between gap-3">
                      <p className="font-display text-xl leading-tight sm:text-2xl">
                        {charge.label}
                      </p>

                      {charge.rate ? (
                        <span className="font-display text-4xl leading-none text-brass">
                          {charge.rate}
                        </span>
                      ) : (
                        <span
                          className={`font-mono text-[10px] uppercase tracking-[0.18em] ${
                            dark ? "text-primary-foreground/60" : "text-muted-foreground"
                          }`}
                        >
                          {charge.rateNote}
                        </span>
                      )}
                    </div>

                    <p
                      className={`mt-2 text-sm leading-relaxed ${
                        dark ? "text-primary-foreground/70" : "text-muted-foreground"
                      }`}
                    >
                      {charge.detail}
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
        </div>
      </section>

      <section className="border-t border-line py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className={splitGrid}>
            <div className="scroll-reveal min-[1201px]:col-span-5">
              <SectionIntro
                eyebrow="Pricing questions"
                title="Straight answers before you decide."
                description="Everything you need to know about the platform fee, bookings and payments — answered clearly, in one place."
              />

              <Link
                href="/contact"
                className="group mt-6 inline-flex items-center gap-2 whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-brass-soft transition-colors hover:text-brass"
              >
                Talk to us
                <ArrowRight
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="scroll-reveal min-[1201px]:col-span-7">
              <div className="grid gap-3">
                {faqs.map((faq, index) => (
                  <FaqItem
                    key={faq.q}
                    index={index}
                    question={faq.q}
                    answer={faq.a}
                    className="bg-surface border-surface/40 text-secondary-foreground"
                  />
                ))}
              </div>

              <div className="mt-6 flex flex-col items-start gap-3 rounded-xl border border-dashed border-brass/40 bg-brass/5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div>
                  <p className="font-display text-lg leading-tight">
                    Still have a question?
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Our team is happy to help you get started.
                  </p>
                </div>

                <Link
                  href="/contact"
                  className="group btn-shine inline-flex items-center justify-center gap-1.5 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-brass-soft hover:shadow-card"
                >
                  Talk to us
                  <ArrowRight
                    size={14}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ClosingCta
        title="Your business, online — at one clear platform rate."
        description={`Create your Fyncho business software, start taking bookings and pay ${PLATFORM_FEE_LABEL} on eligible booking and payment value processed through the platform. Any payment gateway processing fee is separate.`}
        primary={{ label: "Get Your Business Software", to: "/register" }}
        secondary={{ label: "See how it works", to: "/how-it-works" }}
      />
    </SiteShell>
  );
}