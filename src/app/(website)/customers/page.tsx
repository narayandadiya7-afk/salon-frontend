import type { Metadata } from "next";
import Image from "next/image";
import {
  CalendarCheck2,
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
  "See how salons, barbershops, spas, wellness businesses, studios, and independent professionals can use Fyncho to manage services, bookings, customers, teams, payments, and daily operations.";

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

/**
 * When `false`, each image slot shows its prompt so it can be copied into an
 * image AI instead of rendering the image. Set to `true` once the three assets
 * in `storiesImages` exist at their `src` paths.
 */
const IMAGES_GENERATED = true;

/**
 * Each generated image keeps its brief beside the asset path, as on the
 * Features, Pricing and How It Works pages, so it can be regenerated in place
 * without touching the layout. Run each prompt through an image AI and save
 * the result at the matching `src`.
 */
const storiesImages = {
  owner: {
    src: "/assets/admin-website/stories-owner-banner.png",
    alt: "Service business owner welcoming a customer at a refined studio reception",
    label: "Built around real businesses",
    caption: "Every service business works differently — the platform fits the way you work.",
    prompt:
      "A premium editorial photograph of a confident service business owner welcoming a customer at a refined salon reception, warm cream and brass interior, a tablet showing an upcoming appointment on the desk, soft natural window light, potted greenery, calm professional atmosphere, high-end hospitality photography, 16:9 aspect ratio, no text overlays.",
  },
  platform: {
    src: "/assets/admin-website/stories-platform-banner.png",
    alt: "Fyncho dashboard connecting services, team, customers and bookings",
    label: "One connected platform",
    caption: "The practical tools behind a smoother customer experience, together in one place.",
    prompt:
      "A premium editorial photograph of a laptop on a warm stone reception desk displaying a clean business dashboard with calendar, services and customer panels, softly blurred salon interior behind it, cream and brass palette, natural window light, shallow depth of field, high-end commercial photography, 16:9 aspect ratio, no text overlays.",
  },
  growth: {
    src: "/assets/admin-website/stories-growth-banner.png",
    alt: "Growing service business team collaborating around a schedule",
    label: "From independent to growing",
    caption: "Whether you work alone or run multiple locations, the same platform grows with you.",
    prompt:
      "A warm editorial photograph of a small team of service professionals collaborating around a tablet in a refined cream and brass studio, one owner pointing at a schedule, soft window light, potted greenery, calm and professional atmosphere, high-end hospitality photography, 16:9 aspect ratio, no text overlays.",
  },
} as const;

type StoriesImage = (typeof storiesImages)[keyof typeof storiesImages];

const stories = [
  {
    business: "Hair Salons",
    type: "Salons & Studios",
    challenge:
      "Managing services, different durations, team schedules, and customer bookings can become difficult as the salon grows.",
    help:
      "Fyncho brings services, team availability, online booking, customer profiles, appointments, payments, and reports together in one place.",
    result: "A simpler way to manage the salon",
    icon: Scissors,
  },
  {
    business: "Barbershops",
    type: "Grooming",
    challenge:
      "Busy appointment schedules and frequent repeat visits can create unnecessary work when bookings are managed manually.",
    help:
      "Customers can book online while the business manages barbers, services, schedules, customers, deposits, and payments from one platform.",
    result: "More time focused on the business",
    icon: Crown,
  },
  {
    business: "Spa",
    type: "Wellness & Body",
    challenge:
      "Spas often manage a broad range of services, different team schedules, and customers returning for regular appointments.",
    help:
      "Fyncho brings services, team schedules, bookings, customer information, memberships, loyalty, and payments together.",
    result: "A more connected customer experience",
    icon: Heart,
  },
  {
    business: "Nail Studios",
    type: "Salons & Studios",
    challenge:
      "Different nail services can have different durations, prices, and team availability, making manual scheduling harder to manage.",
    help:
      "Customers can explore services and book online while the business manages services, team members, appointments, customers, and payments.",
    result: "A clearer booking experience",
    icon: Sparkles,
  },
  {
    business: "Massage & Wellness",
    type: "Wellness, Skin & Body",
    challenge:
      "Independent professionals and growing wellness businesses need to manage bookings without spending their day coordinating messages and appointments.",
    help:
      "Fyncho provides online booking, service management, customer profiles, appointment history, deposits, reminders, and payments.",
    result: "Less booking administration",
    icon: Flower2,
  },
  {
    business: "Independent Professionals",
    type: "Solo Businesses",
    challenge:
      "Running a business alone means managing services, customers, appointments, payments, and the business presence yourself.",
    help:
      "Fyncho gives independent professionals their own business software, business address, online booking, customer management, and payment tools.",
    result: "Everything managed from one place",
    icon: User,
  },
];

const tools = [
  {
    title: "Services",
    copy: "Manage service descriptions, durations, pricing, and the services customers can book.",
    icon: Sparkles,
  },
  {
    title: "Team",
    copy: "Manage team members, availability, schedules, services, and appointments in one place.",
    icon: Users,
  },
  {
    title: "Customers",
    copy: "Keep customer profiles and appointment history organized for a consistent experience.",
    icon: Heart,
  },
  {
    title: "Bookings",
    copy: "Give customers a direct way to explore services and book appointments online.",
    icon: CalendarCheck2,
  },
  {
    title: "Payments",
    copy: "Accept deposits and online payments while keeping business revenue information organized.",
    icon: CreditCard,
  },
  {
    title: "Memberships & Loyalty",
    copy: "Offer memberships and loyalty programs that encourage customers to return regularly.",
    icon: Crown,
  },
];

const audiences = [
  {
    title: "Independent",
    copy: "Manage your services, customers, bookings, payments, and daily business operations from one place.",
  },
  {
    title: "Growing Team",
    copy: "Bring team members, services, schedules, appointments, and customers together as the business grows.",
  },
  {
    title: "Specialist Studio",
    copy: "Present your services professionally while giving customers a simple way to explore and book.",
  },
  {
    title: "Multi-Location Group",
    copy: "Bring multiple locations, teams, services, customers, and bookings together on one platform.",
  },
];

const experience = [
  {
    number: "01",
    title: "Discover",
    copy: "Customers find your business and explore what you offer.",
    icon: Globe2,
  },
  {
    number: "02",
    title: "Explore",
    copy: "Services, team information, gallery, and business details are available in one place.",
    icon: Sparkles,
  },
  {
    number: "03",
    title: "Book",
    copy: "Customers choose a service and available appointment time.",
    icon: CalendarCheck2,
  },
  {
    number: "04",
    title: "Manage",
    copy: "Customers can access their appointments and return to book again.",
    icon: Users,
  },
  {
    number: "05",
    title: "Return",
    copy: "Memberships and loyalty help businesses build lasting customer relationships.",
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
      {IMAGES_GENERATED ? (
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
        kicker="Made for real businesses"
        title={
          <>
            Built around the businesses{" "}
            <em className="italic text-brass">that use it.</em>
          </>
        }
        intro="Every service business works a little differently. Fyncho brings the essential tools together while giving each business its own professional business software and customer experience."
        image="/assets/admin-website/stories-banner.png"
        imageAlt="Service business owner creating a polished customer experience"
        secondaryCta={{ label: "Explore solutions", to: "/solutions" }}
        panel={{
          title: "Who we serve",
          badge: "Real businesses",
          items: [
            { icon: Sparkles, label: "Salons & studios" },
            { icon: Heart, label: "Spas & wellness" },
            { icon: Crown, label: "Beauty brands" },
            { icon: Globe2, label: "Independent pros" },
            { icon: CalendarCheck2, label: "Bookings first" },
            { icon: Users, label: "Growing teams" },
          ],
          link: { label: "See all solutions", to: "/solutions" },
        }}
        meta={[
          { label: "One platform", value: "Different businesses" },
          { label: "Experience", value: "Personal at every visit" },
          { label: "Growth", value: "Relationships that last" },
        ]}
      />

      {/* ── ONE PLATFORM, DIFFERENT BUSINESSES ───────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className={`${splitGrid} items-center`}>
          <div className="scroll-reveal min-[1201px]:col-span-5">
            <span className="rule-brass mb-5" />
            <p className="eyebrow">One platform, different businesses</p>

            <blockquote className="mt-5">
              <p className="font-display text-3xl leading-snug text-balance sm:text-4xl">
                &ldquo;Your business should have the tools to manage the work
                behind every customer experience.&rdquo;
              </p>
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
            eyebrow="Different businesses"
            title="The same platform. A different fit for every business."
            description="These examples show how different types of service businesses can use Fyncho to bring their day-to-day operations together."
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 wide:grid-cols-3">
            {stories.map((story, index) => {
              const Icon = story.icon;

              return (
                <article
                  key={story.business}
                  className="scroll-reveal group relative flex min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-background p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:p-8"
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
                    {story.business}
                  </h3>

                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-brass">
                    {story.type}
                  </p>

                  <dl className="mt-5 space-y-4 text-sm">
                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        The challenge
                      </dt>
                      <dd className="mt-2 leading-relaxed">{story.challenge}</dd>
                    </div>

                    <div>
                      <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        With Fyncho
                      </dt>
                      <dd className="mt-2 leading-relaxed">{story.help}</dd>
                    </div>

                    <div className="border-t border-line pt-4">
                      <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                        The outcome
                      </dt>
                      <dd className="mt-2 font-display text-2xl leading-tight">
                        {story.result}
                      </dd>
                    </div>
                  </dl>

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
              eyebrow="What Fyncho brings together"
              title="The practical tools behind a smoother customer experience."
              description="Fyncho connects the essential parts of running a service business so owners and teams can manage their work from one place."
            />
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
                description="Fyncho is designed for independent professionals, growing teams, specialist studios, and businesses operating across multiple locations."
              />

              <dl className="mt-8 divide-y divide-line border-y border-line">
                {audiences.map((audience) => (
                  <div
                    key={audience.title}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-3 sm:gap-4"
                  >
                    <dt className="font-display text-xl">{audience.title}</dt>
                    <dd className="text-sm leading-relaxed text-muted-foreground sm:col-span-2">
                      {audience.copy}
                    </dd>
                  </div>
                ))}
              </dl>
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
          description="Give customers a clear place to discover your business, explore services, book appointments, manage bookings, and return again."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 wide:grid-cols-5">
          {experience.map((step) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className="scroll-reveal group relative flex min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-surface p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:min-h-56 sm:p-6"
              >
                <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
                  <span className="flex size-10 items-center justify-center rounded-full border border-brass/30 bg-brass/10 text-brass transition-all duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-accent-foreground">
                    <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="numeral">{step.number}</span>
                </div>

                <h3 className="mt-5 font-display text-xl leading-tight">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {step.copy}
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

      <ClosingCta
        title="Give your business a place of its own."
        description="Create your Fyncho business software, choose your unique business address, and bring your services, customers, bookings, and daily operations together."
        primary={{ label: "Get Your Business Software", to: "/register" }}
        secondary={{ label: "How It Works", to: "/how-it-works" }}
      />
    </SiteShell>
  );
}
