import type { Metadata } from "next";
import Image from "next/image";
import {
  CalendarCheck2,
  Check,
  Clock3,
  Globe2,
  Settings2,
  Sparkles,
  UserCog,
  Users,
} from "lucide-react";
import { SiteShell, PageHero } from "@/components/admin/admin-website/site-shell";
import { ClosingCta } from "@/components/admin/admin-website/marketing-sections";

const TITLE = "How It Works — Get Your Business Live with Fyncho";
const DESCRIPTION =
  "Create your Fyncho account, choose your unique business address, add your services and team, and start managing bookings, customers and payments from one platform.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

const howItWorksBanner = {
  src: "/assets/admin-website/how-it-works-banner.png",
  generated: true,
  alt: "Service business owner and team member setting up bookings in a refined studio",
  prompt:
    "A premium editorial hero photograph of a confident woman service business owner and a male team member setting up a booking page together at a warm cream and brass reception desk, a laptop and tablet showing a clean service list and calendar, elegant interior with soft natural window light, potted greenery, calm professional atmosphere, shallow depth of field, generous negative space on the left for headline text, high-end hospitality photography, 16:9 aspect ratio, no text overlays.",
} as const;

const steps = [
  {
    n: "01",
    t: "Create your account",
    d: "Register your business and create your Fyncho account with your basic business information. Your account gives you one place to manage your business presence, services, team and bookings.",
    icon: UserCog,
  },
  {
    n: "02",
    t: "Choose your business address",
    d: "Choose a unique name and get your easy-to-remember address, such as glam-studio.fyncho.com. Share this link so customers can find and book your services online.",
    icon: Globe2,
  },
  {
    n: "03",
    t: "Set up your business",
    d: "Add your business information, services, pricing, durations, team members, availability and gallery. Set working hours and booking settings so customers see accurate appointment times.",
    icon: Sparkles,
  },
  {
    n: "04",
    t: "Start taking bookings",
    d: "Once your business is ready, share your Fyncho address and let customers explore and book your services online. New bookings and customer details stay together in your dashboard.",
    icon: CalendarCheck2,
  },
];

const preparation = [
  {
    title: "Your business",
    copy: "Business name, contact details, an introduction and gallery images that show your work. These essentials become your public storefront — the first thing customers see and book from.",
    icon: Globe2,
  },
  {
    title: "Your services",
    copy: "Service descriptions, prices and durations for each offering. Customers can compare options clearly and book the right appointment without back-and-forth.",
    icon: Settings2,
  },
  {
    title: "Your team",
    copy: "Team member profiles, working hours and availability. Customers see who is available and when, so every booking goes to the right person.",
    icon: Users,
  },
  {
    title: "Your booking settings",
    copy: "Deposits, cancellation requirements and appointment settings. Set the rules up front so bookings run smoothly and your calendar stays under your control.",
    icon: Clock3,
  },
];

const afterLaunch = [
  [
    "Be discovered",
    "Share one memorable business address across search, social profiles, messages and printed material so customers always know how to find you.",
  ],
  [
    "Take bookings",
    "Let customers explore services, see available times and book online without waiting for a reply. Confirmed bookings go straight to your dashboard.",
  ],
  [
    "Build relationships",
    "Use customer accounts, appointment history, memberships and loyalty to encourage repeat visits and keep customers coming back.",
  ],
  [
    "Manage your business",
    "Keep appointments, customers, services, team members, payments and business activity together in one place so everything stays connected.",
  ],
] as const;

/**
 * Each image keeps its prompt beside the asset path. Set `generated` to `false`
 * to show the prompt instead of the asset, then set it back to `true` once the
 * generated image has been saved at `src`.
 */
const howItWorksImages = {
  ready: {
    src: "/assets/admin-website/how-it-works-ready-banner.png",
    generated: true,
    alt: "Fyncho business page with services and online booking",
    label: "Once you're ready",
    caption: "Share your Fyncho address and let customers book online.",
    prompt:
      "A premium editorial photograph of a professional business page on a laptop in a warm cream studio, showing a service menu and booking calendar, brass accents, natural window light, potted greenery, shallow depth of field, high-end commercial photography, 16:9 aspect ratio, no text overlays.",
  },
  afterLaunch: {
    src: "/assets/admin-website/how-it-works-launch-banner.png",
    generated: true,
    alt: "Woman owner welcoming a returning customer with a male team member at a service business reception",
    label: "After launch",
    caption: "One address customers return to, with services they can book online.",
    prompt:
      "A warm editorial photograph of a refined service business reception in cream and brass, a woman business owner welcoming a returning female customer while a male team member prepares a tablet showing an upcoming booking, a laptop with a clean service list nearby, soft natural window light, potted greenery, calm professional hospitality mood, shallow depth of field, high-end hospitality photography, 16:9 aspect ratio, no text overlays.",
  },
} as const;

type HowItWorksImage = (typeof howItWorksImages)[keyof typeof howItWorksImages];

/** Shown in place of an image until its prompt has been generated. */
function ImagePromptPlaceholder({ image }: { image: HowItWorksImage }) {
  return (
    <div className="flex min-h-72 w-full flex-col justify-between gap-5 bg-primary p-6 text-primary-foreground sm:min-h-80 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-brass">
          Image prompt
        </p>
        <span className="rounded-full border border-brass/30 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-brass">
          Awaiting generation
        </span>
      </div>

      <p className="select-text text-wrap text-sm leading-relaxed text-primary-foreground/85 sm:text-base">
        {image.prompt}
      </p>

      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-primary-foreground/55">
        {image.src}
      </p>
    </div>
  );
}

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
      {image.generated ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={1600}
          height={900}
          sizes="(min-width: 1025px) 58vw, 92vw"
          className="aspect-[16/9] w-full object-cover"
          unoptimized
        />
      ) : (
        <ImagePromptPlaceholder image={image} />
      )}
      <figcaption className="flex min-h-24 items-end gap-4 border-t border-line bg-primary px-5 py-4 text-primary-foreground sm:px-7">
        <span aria-hidden="true" className="mb-1 h-10 w-px shrink-0 bg-brass" />
        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-brass">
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
        intro="Fyncho brings your business presence, services, team, customers, bookings and payments together in one place. Set up your business profile, list your services and team, share your business address and let customers book online — all without juggling separate systems."
        image={howItWorksBanner.src}
        imageAlt={howItWorksBanner.alt}
        imagePrompt={howItWorksBanner.generated ? undefined : howItWorksBanner.prompt}
        secondaryCta={{ label: "Customer stories", to: "/customers" }}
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
        <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 wide:grid-cols-4">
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
          <div className="min-[1201px]:max-w-2xl">
            <span className="rule-brass mb-5" />
            <p className="eyebrow">What you prepare</p>

            <h2 className="mt-4 text-3xl leading-[1.14] sm:text-[2.5rem]">
              Start with the information your customers already need.
            </h2>

            <p className="mt-4 text-wrap text-muted-foreground min-[1201px]:text-pretty">
              Bring together your business details, services, team information and images. Add
              contact details, service names, prices and durations, team member profiles, working
              hours and gallery images that show your work. Fyncho turns those essentials into a
              clear, professional presence your customers can browse and book from.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 wide:grid-cols-4">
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
          <div className="grid items-center gap-6 min-[640px]:gap-8 min-[1201px]:grid-cols-12 min-[1201px]:gap-16">
            <div className="scroll-reveal min-[1201px]:col-span-5">
              <p className="eyebrow">Once you&apos;re ready</p>

              <h2 className="mt-4 text-3xl leading-[1.14] sm:text-[2.5rem]">
                Your business has a place customers can return to.
              </h2>

              <p className="mt-4 text-wrap leading-relaxed text-muted-foreground min-[1201px]:text-pretty">
                Share your Fyncho business address so customers can find you online, browse your
                services and book appointments — without waiting for a reply. From your dashboard
                you manage bookings, customers and payments in one place.
              </p>

              <ul className="mt-8 space-y-3">
                {[
                  "Share one memorable business address customers can find, save and return to whenever they need you",
                  "Let customers browse your services, see real available times and book appointments online at any time",
                  "See new bookings, customer details and payments together in your dashboard so every visit stays organized",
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

            <div className="scroll-reveal min-[1201px]:col-span-7">
              <SectionImageCard image={howItWorksImages.ready} surface />
            </div>
          </div>
        </div>
      </section>

      {/* ── AFTER LAUNCH ──────────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="grid items-center gap-6 min-[640px]:gap-8 min-[1201px]:grid-cols-12 min-[1201px]:gap-16">
          <div className="scroll-reveal min-[1201px]:col-span-5 min-[1201px]:order-2">
            <span className="rule-brass mb-5" />
            <p className="eyebrow">After launch</p>

            <h2 className="mt-4 text-3xl leading-[1.14] sm:text-[2.5rem]">
              Your business address becomes the place customers return to.
            </h2>

            <p className="mt-4 text-wrap leading-relaxed text-muted-foreground min-[1201px]:text-pretty">
              One memorable address your customers can keep coming back to. Share it everywhere,
              let people explore your services and book online, and use customer history and
              loyalty to bring them back again.
            </p>

            <ul className="mt-8 space-y-3">
              {afterLaunch.map(([, copy]) => (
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

          <div className="scroll-reveal min-[1201px]:col-span-7 min-[1201px]:order-1">
            <SectionImageCard image={howItWorksImages.afterLaunch} surface />
          </div>
        </div>
      </section>

      <ClosingCta
        title="Give your business a place of its own."
        description="Create your account, choose your unique business address, add your services, pricing and team, then bring your customers, bookings and payments together in one place with Fyncho."
        secondary={{ label: "Customer stories", to: "/customers" }}
      />
    </SiteShell>
  );
}
