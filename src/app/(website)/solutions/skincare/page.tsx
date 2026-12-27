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
      heroIntro="Fyncho gives skin care businesses professional business software, online booking, and the tools to manage services, team schedules, customers, and appointments — all in one place, with clear service durations and practitioner availability."
      heroImage="/assets/admin-website/skincare-banner.png"
      heroImageAlt="Skin care treatment room with professional equipment and soft lighting"
      challenges={[
        {
          title: "Different service durations",
          description:
            "Skin care and facial services can vary significantly in duration. Keeping services, durations, team availability, and appointments organized helps create a smoother booking experience.",
        },
        {
          title: "Customer and appointment history",
          description:
            "Strong customer relationships need easy access to customer information and past appointments. Keeping this organized helps businesses provide a more consistent experience.",
        },
        {
          title: "Repeat treatment bookings",
          description:
            "Many skin care customers return regularly for different services. Making it easy to book again helps create a smoother experience and encourages repeat visits.",
        },
        {
          title: "Presenting services clearly",
          description:
            "Customers want to understand what a skin care service includes before booking. Clear service descriptions, durations, and pricing make the booking experience easier.",
        },
        {
          title: "Practitioner-specific bookings",
          description:
            "Customers often prefer a particular aesthetician or practitioner. Coordinating bookings with individual availability keeps treatments consistent.",
        },
        {
          title: "Memberships for regular visits",
          description:
            "Skin care customers benefit from regular treatments. Memberships encourage repeat visits and build lasting relationships with your business.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Online booking",
          description:
            "Customers can explore your services and book directly with your business, with clear descriptions, durations, and pricing for each service.",
        },
        {
          title: "Service management",
          description:
            "Define your skin care and facial services with clear descriptions, durations, and pricing so customers know what they are booking.",
        },
        {
          title: "Customer management",
          description:
            "Keep customer profiles and appointment history organized in one place. Your practitioners can track each customer's skin journey for a consistent facial experience.",
        },
        {
          title: "Team management",
          description:
            "Manage your skincare practitioners, availability, schedules, and services in one place. Coordinating bookings keeps appointments organized and your schedule balanced.",
        },
        {
          title: "Payments",
          description:
            "Accept deposits and online payments at checkout. Track revenue by facial service, practitioner, and time period from the business dashboard.",
        },
        {
          title: "Memberships",
          description:
            "Offer memberships that encourage customers to return regularly. Members build lasting relationships with your business through ongoing care.",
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
