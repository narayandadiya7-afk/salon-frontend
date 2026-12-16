import type { Metadata } from "next";
import Image from "next/image";
import {
  CalendarCheck2,
  Check,
  CreditCard,
  Crown,
  Flower2,
  Globe2,
  Heart,
  Scissors,
  Sparkles,
  User,
  Users,
} from "lucide-react";
import {
  SiteShell,
  PageHero,
} from "@/components/admin/admin-website/site-shell";
import { ClosingCta } from "@/components/admin/admin-website/marketing-sections";

const TITLE = "Customer Stories — How Service Businesses Use Fyncho";

const DESCRIPTION =
  "Read how salons, barbershops, spas, wellness businesses, studios, and independent professionals use Fyncho to bring services, bookings, customers, teams, payments, and daily operations together.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const storiesBanner = {
  src: "/assets/admin-website/stories-banner.png",
  generated: true,
  alt: "Service business owners creating a polished customer experience together",
  prompt:
    "A premium editorial hero photograph of a refined service business interior in warm cream and brass, a confident woman business owner and a male team member welcoming a customer beside an elegant reception desk with a tablet showing an upcoming booking, soft natural window light, potted greenery, calm professional hospitality mood, shallow depth of field, generous negative space on the left for headline text, high-end architectural photography, 16:9 aspect ratio, no text overlays.",
} as const;

/**
 * Story-section images. Set `generated` to `false` on an image that should show
 * its prompt instead of the asset, so the brief can be copied into an image AI.
 * Run the prompt, save the result at `src`, then set `generated` back to `true`.
 */
const storiesImages = {
  owner: {
    src: "/assets/admin-website/stories-owner-banner.png",
    generated: true,
    alt: "Service business owner welcoming a customer at a refined salon reception",
    label: "Built around real businesses",
    caption: "Every service business works differently — the platform fits the way you work.",
    prompt:
      "A premium editorial photograph of a confident service business owner welcoming a customer at a refined salon reception, warm cream and brass interior, a tablet showing an upcoming appointment on the desk, soft natural window light, potted greenery, calm professional atmosphere, high-end hospitality photography, 16:9 aspect ratio, no text overlays.",
  },
  platform: {
    src: "/assets/admin-website/stories-platform-banner.png",
    generated: true,
    alt: "Fyncho dashboard showing services, bookings, customers and payments",
    label: "One connected platform",
    caption: "The practical tools behind a smoother customer experience, together in one place.",
    prompt:
      "A premium editorial photograph of a laptop on a warm stone reception desk displaying a clean business dashboard with a calendar, service list, customer profiles and payment summary, softly blurred salon interior behind it, cream and brass palette, natural window light, shallow depth of field, high-end commercial photography, 16:9 aspect ratio, no text overlays.",
  },
  growth: {
    src: "/assets/admin-website/stories-growth-banner.png",
    generated: true,
    alt: "Growing service business team reviewing the week's schedule together",
    label: "From independent to growing",
    caption: "Whether you work alone or run multiple locations, the same platform grows with you.",
    prompt:
      "A warm editorial photograph of a small team of service professionals — a stylist, barber and spa therapist — collaborating around a tablet showing a weekly schedule in a refined cream and brass studio, one owner pointing at the screen, soft window light, potted greenery, calm professional atmosphere, high-end hospitality photography, 16:9 aspect ratio, no text overlays.",
  },
} as const;

type StoriesImage = (typeof storiesImages)[keyof typeof storiesImages];

/**
 * Placeholder customer stories. Swap these names, quotes and outcomes for
 * approved real stories once they are available — the layout does not need to
 * change.
 */
const stories = [
  {
    business: "Marlowe & Co.",
    type: "Hair Salon",
    owner: "Elena Marlowe",
    role: "Founder",
    quote:
      "Before Fyncho, every booking meant a call or a message. Now customers book in seconds and my team sees the whole day at a glance.",
    result: "Fewer calls, fuller chairs",
    icon: Scissors,
  },
  {
    business: "Northside Barbers",
    type: "Barbershop",
    owner: "Marcus Reed",
    role: "Owner",
    quote:
      "Our regulars rebook on the way out. Deposits cut no-shows, and we finally have a clear view of every barber's schedule.",
    result: "Fewer no-shows, more repeat visits",
    icon: Crown,
  },
  {
    business: "Aurel Spa",
    type: "Spa & Wellness",
    owner: "Priya Nair",
    role: "Director",
    quote:
      "We run treatments, memberships and packages. Fyncho keeps every service, schedule and payment connected so nothing slips.",
    result: "One system for a busy spa",
    icon: Heart,
  },
  {
    business: "The Nail Atelier",
    type: "Nail Studio",
    owner: "Sofia Bennett",
    role: "Founder",
    quote:
      "Customers pick their service and technician online. What used to take a day of back-and-forth now takes a minute.",
    result: "Bookings that run themselves",
    icon: Sparkles,
  },
  {
    business: "Willow Massage Therapy",
    type: "Massage & Wellness",
    owner: "Hannah Cole",
    role: "Therapist",
    quote:
      "Working solo, I needed something simple. I share one link, customers book and pay a deposit, and my calendar stays up to date.",
    result: "Solo work, fully organized",
    icon: Flower2,
  },
  {
    business: "James Harper Studio",
    type: "Independent Stylist",
    owner: "James Harper",
    role: "Owner",
    quote:
      "Fyncho gave my studio a professional home. Customers see my services and availability, and I manage everything from one dashboard.",
    result: "A studio that feels established",
    icon: User,
  },
];

const tools = [
  {
    title: "Services",
    copy: "Manage service descriptions, durations, and the services customers can book. Customers see clear options and accurate times.",
    icon: Sparkles,
  },
  {
    title: "Team",
    copy: "Manage team members, availability, schedules, services, and appointments in one place. Every booking goes to the right person.",
    icon: Users,
  },
  {
    title: "Customers",
    copy: "Keep customer profiles and appointment history organized for a consistent experience. Your team sees the context before every visit.",
    icon: Heart,
  },
  {
    title: "Bookings",
    copy: "Give customers a direct way to explore services and book appointments online. Confirmed bookings go straight to your dashboard.",
    icon: CalendarCheck2,
  },
  {
    title: "Payments",
    copy: "Accept deposits and online payments while keeping business revenue information organized. Each payment stays linked to its booking.",
    icon: CreditCard,
  },
  {
    title: "Memberships & Loyalty",
    copy: "Offer memberships and loyalty programs that encourage customers to return regularly. Reward the visits that keep them coming back.",
    icon: Crown,
  },
];

const experience = [
  {
    number: "01",
    title: "Discover",
    copy: "Customers arrive at your own business address to explore your services, team, gallery and business details in one professional place.",
    icon: Globe2,
  },
  {
    number: "02",
    title: "Explore",
    copy: "Clear service descriptions, durations and pricing help customers understand what to expect, compare options and choose the right service with confidence.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Book",
    copy: "Customers choose a service and a preferred team member, then pick from real available times based on your services and working hours.",
    icon: CalendarCheck2,
  },
  {
    number: "04",
    title: "Manage",
    copy: "Confirmations, reminders and appointment history give customers a simple way to review upcoming visits, make changes and stay organized.",
    icon: Users,
  },
  {
    number: "05",
    title: "Return",
    copy: "Memberships, loyalty and saved customer accounts make it easy to book again, rewarding repeat visits and building lasting relationships.",
    icon: Heart,
  },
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

/** Shown in place of an image until its prompt has been generated. */
function ImagePromptPlaceholder({ image }: { image: StoriesImage }) {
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
  image: StoriesImage;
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

export default function CustomersPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Customer stories"
        topRight="One platform, many businesses"
        kicker="Stories from service businesses"
        title={
          <>
            How real businesses{" "}
            <em className="italic text-brass">run on Fyncho.</em>
          </>
        }
        intro="Every service business works a little differently. Here is how owners and teams use Fyncho to manage services, bookings, customers and payments in one connected place, shaped around the way each business works."
        image={storiesBanner.src}
        imageAlt={storiesBanner.alt}
        imagePrompt={storiesBanner.generated ? undefined : storiesBanner.prompt}
        secondaryCta={{ label: "Explore solutions", to: "/solutions" }}
        panel={{
          title: "Featured businesses",
          badge: "Customer stories",
          items: [
            { icon: Scissors, label: "Marlowe & Co." },
            { icon: Crown, label: "Northside Barbers" },
            { icon: Heart, label: "Aurel Spa" },
            { icon: Sparkles, label: "The Nail Atelier" },
            { icon: Flower2, label: "Willow Massage" },
            { icon: User, label: "James Harper Studio" },
          ],
          link: { label: "See all solutions", to: "/solutions" },
        }}
        meta={[
          { label: "Platform", value: "One connected place" },
          { label: "Businesses", value: "Salons, spas & studios" },
          { label: "Growth", value: "Repeat bookings, made simple" },
        ]}
      />

      {/* ── ONE PLATFORM, DIFFERENT BUSINESSES ───────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className={`${splitGrid} items-center`}>
          <div className="scroll-reveal min-[1201px]:col-span-5">
            <span className="rule-brass mb-5" />
            <p className="eyebrow">In their words</p>

            <blockquote className="mt-5">
              <p className="font-display text-3xl leading-snug text-balance sm:text-4xl">
                &ldquo;Fyncho keeps our services, schedules and payments
                connected, so the team can focus on the customer in front of
                them.&rdquo;
              </p>
              <footer className="mt-5 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Daniel Foster · Founder, The Grooming Co.
              </footer>
            </blockquote>

            <p className="mt-6 text-wrap leading-relaxed text-muted-foreground min-[1201px]:text-pretty">
              Whether you run a salon, barbershop, spa, studio, wellness
              business, or work independently, Fyncho is built around the same
              essential goal: make it easier to manage your business and give
              customers a simple way to book with you.
            </p>
          </div>

          <div className="scroll-reveal min-[1201px]:col-span-7">
            <SectionImageCard image={storiesImages.owner} surface />
          </div>
        </div>
      </section>

      {/* ── DIFFERENT BUSINESSES ─────────────────────────────────────── */}
      <section className="border-y border-line bg-surface py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionIntro
            eyebrow="Featured stories"
            title="The same platform. A different fit for every business."
            description="From salons and barbershops to spas and independent studios, every business shapes Fyncho around its own services, team and customers. These stories show how the essentials come together in one place."
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 wide:grid-cols-3">
            {stories.map((story, index) => {
              const Icon = story.icon;

              return (
                <article
                  key={story.business}
                  className="scroll-reveal group relative flex min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-background p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-5 !items-center">
                    <span className="flex size-11 items-center justify-center rounded-full border border-brass/30 bg-brass/10 text-brass transition-all duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-accent-foreground">
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground/70">
                      Story {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl leading-tight sm:text-2xl">
                    {story.business}
                  </h3>

                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-brass">
                    {story.type}
                  </p>

                  <blockquote className="mt-5 border-l-2 border-brass/40 pl-4">
                    <p className="text-wrap leading-relaxed text-foreground">
                      &ldquo;{story.quote}&rdquo;
                    </p>
                    <footer className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                      {story.owner} · {story.role}
                    </footer>
                  </blockquote>

                  <div className="mt-auto pt-6">
                    <div className="border-t border-line pt-4">
                      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        The outcome
                      </p>
                      <p className="mt-2 font-display text-2xl leading-tight">
                        {story.result}
                      </p>
                    </div>
                  </div>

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

      {/* ── WHAT FYNCHO BRINGS TOGETHER ──────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className={`${splitGrid} items-center`}>
          <div className="scroll-reveal min-[1201px]:order-2 min-[1201px]:col-span-5">
            <SectionIntro
              eyebrow="Behind the stories"
              title="One connected platform, shaped around each business."
              description="The businesses above rely on the same connected essentials every day. Services, bookings, customers and payments stay linked in one place, so owners and teams can manage the work behind every customer experience."
            />

            <ul className="mt-8 space-y-3">
              {[
                "Keep services, schedules, bookings and payments connected in one view so nothing falls out of sync",
                "See customer details and appointment history before every visit, so every experience feels personal",
                "Give owners and teams the same clear picture of the day ahead, from first booking to final payment",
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

          <div className="scroll-reveal min-[1201px]:order-1 min-[1201px]:col-span-7">
            <SectionImageCard image={storiesImages.platform} surface />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 wide:grid-cols-3">
          {tools.map((tool, index) => {
            const Icon = tool.icon;

            return (
              <article
                key={tool.title}
                className="scroll-reveal group relative flex min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:min-h-64 sm:p-8"
              >
                <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
                  <span className="flex size-11 items-center justify-center rounded-full border border-brass/30 bg-brass/10 text-brass transition-all duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-accent-foreground">
                    <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="numeral">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl leading-tight sm:text-2xl">
                  {tool.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {tool.copy}
                </p>

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-xl border-b-4 border-brass [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-400 group-hover:[clip-path:inset(0)]"
                />
              </article>
            );
          })}
        </div>
      </section>

      {/* ── FROM INDEPENDENT TO GROWING ──────────────────────────────── */}
      <section className="border-y border-line bg-surface py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className={`${splitGrid} items-center`}>
            <div className="scroll-reveal min-[1201px]:col-span-5">
              <SectionIntro
                eyebrow="From independent to growing"
                title="Start with the way your business works today."
                description="Fyncho is designed for independent professionals, growing teams, specialist studios, and businesses operating across multiple locations. The same platform adapts as your business grows."
              />

              <ul className="mt-8 space-y-3">
                {[
                  "Manage services, customers, bookings and payments from one place as an independent professional",
                  "Bring team members, services, schedules, appointments and customers together as your team grows",
                  "Present services professionally with a simple way for customers to explore and book",
                  "Manage locations, teams, services, customers and bookings across multiple sites",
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
              <SectionImageCard image={storiesImages.growth} />
            </div>
          </div>
        </div>
      </section>

      {/* ── THE FYNCHO EXPERIENCE ────────────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <SectionIntro
          eyebrow="The Fyncho experience"
          title="A direct connection between your business and your customers."
          description="Give customers a clear place to discover your business, explore services, book appointments, manage bookings, and return again. Customers can see what you offer, choose real available times, and manage upcoming visits from one place, so every step feels simple and consistent from the first visit onward."
        />

        <ol className="scroll-reveal mt-10 grid gap-5 sm:grid-cols-2 wide:grid-cols-3">
          {experience.map((step) => {
            const Icon = step.icon;

            return (
              <li
                key={step.number}
                className="group relative flex min-h-72 flex-col overflow-hidden rounded-xl border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:p-8"
              >
                <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
                  <span className="flex size-12 items-center justify-center rounded-full border border-brass/30 bg-brass/10 text-brass transition-all duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-accent-foreground">
                    <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground/70">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl leading-tight sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {step.copy}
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

      <ClosingCta
        title="Your business could be the next story."
        description="Give customers one clear place to find you, explore your services, book with you and come back — while the services, team, schedules and payments behind every visit stay connected."
        primary={{ label: "Get Your Business Software", to: "/register" }}
        secondary={{ label: "How It Works", to: "/how-it-works" }}
      />
    </SiteShell>
  );
}
