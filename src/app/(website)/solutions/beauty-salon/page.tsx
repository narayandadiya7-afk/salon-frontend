import type { Metadata } from "next";

import { SolutionPageTemplate } from "@/components/admin/admin-website/solution-page-template";

const TITLE = "Beauty Salon Management & Booking Software | Fyncho";

const DESCRIPTION =
  "Fyncho helps beauty salons manage online bookings, services, team schedules, customers, memberships and payments — all from one platform.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function BeautySalonPage() {
  return (
    <SolutionPageTemplate
      eyebrow="Beauty Salons"
      heroTitle={
        <>Beauty salon management that brings your services, team, and customers together.</>
      }
      heroIntro="Fyncho gives beauty salons professional business software, online booking, and the tools to manage services, team schedules, customers, and daily operations — all in one place, with clear service durations, individual team availability, and payments connected to every booking."
      heroImage="/assets/admin-website/beauty-salon-banner.png"
      heroImageAlt="Full-service beauty salon with multiple treatment stations"
      challenges={[
        {
          title: "A wide service menu to manage",
          description:
            "Beauty salons offer services across hair, skin, nails, and more. Keeping durations, pricing, and bookings organized can be difficult to manage manually.",
        },
        {
          title: "Managing busy schedules",
          description:
            "With multiple services and team members, keeping appointments and staff availability organized is essential. Fyncho brings services, schedules, and bookings together in one place.",
        },
        {
          title: "Growing team operations",
          description:
            "As your team grows, managing staff information, availability, services, and appointments can become more complex without a central system to rely on.",
        },
        {
          title: "Customer retention",
          description:
            "Beauty salon customers return regularly for different services. Memberships and loyalty programs encourage repeat visits and build lasting relationships.",
        },
        {
          title: "Team member-specific bookings",
          description:
            "Customers often prefer a particular stylist or therapist. Coordinating bookings with individual team availability keeps the schedule balanced and customers happy.",
        },
        {
          title: "Presenting your services visually",
          description:
            "New customers want to see your work before booking. A professional business gallery helps customers explore your services and book with confidence.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Online booking",
          description:
            "Customers can browse your services and book directly with your business whenever they need to, making the booking experience simple and convenient.",
        },
        {
          title: "Service management",
          description:
            "Organize your services with individual durations and pricing so customers have clear information when choosing what to book. A clean service menu helps customers book with confidence.",
        },
        {
          title: "Team management",
          description:
            "Manage your team members, availability, schedules, and services in one place. Keeping everything coordinated avoids double-bookings and keeps appointments organized.",
        },
        {
          title: "Customer management",
          description:
            "Keep customer profiles and appointment history organized in one place, giving your team the information they need to provide a consistent experience.",
        },
        {
          title: "Memberships & loyalty",
          description:
            "Offer memberships and loyalty programs that reward returning customers. Perks and points encourage them to keep coming back regularly.",
        },
        {
          title: "Payments",
          description:
            "Accept deposits and online payments at checkout. Track revenue by service, team member, and time period from the business dashboard.",
        },
      ]}
      useCases={[
        "Hair services — cuts, colour, and treatments",
        "Facials and skin treatments",
        "Manicure and pedicure bookings",
        "Waxing and hair removal",
        "Brow and lash services",
        "Body treatments and massage",
        "Service and team scheduling",
        "Online booking and appointment management",
      ]}
      benefits={[
        "Manage your services, team, customers, bookings, and payments from one platform",
        "Customers can discover your services and book directly with your business",
        "Memberships and loyalty programs help encourage customers to return",
        "Clear durations and pricing help customers choose the right service",
        "Team availability stays aligned with every appointment on the schedule",
        "Customer profiles and appointment history support a consistent experience",
        "Deposits and online payments make checkout quicker and more reliable",
        "Track revenue by service and team member from the business dashboard",
      ]}
      relatedSolutions={[
        { label: "Hair Salons", to: "/solutions/hair-salon" },
        { label: "Nail Salons", to: "/solutions/nail-salon" },
        { label: "Lash & Brow", to: "/solutions/lash-brow" },
        { label: "Skin Care", to: "/solutions/skincare" },
      ]}
    />
  );
}
