import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Crown,
  Flower2,
  Heart,
  Scissors,
  Sparkles,
  UserCog,
  Users,
} from "lucide-react";
import {
  SiteShell,
  PageHero,
} from "@/components/admin/admin-website/site-shell";
import { ClosingCta } from "@/components/admin/admin-website/marketing-sections";
import { LoopRail } from "@/components/admin/admin-website/looping-rail";

const TITLE = "Solutions — Beauty, Wellness, Grooming & Personal-Care Software | Fyncho";

const DESCRIPTION =
  "Fyncho fits hair salons, barbershops, spas, nail studios, massage therapists, skin care studios, makeup artists, wellness centers, and independent professionals.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

type Solution = {
  t: string;
  d: string;
  to: string;
  image: string;
  alt: string;
  prompt: string;
};

/**
 * Each card keeps its current banner image beside the brief used to make a
 * bespoke replacement. Generate at 16:9 with no text overlays, then replace
 * the asset at the same path — the card UI stays exactly as it is.
 */
const solutionGroups: Array<{
  group: string;
  solutions: Solution[];
}> = [
  {
    group: "Salons & Studios",
    solutions: [
      {
        t: "Hair Salons",
        d: "Manage hair services, durations, stylist schedules, online bookings, customers, and payments in one place.",
        to: "/solutions/hair-salon",
        image: "/assets/admin-website/hair-salon-banner.png",
        alt: "Stylist working with a customer in a modern hair salon",
        prompt:
          "A premium editorial commercial photograph of a modern hair salon styling station in warm natural daylight, a stylist working on a client's hair, brass-accented mirrors, cream and beige palette, soft depth of field, luxury hospitality feel, 16:9 aspect ratio, no text overlays.",
      },
      {
        t: "Beauty Salons",
        d: "Manage a wide range of beauty services, team schedules, customers, bookings, memberships, and payments.",
        to: "/solutions/beauty-salon",
        image: "/assets/admin-website/beauty-salon-banner.png",
        alt: "Beauty treatment room prepared for a client",
        prompt:
          "A premium editorial commercial photograph of a serene beauty salon treatment room with a prepared treatment bed, neatly folded towels, soft natural window light, cream and brass details, subtle greenery, calm luxury atmosphere, 16:9 aspect ratio, no text overlays.",
      },
      {
        t: "Nail Salons",
        d: "Manage nail services, team availability, online bookings, customer information, and payments with ease.",
        to: "/solutions/nail-salon",
        image: "/assets/admin-website/nail-salon-banner.png",
        alt: "Nail technician shaping a client's nails in a bright studio",
        prompt:
          "A close-up premium editorial photograph of a nail technician carefully shaping a client's nails at a clean marble desk, soft daylight, warm cream and blush tones, brass tools, minimal studio background, high-end commercial photography, 16:9 aspect ratio, no text overlays.",
      },
      {
        t: "Lash & Brow Studios",
        d: "Manage lash and brow services, team schedules, customer appointments, gallery content, and online bookings.",
        to: "/solutions/lash-brow",
        image: "/assets/admin-website/lash-brow-banner.png",
        alt: "Lash artist applying extensions in a refined studio",
        prompt:
          "An elegant editorial photograph of a lash artist applying extensions to a relaxed client in a refined private studio, soft diffused daylight, cream upholstery, warm brass accents, shallow depth of field, luxury beauty photography, 16:9 aspect ratio, no text overlays.",
      },
      {
        t: "Makeup Artists",
        d: "Manage makeup services, online bookings, customers, deposits, payments, and your professional gallery.",
        to: "/solutions/makeup-artist",
        image: "/assets/admin-website/makeup-artist-banner.png",
        alt: "Makeup artist station with brushes and palettes in soft daylight",
        prompt:
          "A styled editorial photograph of a professional makeup artist's station with brushes, palettes and a lit mirror in a bright creative studio, warm daylight, cream and brass accents, orderly but minimal composition, luxury beauty editorial photography, 16:9 aspect ratio, no text overlays.",
      },
      {
        t: "Bridal Services",
        d: "Manage bridal beauty services, important appointments, customers, deposits, payments, and your professional presence.",
        to: "/solutions/bridal",
        image: "/assets/admin-website/bridal-banner.png",
        alt: "Bridal styling session in soft natural light",
        prompt:
          "A soft editorial photograph of a bridal styling session, delicate veil and veil pins on a vanity, warm daylight through a window, ivory and cream palette, brass mirror, calm celebratory mood, high-end hospitality photography, 16:9 aspect ratio, no text overlays.",
      },
    ],
  },
  {
    group: "Wellness, Skin & Body",
    solutions: [
      {
        t: "Spa",
        d: "Manage spa services, team schedules, online bookings, customers, memberships, and payments in one place.",
        to: "/solutions/spa",
        image: "/assets/admin-website/spa-banner.png",
        alt: "Spa treatment room prepared for a guest",
        prompt:
          "A serene premium editorial photograph of a spa treatment room prepared for a guest, folded linens, warm candles, soft daylight, natural stone and cream palette, subtle brass details, luxury wellness hospitality, 16:9 aspect ratio, no text overlays.",
      },
      {
        t: "Massage Therapy",
        d: "Manage massage services, practitioner availability, online bookings, customers, deposits, and payments.",
        to: "/solutions/massage-therapy",
        image: "/assets/admin-website/massage-therapy-banner.png",
        alt: "Calm massage therapy room with warm lighting",
        prompt:
          "A calm editorial photograph of a massage therapy room with a neatly prepared table, dim warm lighting, cream linens, natural wood and brass details, quiet wellness atmosphere, high-end commercial photography, 16:9 aspect ratio, no text overlays.",
      },
      {
        t: "Wellness Centers",
        d: "Bring wellness services, team schedules, customers, bookings, memberships, and payments together in one platform.",
        to: "/solutions/wellness",
        image: "/assets/admin-website/wellness-banner.png",
        alt: "Bright wellness studio with space for classes and treatments",
        prompt:
          "An airy premium editorial photograph of a modern wellness studio with soft daylight, light wood floors, neutral cream interiors, yoga mats and plants arranged neatly, calm and welcoming, luxury hospitality photography, 16:9 aspect ratio, no text overlays.",
      },
      {
        t: "Skin Care & Facials",
        d: "Manage skin care services, appointment scheduling, team availability, customers, memberships, and payments.",
        to: "/solutions/skincare",
        image: "/assets/admin-website/skincare-banner.png",
        alt: "Skincare treatment space in a calm studio",
        prompt:
          "A refined editorial photograph of a skincare facial treatment space with a calm client and therapist, soft window light, cream and beige palette, brass fixtures, minimal product display, high-end beauty commercial photography, 16:9 aspect ratio, no text overlays.",
      },
      {
        t: "Waxing & Hair Removal",
        d: "Manage waxing services, team schedules, repeat bookings, customers, deposits, and payments from one place.",
        to: "/solutions/waxing",
        image: "/assets/admin-website/waxing-banner.png",
        alt: "Clean private hair removal treatment room",
        prompt:
          "A clean premium editorial photograph of a private hair removal treatment room with a prepared treatment bed, tidy supplies, soft daylight, warm cream walls and brass accents, calm professional atmosphere, 16:9 aspect ratio, no text overlays.",
      },
    ],
  },
  {
    group: "Grooming & Solo Professionals",
    solutions: [
      {
        t: "Barbershops",
        d: "Manage grooming services, barber schedules, online bookings, customers, loyalty, and payments.",
        to: "/solutions/barbershop",
        image: "/assets/admin-website/barbershop-banner.png",
        alt: "Barbershop interior with classic grooming chairs",
        prompt:
          "A premium editorial photograph of a modern barbershop interior with classic grooming chairs, warm task lighting, dark wood and brass details, neat mirrors and tools, confident craft atmosphere, high-end commercial photography, 16:9 aspect ratio, no text overlays.",
      },
      {
        t: "Freelancers",
        d: "Professional business software for independent beauty and wellness professionals with online booking and customer management.",
        to: "/solutions/freelancers",
        image: "/assets/admin-website/freelancer-banner.png",
        alt: "Independent beauty professional in a compact private studio",
        prompt:
          "An intimate editorial photograph of an independent beauty professional in a compact private studio, arranging tools in warm daylight, cream walls and brass details, plants on a windowsill, calm and confident mood, luxury commercial photography, 16:9 aspect ratio, no text overlays.",
      },
    ],
  },
];

const growthIcons = [UserCog, Users, Sparkles, Crown];

/**
 * Each generated image keeps its prompt beside the asset path, as on the
 * Features page, so it can be regenerated in place without touching layout.
 */
const platformImage = {
  src: "/assets/admin-website/solutions-platform.png",
  alt: "A connected service business workspace",
  prompt:
    "A premium editorial commercial photograph of a modern service business workspace with a tablet showing a connected calendar, neatly arranged service cards and professional tools on a warm stone desk, cream and brass palette, soft natural daylight, shallow depth of field, high-end hospitality photography, 16:9 aspect ratio, no text overlays.",
};

const growthImage = {
  src: "/assets/admin-website/solutions-growth.png",
  alt: "A growing service business studio",
  prompt:
    "A warm editorial photograph of a confident service business owner in a refined studio reviewing schedules on a laptop, cream and brass interior, soft window light, potted greenery, calm professional atmosphere, high-end commercial photography, 16:9 aspect ratio, no text overlays.",
};

/** Matches the heading and description typography used on Home and Features. */
function SectionIntro({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="min-[1025px]:max-w-2xl">
      <span className="rule-brass mb-5" />
      <p className="eyebrow">{eyebrow}</p>

      <h2 className="mt-4 text-4xl leading-tight text-wrap min-[1025px]:text-balance sm:text-5xl">
        {title}
      </h2>

      <p className="mt-4 text-wrap leading-relaxed text-muted-foreground min-[1025px]:text-pretty">
        {description}
      </p>
    </div>
  );
}

function SectionImageCard({
  image,
  label,
  caption,
}: {
  image: typeof platformImage;
  label?: string;
  caption?: string;
}) {
  return (
    <figure className="scroll-reveal overflow-hidden rounded-xl border border-line bg-background shadow-lift">
      <Image
        src={image.src}
        alt={image.alt}
        width={1600}
        height={900}
        sizes="(min-width: 1025px) 58vw, 92vw"
        className="aspect-[16/9] w-full object-cover"
        unoptimized
      />
      {caption && (
        <figcaption className="flex min-h-24 items-end gap-4 border-t border-line bg-primary px-5 py-4 text-primary-foreground sm:px-7">
          <span aria-hidden="true" className="mb-1 h-10 w-px shrink-0 bg-brass" />
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-brass sm:text-[10px]">
              {label}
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

function SolutionCard({ item, group }: { item: Solution; group: string }) {
  return (
    <Link
      href={item.to}
      className="group block h-full overflow-hidden rounded-2xl bg-primary shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="relative aspect-[16/9] overflow-hidden bg-background sm:aspect-[16/10]">
        <Image
          src={item.image}
          alt={item.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 78vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          unoptimized
        />
      </div>

      <div className="flex items-start justify-between gap-3 border-t border-primary-foreground/10 px-5 py-5">
        <div className="min-w-0">
          <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-brass">
            {group}
          </p>
          <h3 className="mt-1 font-display text-xl leading-tight text-primary-foreground">
            {item.t}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-primary-foreground/65">
            {item.d}
          </p>
        </div>

        <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-primary-foreground/25 text-primary-foreground transition-colors duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-primary">
          <ArrowRight size={14} aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}

export default function SolutionsPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Solutions"
        topRight="Built for your trade"
        kicker="One platform, many businesses"
        title={
          <>
            Built for the way your business{" "}
            <em className="italic text-brass">actually runs.</em>
          </>
        }
        intro="The platform is the same. The fit is not. Fyncho adapts to the needs of service-based businesses — from an independent professional to a growing team or multi-location business."
        image="/assets/admin-website/solution-banner.png"
        imageAlt="Beauty professional styling a customer in a premium studio"
        secondaryCta={{ label: "Explore features", to: "/features" }}
        panel={{
          title: "Made to fit",
          badge: "14 solutions",
          items: [
            { icon: Scissors, label: "Salons & studios" },
            { icon: Sparkles, label: "Beauty salons" },
            { icon: Flower2, label: "Spas & wellness" },
            { icon: Heart, label: "Skin & body" },
            { icon: UserCog, label: "Freelancers" },
            { icon: Users, label: "Growing teams" },
          ],
          link: { label: "See all features", to: "/features" },
        }}
        meta={[
          { label: "Same platform", value: "Different businesses" },
          { label: "Fit", value: "Services, team & schedule" },
          { label: "Growth", value: "Ready when you are" },
        ]}
      />

      {solutionGroups.map((group, gi) => (
        <section
          key={group.group}
          className={`${
            gi === 0
              ? "pb-12 pt-8 sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-12 xl:pb-24 xl:pt-14"
              : "py-12 sm:py-16 lg:py-20 xl:py-24"
          } ${gi % 2 === 1 ? "border-y border-line bg-surface" : ""}`}
        >
          <div className="mx-auto max-w-7xl px-6">
            <div className="scroll-reveal">
              <span className="rule-brass mb-5" />
              <p className="eyebrow">{group.group}</p>
            </div>

            <LoopRail
              ariaLabel={`${group.group} solutions — swipe to browse`}
              className="mt-10"
            >
              {group.solutions.map((item) => (
                <SolutionCard key={item.t} item={item} group={group.group} />
              ))}
            </LoopRail>

            <div className="scroll-reveal mt-12 hidden gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-3">
              {group.solutions.map((item) => (
                <SolutionCard key={item.t} item={item} group={group.group} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="mx-auto max-w-7xl px-6 py-12 text-center sm:py-16 lg:py-20 xl:py-24">
        <Link
          href="/register"
          className="rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-brass-soft"
        >
          Get Your Business Software
        </Link>
      </section>

      <section className="border-y border-line py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-6 min-[640px]:gap-8 min-[1025px]:grid-cols-12 min-[1025px]:gap-12 min-[1025px]:gap-16">
            <div className="scroll-reveal min-[1025px]:col-span-5">
              <SectionIntro
                eyebrow="A platform that fits the trade"
                title="Different businesses need different services — not different systems."
                description="Fyncho brings services, team management, customers, bookings, payments, memberships, and loyalty together in one business platform. Set up services with clear durations and pricing, and keep every appointment, customer and payment connected."
              />

              <dl className="mt-8 divide-y divide-line border-y border-line">
                {[
                  [
                    "Services",
                    "Manage your services with clear descriptions, durations, and pricing so customers know exactly what they are booking.",
                  ],
                  [
                    "People",
                    "Manage team members, availability, schedules, services, and appointments in one place.",
                  ],
                  [
                    "Customers",
                    "Keep customer profiles and appointment history organized so your team can provide a consistent experience.",
                  ],
                  [
                    "Growth",
                    "Use online booking, deposits, payments, memberships, loyalty, and business reports to support your day-to-day operations and customer relationships.",
                  ],
                ].map(([title, copy], index) => (
                  <div
                    key={title}
                    className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:gap-4"
                  >
                    <span className="font-mono text-xs text-brass sm:col-span-1">
                      0{index + 1}
                    </span>
                    <dt className="font-display text-xl sm:col-span-3">
                      {title}
                    </dt>
                    <dd className="text-sm leading-relaxed text-muted-foreground sm:col-span-8">
                      {copy}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="scroll-reveal min-[1025px]:col-span-7">
              <SectionImageCard
                image={platformImage}
                label="Behind the scenes"
                caption="From service menus to daily schedules, everything your team touches stays in sync — no switching between tools."
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="grid items-stretch gap-6 min-[640px]:gap-8 lg:grid-cols-2 lg:gap-12 min-[1025px]:gap-16">
          <div className="scroll-reveal">
            <SectionIntro
              eyebrow="From independent professionals to growing businesses"
              title="Your business can grow without changing the platform."
              description="Start with the tools you need today and manage more customers, team members, services, and locations as your business grows. New team members join the same schedule and every visit keeps adding to customer history and revenue reports — so growth adds capacity, not complexity."
            />

            <div className="mt-10">
              <SectionImageCard
                image={growthImage}
                label="Built to scale with you"
                caption="Add team members, services and locations over time while your bookings, customers and payments stay connected."
              />
            </div>
          </div>

          <div className="grid h-full gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-rows-2">
            {[
              [
                "Independent",
                "Everything you need to manage your services, customers, bookings, payments, and daily business operations. Set up your services, share your availability, and keep every appointment and payment attached to the right customer profile.",
              ],
              [
                "Growing Team",
                "Bring your team, appointments, services, schedules, and customers together in one place. Assign the right specialist to each service, manage availability, and keep everyone working from the same daily schedule.",
              ],
              [
                "Specialist Studio",
                "Present your services professionally, manage bookings, and build lasting customer relationships. Clear service details, reliable booking times and customer history make every visit feel considered from first enquiry to return appointment.",
              ],
              [
                "Multi-Location Group",
                "Manage multiple locations, teams, services, customers, and bookings from one platform. Give each location its own setup while keeping schedules, customer history and revenue reporting connected across the whole business.",
              ],
            ].map(([title, copy], index) => {
              const Icon = growthIcons[index] ?? Sparkles;

              return (
                <div
                  key={title}
                  className="group relative flex h-full min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-surface p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:p-7"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
                    <span className="flex size-11 items-center justify-center rounded-full border border-brass/30 bg-brass/10 text-brass transition-all duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-accent-foreground">
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="numeral">0{index + 1}</span>
                  </div>

                  <h3 className="mt-5 font-display text-xl leading-tight">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {copy}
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

      <ClosingCta
        title="Choose a platform that fits the business you are building."
        description="Launch your business software with the tools you need today and grow with Fyncho as your business evolves."
        secondary={{ label: "Explore Features", to: "/features" }}
      />
    </SiteShell>
  );
}
