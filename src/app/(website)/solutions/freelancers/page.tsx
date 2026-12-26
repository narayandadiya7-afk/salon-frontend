import type { Metadata } from "next";

import { SolutionPageTemplate } from "@/components/admin/admin-website/solution-page-template";

const TITLE = "Booking & Management Software for Beauty & Wellness Freelancers | Fyncho";

const DESCRIPTION =
  "Fyncho helps independent beauty and wellness professionals manage online bookings, services, customers, payments, and daily business operations — all from one platform.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function FreelancersPage() {
  return (
    <SolutionPageTemplate
      eyebrow="Freelancers & Independent Professionals"
      heroTitle={
        <>Professional business software built for independent professionals.</>
      }
      heroIntro="Fyncho gives independent beauty and wellness professionals online booking and the tools to manage services, customers, appointments, payments, and daily business operations — without needing a team, with your own business address, automated reminders, and online checkout in one place."
      heroImage="/assets/admin-website/freelancer-banner.png"
      heroImageAlt="Independent beauty professional preparing for a customer appointment"
      challenges={[
        {
          title: "Running every part alone",
          description:
            "Without a team to share the load, juggling enquiries, calendars, customer notes, and payments around actual sessions quickly consumes your day.",
        },
        {
          title: "Booking through calls and messages",
          description:
            "Negotiating times over chat leads to back-and-forth and missed messages, especially when you are with a customer and cannot answer. Clear online availability lets clients pick a slot without waiting.",
        },
        {
          title: "Protecting limited hours",
          description:
            "With only one calendar to fill, a late cancellation or no-show has an immediate effect on your income for the day. Deposits and timely reminders help protect the hours you have set aside.",
        },
        {
          title: "Looking established online",
          description:
            "Independent professionals need a clear place to show their services, portfolio, and booking link rather than relying on social profiles alone.",
        },
        {
          title: "Remembering returning clients",
          description:
            "Personal details and past treatments make repeat visits smoother, but they are easy to lose when notes live in different apps. One organised record keeps every returning client's history close at hand.",
        },
        {
          title: "Separating work and admin time",
          description:
            "Handling bookings, payment reminders, and customer follow-ups around client sessions blurs the line between paid work and office tasks, leaving less room to rest or grow.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Professional business presence",
          description:
            "Publish your own business address, service menu, gallery, and contact details so customers have one reliable place to find you. It presents your independent practice with the clarity of an established business.",
        },
        {
          title: "Online booking",
          description:
            "Customers reserve available slots directly while you control your services, hours, and booked appointments from one calendar. You approve how your time is offered without answering every enquiry yourself.",
        },
        {
          title: "Deposits",
          description:
            "Require a deposit at checkout to confirm appointments and discourage last-minute cancellations of your limited slots. Automatic confirmations keep the details clear for both you and the customer.",
        },
        {
          title: "Customer management",
          description:
            "Keep profiles and appointment history together so you can pick up each returning customer's preferences without searching old messages. Past services and notes stay ready whenever they book again.",
        },
        {
          title: "Payments & reporting",
          description:
            "Accept online payments at checkout and follow revenue by service and time period from your business dashboard. That makes it easier to see which services support your business month to month.",
        },
        {
          title: "Notifications & reminders",
          description:
            "Automatic confirmations and reminders keep customers informed and reduce the follow-up messages you would otherwise send by hand. Clients arrive prepared while you stay focused on the work itself.",
        },
      ]}
      useCases={[
        "Freelance hair stylist bookings",
        "Independent makeup artist appointments",
        "Solo massage therapy services",
        "Nail service bookings",
        "Lash and brow appointments",
        "Waxing and threading services",
        "Skin care and facial treatments",
        "Independent beauty and wellness services",
      ]}
      benefits={[
        "Manage your services, customers, bookings, payments, and daily operations from one place",
        "Customers can book directly with your business without relying on messages or calls",
        "Deposits and reminders help keep your schedule organized",
        "Your own business address, gallery, and service details present a professional presence",
        "Automatic confirmations and reminders keep customers informed without manual follow-up",
        "Customer profiles and appointment history make every return visit easier",
        "Online payments at checkout remove the need to chase transfers or cash",
        "Track revenue by service and time period from one simple dashboard",
      ]}
      relatedSolutions={[
        { label: "Makeup Artists", to: "/solutions/makeup-artist" },
        { label: "Massage Therapy", to: "/solutions/massage-therapy" },
        { label: "Lash & Brow", to: "/solutions/lash-brow" },
      ]}
    />
  );
}