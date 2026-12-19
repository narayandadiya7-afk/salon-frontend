import type { Metadata } from "next";
import Image from "next/image";
import {
  BarChart3,
  CalendarCheck2,
  Check,
  Globe2,
  Heart,
  Sparkles,
  Users,
} from "lucide-react";
import {
  SiteShell,
  PageHero,
} from "@/components/admin/admin-website/site-shell";
import { ClosingCta } from "@/components/admin/admin-website/marketing-sections";

const TITLE =
  "About Fyncho — Business Management & Booking Software for Service Businesses";

const DESCRIPTION =
  "Fyncho gives service-based businesses their own professional business software, business address, booking experience, and tools to manage customers, teams, services, payments, and daily operations.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

const aboutBanner = {
  src: "/assets/admin-website/about-banner.png",
  generated: true,
  alt: "Sunlit premium service business interior with a woman owner and a male team member at reception",
  prompt:
    "A premium editorial hero photograph of a sunlit high-end service business interior with cream walls, brass accents and soft natural window light, a confident woman business owner welcoming a customer beside a male team member at an elegant reception desk, potted greenery, refined beauty and wellness atmosphere, calm professional hospitality mood, shallow depth of field, generous negative space on the left for headline text, high-end architectural photography, 16:9 aspect ratio, no text overlays.",
} as const;

const values = [
  {
    number: "01",
    title: "Ownership",
    copy: "Your business software, customer relationships, and online presence should remain centred on your business. The platform should work around your own name, services, and customers — never place your identity behind someone else’s brand.",
    icon: Globe2,
  },
  {
    number: "02",
    title: "Clarity",
    copy: "Powerful business tools should feel simple and understandable for the people using them every day. Owners and teams should be able to manage bookings, customers, and daily operations with clarity — not spend their time working around complicated software.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Experience",
    copy: "Every interaction should make it easier for customers to discover your business, book, return, and stay connected. From the first visit to every follow-up, the experience should feel professional, reassuring, and familiar.",
    icon: Heart,
  },
];

const buildingPoints = [
  "A professional business address and online presence customers can find, trust, and share with others",
  "Services, bookings, customers, team, and payments brought together in one place instead of scattered tools",
  "Practical tools for daily operations — from scheduling and follow-ups to memberships, loyalty, and payments",
  "A simpler way to manage the work behind every appointment, every customer relationship, and every return visit",
];

const audiences = [
  "Independent professionals managing their own services, customers, schedule, and day-to-day business in one place",
  "Growing teams coordinating staff, appointments, and daily operations without losing visibility",
  "Focused service businesses that want a polished, professional booking experience that reflects the quality of their work",
  "Multi-location businesses keeping teams, customers, and bookings connected across every location on one platform",
];

/** Shared two-column split used across the marketing pages. */
const splitGrid =
  "grid gap-6 min-[640px]:gap-8 min-[1201px]:grid-cols-12 min-[1201px]:gap-16";

/** Plain section heading matching the other marketing pages. */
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
        <p className="mt-4 text-wrap leading-relaxed text-muted-foreground min-[1201px]:text-pretty">
          {description}
        </p>
      )}
    </div>
  );
}

/**
 * Section images. Set `generated` to `false` to show the prompt instead of the
 * asset, so the brief can be copied into an image AI. Run the prompt, save the
 * result at `src`, then set `generated` back to `true`.
 */
const aboutImages = {
  mission: {
    src: "/assets/admin-website/about-mission-banner.png",
    generated: true,
    alt: "Service business owner managing services and bookings in a calm studio",
    label: "Built for service businesses",
    caption: "The tools behind every great customer experience, brought together in one place.",
    prompt:
      "A premium editorial photograph of a confident woman service business owner working alongside a male team member at a warm cream and brass reception desk, reviewing services and bookings on a tablet together, a softly blurred salon studio behind them, natural window light, potted greenery, calm professional atmosphere, high-end hospitality photography, 16:9 aspect ratio, no text overlays.",
  },
  growth: {
    src: "/assets/admin-website/about-growth-banner.png",
    generated: true,
    alt: "Service business team growing from a solo studio to a busy team",
    label: "One platform, every stage",
    caption: "From a solo chair to multiple locations, the same platform grows with you.",
    prompt:
      "A warm editorial photograph of a small service business team in a refined cream and brass studio, a woman owner working alongside a male professional and a female professional, all three reviewing a schedule together on a tablet, a welcoming reception and styling stations in the background, soft natural window light, potted greenery, calm confident mood, high-end hospitality photography, 16:9 aspect ratio, no text overlays.",
  },
} as const;

type AboutImage = (typeof aboutImages)[keyof typeof aboutImages];

/** Shown in place of an image until its prompt has been generated. */
function ImagePromptPlaceholder({ image }: { image: AboutImage }) {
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

/** Image card with the shared dark caption strip. */
function SectionImageCard({
  image,
  surface = false,
}: {
  image: AboutImage;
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
          sizes="(min-width: 1201px) 58vw, 92vw"
          className="aspect-[16/9] w-full object-cover"
          unoptimized
        />
      ) : (
        <ImagePromptPlaceholder image={image} />
      )}
      <figcaption className="flex min-h-24 items-end gap-4 border-t border-primary-foreground/15 bg-primary px-5 py-4 text-primary-foreground sm:px-7">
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

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="About"
        topRight="Why Fyncho exists"
        kicker="Our mission"
        title={
          <>
            Every service business deserves a place{" "}
            <em className="italic text-brass">of its own.</em>
          </>
        }
        intro="Fyncho exists to give service-based businesses their own professional business software — a place that reflects their brand, not a generic listing. It brings services, customers, bookings, team, and daily operations together in one connected platform."
        image={aboutBanner.src}
        imageAlt={aboutBanner.alt}
        imagePrompt={aboutBanner.generated ? undefined : aboutBanner.prompt}
        secondaryCta={{ label: "Explore features", to: "/features" }}
        panel={{
          title: "Fyncho at a glance",
          badge: "About Fyncho",
          items: [
            { icon: Globe2, label: "Your own business address" },
            { icon: Sparkles, label: "One connected platform" },
            { icon: CalendarCheck2, label: "Bookings made simple" },
            { icon: Users, label: "Customers & team together" },
            { icon: Heart, label: "Built for service businesses" },
            { icon: BarChart3, label: "Clear daily operations" },
          ],
          link: { label: "Explore features", to: "/features" },
        }}
        meta={[
          { label: "Mission", value: "A professional place online" },
          { label: "Approach", value: "One connected platform" },
          { label: "Built for", value: "Service-based businesses" },
        ]}
      />

      {/* ── OUR POINT OF VIEW ────────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div>
          <SectionIntro
            eyebrow="Our point of view"
            title="Your business should remain at the center of the experience."
            description="Business owners invest years in building a name, reputation, and the relationships that keep customers coming back. The technology behind the business should support that identity — making daily work simpler and every customer experience feel considered — rather than getting in the way."
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 wide:grid-cols-3">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="scroll-reveal group relative flex min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:min-h-64 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
                    <span className="flex size-11 items-center justify-center rounded-full border border-brass/30 bg-brass/10 text-brass transition-all duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-accent-foreground">
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground/70">
                      {value.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl leading-tight sm:text-2xl">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {value.copy}
                  </p>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl border-b-4 border-brass [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-400 group-hover:[clip-path:inset(0)]"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── WHAT WE ARE BUILDING ─────────────────────────────────────── */}
      <section className="border-y border-line bg-surface py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className={`${splitGrid} items-center`}>
            <div className="scroll-reveal min-[1201px]:col-span-5">
              <SectionIntro
                eyebrow="What we are building"
                title="One platform, built around your business."
                description="One platform, many businesses — each with its own identity, its own customers, and its own place online. Whether you run a salon, barbershop, spa, nail studio, massage practice, wellness business, beauty studio, or another service-based business, Fyncho gives you the tools to manage the business while keeping your brand at the center. We are building Fyncho to make running a service business simpler — from services and bookings to customers, payments, memberships, loyalty, team management, and everyday operations."
              />

              <ul className="mt-6 space-y-3">
                {buildingPoints.map((item) => (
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
              <SectionImageCard image={aboutImages.mission} />
            </div>
          </div>
        </div>
      </section>

      {/* ── BUILT TO GROW WITH YOU ───────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className={`${splitGrid} items-center`}>
          <div className="scroll-reveal min-[1201px]:order-2 min-[1201px]:col-span-5">
            <SectionIntro
              eyebrow="Built to grow with you"
              title="Start with what your business needs today."
              description="Start with the essentials — your business address, services and online booking — then add your team, customer records, memberships and payments as you grow. Fyncho keeps every part of the business connected in one place, so your setup evolves with your business without starting over or moving to another system."
            />

            <ul className="mt-8 space-y-3">
              {audiences.map((item) => (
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

          <div className="scroll-reveal min-[1201px]:order-1 min-[1201px]:col-span-7">
            <SectionImageCard image={aboutImages.growth} surface />
          </div>
        </div>
      </section>

      <ClosingCta
        title="Run your business from one place customers trust."
        description="Create your business software, choose a unique business address customers can find, and bring your customers, bookings, services, team, and daily operations together in one professional place built around your brand."
        secondary={{ label: "How It Works", to: "/how-it-works" }}
      />
    </SiteShell>
  );
}
