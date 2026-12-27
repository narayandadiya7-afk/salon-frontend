import type { Metadata } from "next";

import { SolutionPageTemplate } from "@/components/admin/admin-website/solution-page-template";

const TITLE = "Wellness Center Management & Booking Software | Fyncho";

const DESCRIPTION =
  "Fyncho helps wellness centers manage online bookings, services, team schedules, customers, memberships and payments — all from one platform.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function WellnessPage() {
  return (
    <SolutionPageTemplate
      eyebrow="Wellness Centers"
      heroTitle={
        <>Wellness center management designed for a smooth customer experience.</>
      }
      heroIntro="Fyncho gives wellness centers professional business software, online booking, and the tools to manage services, team schedules, customers, memberships, and payments — all in one place, with clear service durations and multi-practitioner availability."
      heroImage="/assets/admin-website/wellness-banner.png"
      heroImageAlt="Wellness center with calm treatment space and natural light"
      challenges={[
        {
          title: "Managing multiple team members",
          description:
            "Wellness centers may have team members offering different services at different times. Keeping availability and appointments organized is difficult without a central system.",
        },
        {
          title: "Managing diverse services",
          description:
            "Wellness businesses offer services with different durations and pricing. Keeping the service menu organized helps create a smoother customer experience.",
        },
        {
          title: "Customer retention and regular visits",
          description:
            "Wellness customers often return regularly. Memberships and loyalty programs can encourage repeat visits while keeping customer and booking information organized.",
        },
        {
          title: "Professional online presence",
          description:
            "Customers explore a wellness business before booking. A professional online presence with clear services and booking options makes it easier to understand what you offer.",
        },
        {
          title: "Multi-practitioner scheduling",
          description:
            "Different wellness disciplines require different practitioners and rooms. Coordinating availability across multiple practitioners keeps appointments organized.",
        },
        {
          title: "Memberships for ongoing care",
          description:
            "Wellness customers benefit from regular sessions. Memberships encourage ongoing care and build lasting relationships with your wellness center.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Online booking",
          description:
            "Customers can explore your services and book directly with your wellness center, making it easy to schedule appointments whenever they need to.",
        },
        {
          title: "Team management",
          description:
            "Manage your wellness practitioners, their availability, schedules, and services in one place. Keeping everything coordinated avoids double-bookings.",
        },
        {
          title: "Service management",
          description:
            "Define your services across different wellness disciplines with clear descriptions, durations, and pricing. Customers know exactly what they are booking.",
        },
        {
          title: "Memberships & loyalty",
          description:
            "Offer memberships and loyalty programs that encourage customers to return regularly and build lasting relationships with your wellness center.",
        },
        {
          title: "Customer management",
          description:
            "Keep customer profiles and appointment history organized in one place. Your practitioners can see each customer's wellness history for a consistent session experience.",
        },
        {
          title: "Payments",
          description:
            "Accept deposits and online payments at checkout. Track revenue by wellness service, practitioner, and time period from the business dashboard.",
        },
      ]}
      useCases={[
        "Holistic therapy appointments",
        "Nutritional consultation bookings",
        "Naturopathy and wellness sessions",
        "Meditation and mindfulness sessions",
        "Massage and relaxation services",
        "Multi-team-member scheduling",
        "Online booking and repeat appointments",
        "Wellness memberships",
      ]}
      benefits={[
        "Customers can explore your services and book directly with your wellness center",
        "Manage services, team schedules, customers, bookings, memberships, and payments from one place",
        "Customer profiles and appointment history help your team provide a consistent experience",
        "Clear descriptions, durations, and pricing make every discipline easy to book",
        "Memberships and loyalty programs encourage regular, lasting relationships",
        "Multi-practitioner availability stays coordinated across different wellness services",
        "Deposits and online payments make appointment confirmations and checkout simpler",
        "Revenue by service and team member stays visible in the business dashboard",
      ]}
      relatedSolutions={[
        { label: "Spa", to: "/solutions/spa" },
        { label: "Massage Therapy", to: "/solutions/massage-therapy" },
        { label: "Skin Care", to: "/solutions/skincare" },
      ]}
    />
  );
}
