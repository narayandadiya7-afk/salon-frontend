import type { Metadata } from "next";

import { SolutionPageTemplate } from "@/components/admin/admin-website/solution-page-template";

const TITLE = "Spa Management & Online Booking Software | Fyncho";

const DESCRIPTION =
  "Fyncho helps spas manage online bookings, services, team schedules, customers, memberships and payments — all in one place.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function SpaPage() {
  return (
    <SolutionPageTemplate
      eyebrow="Spa"
      heroTitle={<>Spa management as serene as the experience you deliver.</>}
      heroIntro="Fyncho gives spas professional business software, online booking, and the tools to manage services, team schedules, customers, appointments, and payments — all in one place, with a clear treatment menu, coordinated therapist availability, and memberships for returning guests."
      heroImage="/assets/admin-website/spa-banner.png"
      heroImageAlt="Serene spa treatment room with soft lighting and premium linens"
      challenges={[
        {
          title: "Coordinating treatments and therapists",
          description:
            "Massages, wraps, and ritual experiences often require specific therapists and rooms, making manual scheduling prone to clashes. One overlapping booking can affect several parts of the guest's visit.",
        },
        {
          title: "Managing a broad treatment menu",
          description:
            "With body, facial, and couples treatments at different durations and price points, keeping booking information accurate takes constant upkeep.",
        },
        {
          title: "Scheduling shared experiences",
          description:
            "Couples treatments and multi-step rituals need more than one availability check, which adds complexity to phone bookings. Reception must confirm every practitioner and room before offering a time.",
        },
        {
          title: "Delivering a consistent guest experience",
          description:
            "Returning guests expect their preferences and past visits to be remembered across reception and treatment teams. Scattered notes make a personal, consistent welcome harder to deliver.",
        },
        {
          title: "Building repeat visits",
          description:
            "Spa visits are often tied to memberships and loyalty, and tracking those alongside daily bookings can create extra administrative work. Benefits are easy to overlook when they live outside the booking system.",
        },
        {
          title: "Handling peak-time demand",
          description:
            "Weekends and holiday periods bring a rush of bookings across massages, facials, and rituals, and managing that demand by phone alone soon becomes unworkable.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Online booking",
          description:
            "Guests browse the treatment menu and book directly at any hour, without waiting for reception to answer the phone. Every reservation lands on the same schedule your team works from.",
        },
        {
          title: "Service management",
          description:
            "Build a structured treatment menu with descriptions, durations, and pricing so every experience is presented clearly. Guests know what each treatment includes before they arrive.",
        },
        {
          title: "Team management",
          description:
            "Manage therapist availability, services, and schedules together so treatments and shared appointments stay conflict-free. Rooms and practitioners remain aligned across the whole day.",
        },
        {
          title: "Memberships & loyalty",
          description:
            "Offer memberships and loyalty programs that encourage regular visits and keep guest benefits tied to their profile. Your team can see each guest's benefits when they book or check in.",
        },
        {
          title: "Customer management",
          description:
            "Keep guest profiles and visit history in one place so your team can deliver a consistent experience on every visit. Preferences, previous treatments, and notes follow the guest from visit to visit.",
        },
        {
          title: "Payments & reporting",
          description:
            "Take deposits and online payments at checkout and review revenue by treatment and therapist from the business dashboard. Clear reporting helps you plan staffing around your busiest treatment times.",
        },
      ]}
      useCases={[
        "Full-body massage and deep tissue treatments",
        "Facial and skin treatments",
        "Body wraps and scrubs",
        "Hammam and ritual experiences",
        "Couples treatments and shared experiences",
        "Team member-specific bookings",
        "Spa memberships",
        "Facial and body treatment bookings",
      ]}
      benefits={[
        "Customers can explore services and book directly with your spa",
        "Manage services, team schedules, customers, bookings, memberships, and payments from one place",
        "Customer profiles and appointment history help your team provide a consistent experience",
        "A clear treatment menu with durations and pricing makes booking effortless",
        "Memberships and loyalty programs encourage guests to return regularly",
        "Team availability stays coordinated across treatments and shared experiences",
        "Deposits and online payments make earlier checkouts simple",
        "Revenue by treatment and team member is visible in the business dashboard",
      ]}
      relatedSolutions={[
        { label: "Massage Therapy", to: "/solutions/massage-therapy" },
        { label: "Wellness Centers", to: "/solutions/wellness" },
        { label: "Skin Care", to: "/solutions/skincare" },
      ]}
    />
  );
}