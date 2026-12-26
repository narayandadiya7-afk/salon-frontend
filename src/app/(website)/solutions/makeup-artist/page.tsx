import type { Metadata } from "next";

import { SolutionPageTemplate } from "@/components/admin/admin-website/solution-page-template";

const TITLE = "Makeup Artist Booking & Management Software | Fyncho";

const DESCRIPTION =
  "Fyncho helps makeup artists manage online bookings, services, customers, deposits and payments — all from one platform.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function MakeupArtistPage() {
  return (
    <SolutionPageTemplate
      eyebrow="Makeup Artists"
      heroTitle={
        <>Booking and customer management for makeup artists who want to stay focused on the work.</>
      }
      heroIntro="Fyncho gives makeup artists professional business software, direct customer bookings, and the tools to manage services, appointments, customers, and payments — without the back-and-forth, with clear service packages, deposit collection, and a portfolio that shows your work."
      heroImage="/assets/admin-website/makeup-artist-banner.png"
      heroImageAlt="Makeup artist working with a customer in a professional studio"
      challenges={[
        {
          title: "Inbox and message coordination",
          description:
            "Checking dates, travel details, and service options through social messages can take as long as the booking itself, especially for wedding work.",
        },
        {
          title: "Securing important dates",
          description:
            "Bridal and event bookings are secured months ahead, and a cancellation late in the calendar is hard to replace at short notice. A deposit at booking helps confirm the date and cover that reserved time.",
        },
        {
          title: "Quoting different types of work",
          description:
            "Bridal makeup, event looks, lessons, and editorial sessions each carry their own duration, preparation, and price structure. Clear service details prevent confusion over what is included in each booking.",
        },
        {
          title: "Presenting a portfolio",
          description:
            "Clients book based on style, so they expect to see your work and understand what each service includes before making an enquiry. A gallery and transparent service menu make that decision much easier.",
        },
        {
          title: "Keeping client preferences ready",
          description:
            "Skin notes, preferred looks, and past bookings matter when a client returns for another event, yet they often sit in separate threads. Keeping them together helps you prepare for each new occasion.",
        },
        {
          title: "Managing travel and event-day details",
          description:
            "On-site event and bridal work involves start times, locations, and party sizes that are easy to mislay across messages when several bookings are in progress.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Online booking",
          description:
            "Customers explore your services and reserve a time directly, removing the rounds of messages needed to agree on a date. Your availability stays visible and every confirmed booking arrives in one place.",
        },
        {
          title: "Service management",
          description:
            "Define each makeup service with descriptions, durations, and pricing so clients know exactly what they are booking. Clear expectations reduce follow-up questions before the appointment.",
        },
        {
          title: "Deposits",
          description:
            "Require a deposit at checkout to confirm high-value dates and protect your calendar against cancellations. Clients commit at the time of booking rather than closer to the event.",
        },
        {
          title: "Customer management",
          description:
            "Keep profiles, preferences, and appointment history in one place so every repeat booking starts with the right context. You can see past looks and notes before preparing for the next event.",
        },
        {
          title: "Gallery",
          description:
            "Showcase your makeup portfolio on your business page so prospective clients can judge your style before booking. Real examples of bridal and event work help turn interest into confirmed dates.",
        },
        {
          title: "Payments & reporting",
          description:
            "Take deposits and online payments at checkout and see revenue by service and time period in the business dashboard. That gives you a clear view of which types of work are most profitable.",
        },
      ]}
      useCases={[
        "Bridal makeup appointments",
        "Wedding day makeup services",
        "Event and party makeup",
        "Editorial and photoshoot makeup",
        "Makeup lessons and appointments",
        "Makeup service scheduling",
        "Portfolio and gallery presentation",
        "Online booking and appointment management",
      ]}
      benefits={[
        "Manage your makeup services, customers, bookings, and payments from one place",
        "Customers can explore your work and book directly with your business",
        "Deposits and reminders help keep important appointments organized",
        "Clear descriptions, durations, and pricing remove back-and-forth before booking",
        "Your portfolio gallery showcases your work to prospective clients",
        "Customer profiles and appointment history support a consistent experience at every event",
        "Deposits and online payments help confirm bookings ahead of the day",
        "Track revenue by service and time period from the business dashboard",
      ]}
      relatedSolutions={[
        { label: "Bridal Services", to: "/solutions/bridal" },
        { label: "Hair Salons", to: "/solutions/hair-salon" },
        { label: "Lash & Brow", to: "/solutions/lash-brow" },
        { label: "Freelancers", to: "/solutions/freelancers" },
      ]}
    />
  );
}