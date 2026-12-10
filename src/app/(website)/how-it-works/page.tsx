import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarCheck2,
  Clock3,
  Globe2,
  Settings2,
  Sparkles,
  UserCog,
  Users,
} from "lucide-react";
import { SiteShell, PageHero } from "@/components/admin/admin-website/site-shell";
import {
  ClosingCta,
  SectionHeading,
} from "@/components/admin/admin-website/marketing-sections";

const TITLE = "How It Works — Get Your Business Live with Fyncho";
const DESCRIPTION =
  "Create your Fyncho account, choose your unique business address, add your services and team, and start managing bookings, customers and payments from one platform.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

const steps = [
  {
    n: "01",
    t: "Create your account",
    d: "Register your business and create your Fyncho account with your basic business information.",
    icon: UserCog,
  },
  {
    n: "02",
    t: "Choose your business address",
    d: "Choose a unique name for your business and get your own easy-to-remember address, such as glam-studio.fyncho.com.",
    icon: Globe2,
  },
  {
    n: "03",
    t: "Set up your business",
    d: "Add your business information, services, pricing, durations, team members, availability and gallery.",
    icon: Sparkles,
  },
  {
    n: "04",
    t: "Start taking bookings",
    d: "Once your business is ready, share your Fyncho address and let customers explore your services and book online.",
    icon: CalendarCheck2,
  },
];

const preparation = [
  {
    title: "Your business",
    copy: "Business name, contact details, introduction and gallery images.",
    icon: Globe2,
  },
  {
    title: "Your services",
    copy: "Service descriptions, prices and durations.",
    icon: Settings2,
  },
  {
    title: "Your team",
    copy: "Team member profiles, working hours and availability.",
    icon: Users,
  },
  {
    title: "Your booking settings",
    copy: "Deposits, cancellation requirements and appointment settings.",
    icon: Clock3,
  },
];

const afterLaunch = [
  [
    "Be discovered",
    "Share one memorable business address across search, social profiles, messages and printed material.",
  ],
  [
    "Take bookings",
    "Let customers explore services, see available times and book without waiting for a reply.",
  ],
  [
    "Build relationships",
    "Use customer accounts, appointment history, memberships and loyalty to support repeat visits.",
  ],
  [
    "Manage your business",
    "Keep appointments, customers, services, team members, payments and business activity together.",
  ],
] as const;

/** Each generated image keeps its brief beside the asset path, as on the other pages. */
const howItWorksImages = {
  ready: {
    src: "/assets/admin-website/how-it-works-ready-banner.png",
    alt: "Fyncho business page with services and online booking",
    label: "Once you're ready",
    caption: "Your business has a place customers can return to.",
    prompt:
      "A premium editorial photograph of a professional business page on a laptop in a warm cream studio, showing a service menu and booking calendar, brass accents, natural window light, potted greenery, shallow depth of field, high-end commercial photography, 16:9 aspect ratio, no text overlays.",
  },
  afterLaunch: {
    src: "/assets/admin-website/how-it-works-launch-banner.png",
    alt: "Returning customer welcomed at a service business reception",
    label: "After launch",
    caption: "Your business address becomes the place customers return to.",
    prompt:
      "A warm editorial photograph of a returning customer being welcomed at a refined salon reception, a tablet on the desk showing an upcoming appointment, cream and brass interior, soft window light, professional and inviting atmosphere, high-end hospitality photography, 16:9 aspect ratio, no text overlays.",
  },
} as const;

type HowItWorksImage = (typeof howItWorksImages)[keyof typeof howItWorksImages];

function SectionImageCard({
  image,
  surface = false,
}: {
  image: HowItWorksImage;
  surface?: boolean;
}) {
  return (
    <figure
      className={`scroll-reveal overflow-hidden rounded-xl border border-line shadow-lift ${
        surface ? "bg-surface" : "bg-background"
      }`}
    >
      <Image
        src={image.src}
        alt={image.alt}
        width={1600}
        height={900}
        sizes="(min-width: 1025px) 58vw, 92vw"
        className="aspect-[16/9] w-full object-cover"
        unoptimized
      />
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

export default function HowItWorksPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="How it works"
        topRight="Get started with Fyncho"
        kicker="Four simple steps"
        title={
          <>
            Four simple steps to{" "}
            <em className="italic text-brass">your own platform.</em>
          </>
        }
        intro="Fyncho brings your business presence, services, team, customers, bookings and payments together in one place, so you can get started without managing separate systems."
        image="/assets/admin-website/how-it-works-banner.png"
        imageAlt="Professional service business workspace"
        secondaryCta={{ label: "Explore features", to: "/features" }}
        panel={{
          title: "Your setup path",
          badge: "4 steps",
          items: [
            { icon: UserCog, label: "Create your account" },
            { icon: Globe2, label: "Choose your address" },
            { icon: Sparkles, label: "Add services & team" },
            { icon: CalendarCheck2, label: "Start taking bookings" },
          ],
          link: { label: "See all features", to: "/features" },
        }}
        meta={[
          { label: "Time", value: "Ready in minutes" },
          { label: "Setup", value: "No separate systems" },
          { label: "Result", value: "A business address of your own" },
        ]}
      />

      {/* ── FOUR STEPS ────────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <li
                key={step.n}
                className="scroll-reveal group relative flex min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:min-h-72 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
                  <span className="flex size-12 items-center justify-center rounded-full border border-brass/30 bg-brass/10 text-brass transition-all duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-accent-foreground">
                    <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground/70">
                    {step.n}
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
      </section>

      {/* ── WHAT YOU PREPARE ──────────────────────────────────────────── */}
      <section className="border-y border-line bg-surface py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionHeading
            natural
            eyebrow="What you prepare"
            title="Start with the information your customers already need."
            description="Bring together your business details, services, team information and images. Fyncho turns those essentials into a clear professional business presence."
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {preparation.map((item, i) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="scroll-reveal group relative flex min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-background p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:min-h-72 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
                    <span className="flex size-11 items-center justify-center rounded-full border border-brass/30 bg-brass/10 text-brass transition-all duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-accent-foreground">
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="numeral">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl leading-tight sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.copy}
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

      {/* ── ONCE YOU'RE READY ─────────────────────────────────────────── */}
      <section className="border-b border-line bg-background py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-6 min-[640px]:gap-8 min-[1025px]:grid-cols-12 min-[1025px]:gap-16">
            <div className="scroll-reveal min-[1025px]:col-span-5">
              <p className="eyebrow">Once you&apos;re ready</p>

              <h2 className="mt-4 text-4xl sm:text-5xl">
                Your business has a place customers can return to.
              </h2>

              <p className="mt-4 max-w-[52ch] text-pretty text-muted-foreground">
                Share your Fyncho business address, let customers explore your services and
                make appointments online, while you manage the business from your dashboard.
              </p>

              <Link
                href="/register"
                className="mt-8 inline-block rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brass-soft"
              >
                Get Your Business Software
              </Link>
            </div>

            <div className="scroll-reveal min-[1025px]:col-span-7">
              <SectionImageCard image={howItWorksImages.ready} surface />
            </div>
          </div>
        </div>
      </section>

      {/* ── AFTER LAUNCH ──────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="grid items-center gap-6 min-[640px]:gap-8 min-[1025px]:grid-cols-12 min-[1025px]:gap-16">
          <div className="scroll-reveal min-[1025px]:col-span-5 min-[1025px]:order-2">
            <SectionHeading
              eyebrow="After launch"
              title="Your business address becomes the place customers return to."
            />

            <dl className="mt-8 divide-y divide-line border-y border-line">
              {afterLaunch.map(([title, copy]) => (
                <div
                  key={title}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-3 sm:gap-4"
                >
                  <dt className="font-display text-xl">{title}</dt>
                  <dd className="text-sm leading-relaxed text-muted-foreground sm:col-span-2">
                    {copy}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="scroll-reveal min-[1025px]:col-span-7 min-[1025px]:order-1">
            <SectionImageCard image={howItWorksImages.afterLaunch} surface />
          </div>
        </div>
      </section>

      <ClosingCta
        title="Give your business a place of its own."
        description="Create your account, choose your business address and bring your services, team, customers and bookings together with Fyncho."
        secondary={{ label: "View Pricing", to: "/pricing" }}
      />
    </SiteShell>
  );
}
