import type { Metadata } from "next";

import { SolutionPageTemplate } from "@/components/admin/admin-website/solution-page-template";

const TITLE = "Skin Care & Facial Business Management Software | Fyncho";

const DESCRIPTION =
  "Fyncho helps skin care businesses and facial studios manage online bookings, services, team schedules, customers and payments — all from one platform.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function SkincareePage() {
  return (
    <SolutionPageTemplate
      eyebrow="Skin Care & Facials"
      heroTitle={<>Skin care management as considered as the treatments you offer.</>}
      heroIntro="Fyncho gives skin care businesses professional business software, online booking, and the tools to manage services, team schedules, customers, and appointments — all in one place, with clear facial durations, practitioner availability, and memberships that bring clients back."
      heroImage="/assets/admin-website/skincare-banner.png"
      heroImageAlt="Skin care treatment room with professional equipment and soft lighting"
      challenges={[
        {
          title: "Varying treatment lengths",
          description:
            "A classic cleansing facial and a resurfacing peel with LED therapy take very different amounts of time, which complicates back-to-back bookings.",
        },
        {
          title: "Explaining treatment options",
          description:
            "Clients need to understand what each facial includes, how long it takes, and what it costs before committing to an appointment. Clear details help them choose a treatment that suits their skin goals.",
        },
        {
          title: "Maintaining treatment history",
          description:
            "Skin concerns, previous peels, and recommended follow-ups are easy to misplace when notes are kept in separate places. That makes it harder to give consistent advice on later visits.",
        },
        {
          title: "Encouraging a regular routine",
          description:
            "Results depend on consistent visits, so turning one-off appointments into an ongoing plan takes more than manual follow-up. Memberships and timely reminders give clients a reason to return at the right interval.",
        },
        {
          title: "Coordinating practitioners",
          description:
            "When several estheticians share a calendar, matching the right practitioner, room, and treatment length requires one accurate view. Without it, appointments can clash or run beyond the treatment room's availability.",
        },
        {
          title: "Protecting longer treatment slots",
          description:
            "Advanced facials and resurfacing treatments require uninterrupted time, and late cancellations leave gaps that are difficult to fill with a shorter service.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Online booking",
          description:
            "Customers review your facial menu and reserve a suitable time directly, with each service showing its description, duration, and price. They can book at their convenience without calling the clinic.",
        },
        {
          title: "Service management",
          description:
            "Define facials, peels, LED sessions, and specialist treatments with clear details so clients choose with confidence. Accurate durations keep the treatment day running to time.",
        },
        {
          title: "Customer management",
          description:
            "Keep profiles and appointment history together so your team can follow each client's treatment journey across visits. Past services and recommendations stay available whenever they return.",
        },
        {
          title: "Practitioner availability",
          description:
            "Manage each esthetician's hours, services, and schedule in one place to keep the treatment calendar accurate. Bookings only appear when the right practitioner and room are free.",
        },
        {
          title: "Memberships",
          description:
            "Offer membership plans that make regular facials easier to book and give clients a reason to stay consistent. Ongoing care becomes simpler to plan for both the client and your team.",
        },
        {
          title: "Payments & reporting",
          description:
            "Accept deposits and online payments at checkout and follow revenue by facial, practitioner, and time period in the dashboard. That helps you see which treatments clients value most.",
        },
      ]}
      useCases={[
        "Classic and deep-cleansing facials",
        "Enzyme resurfacing and peels",
        "LED light therapy sessions",
        "Hydrating and anti-ageing facial treatments",
        "Hydrafacial and aqua dermabrasion",
        "Lymphatic facial massage",
        "Skin care service appointments",
        "Online booking and repeat appointments",
      ]}
      benefits={[
        "Customer profiles and appointment history stay organized in one place",
        "Manage services, durations, team availability, customers, and bookings together",
        "A professional business presence helps customers understand your services and book with confidence",
        "Clear descriptions, durations, and pricing make every facial easy to choose",
        "Memberships encourage regular visits and lasting customer relationships",
        "Practitioner availability stays aligned with every appointment",
        "Deposits and online payments simplify checkout",
        "Track revenue by service, practitioner, and time period from the business dashboard",
      ]}
      relatedSolutions={[
        { label: "Spa", to: "/solutions/spa" },
        { label: "Beauty Salons", to: "/solutions/beauty-salon" },
        { label: "Nail Salons", to: "/solutions/nail-salon" },
      ]}
    />
  );
}