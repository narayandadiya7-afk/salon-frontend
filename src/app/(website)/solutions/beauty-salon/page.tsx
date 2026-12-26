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
            "Beauty salons span hair, skin, nails, and treatments, each with its own duration and price. Keeping that menu accurate across every booking channel is hard to do by hand.",
        },
        {
          title: "Coordinating multi-service visits",
          description:
            "Customers often book several treatments in one visit, which means matching the right specialist, room, and time slot for each step. A gap in any one of those details can hold up the entire appointment.",
        },
        {
          title: "Growing team schedules",
          description:
            "As the team expands, availability, preferred services, and day-off patterns become harder to track in a shared diary or chat. Without one central schedule, gaps and double bookings start to appear.",
        },
        {
          title: "No-shows on busy days",
          description:
            "Last-minute cancellations leave gaps that are difficult to fill quickly, especially for longer treatments reserved in advance. Deposits and advance reminders help protect that reserved treatment time.",
        },
        {
          title: "Keeping customers coming back",
          description:
            "Clients return for different services over time, so remembering their history and rewarding loyalty takes more than memory alone. Profiles keep past visits and preferences ready for the next booking.",
        },
        {
          title: "Keeping a consistent client experience",
          description:
            "With several specialists serving the same customers, preferences and past treatments need to be shared across the team so every visit feels informed and personal.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Online booking",
          description:
            "Customers browse the full service menu and reserve directly, with available times reflecting each team member's actual schedule. They can book outside salon hours without waiting for a reply.",
        },
        {
          title: "Service & duration management",
          description:
            "Set descriptions, durations, and pricing for every treatment so multi-service visits are scheduled with realistic time between appointments.",
        },
        {
          title: "Team management",
          description:
            "Manage each specialist's availability, services, and schedule in one place to keep overlapping bookings off the calendar. Everyone can see who is free, which treatments they offer, and when.",
        },
        {
          title: "Customer management",
          description:
            "Store customer profiles and appointment history together so your team can see past visits and tailor every return appointment. Preferences remain ready whenever a client books a different service.",
        },
        {
          title: "Memberships & loyalty",
          description:
            "Offer memberships and loyalty rewards that encourage regular visits across different services. Benefits stay attached to each customer's profile so your team can recognise returning clients at every visit.",
        },
        {
          title: "Payments & reporting",
          description:
            "Take deposits and online payments at checkout, then track revenue by service and team member from the dashboard. Clear reporting makes it easier to plan staffing and promote your most popular treatments.",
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