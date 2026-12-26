import type { Metadata } from "next";

import { SolutionPageTemplate } from "@/components/admin/admin-website/solution-page-template";

const TITLE = "Barbershop Management & Booking Software | Fyncho";

const DESCRIPTION =
  "Fyncho helps barbershops manage online bookings, barber schedules, services, customers, loyalty and payments — all from one platform.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function BarbershopPage() {
  return (
    <SolutionPageTemplate
      eyebrow="Barbershops"
      heroTitle={<>Barbershop management as sharp as the work behind the chair.</>}
      heroIntro="Fyncho gives barbershops professional business software with online booking and the tools to manage services, barbers, customers, and daily operations — built around the fast-paced rhythm of a busy shop, with per-barber availability, clear service durations, and deposits that protect every chair."
      heroImage="/assets/admin-website/barbershop-banner.png"
      heroImageAlt="Barber working with a customer in a modern barbershop"
      challenges={[
        {
          title: "Bookings across multiple barbers",
          description:
            "Walk-ins, regulars, and scheduled cuts can overlap when each barber keeps a separate schedule. Keeping availability and appointment times aligned prevents double bookings and long waits.",
        },
        {
          title: "Services with very different durations",
          description:
            "A quick beard trim and a full hot towel shave take very different amounts of time. Inaccurate durations throw off the rest of the day's schedule.",
        },
        {
          title: "No-shows and late cancellations",
          description:
            "An empty chair during a busy period means lost revenue for the barber and the shop. Deposits and timely reminders help keep commitments on track.",
        },
        {
          title: "Keeping track of regular customers",
          description:
            "Barbers often build long-term relationships with clients who prefer the same cut and the same chair. Written notes and scattered messages make that history hard to recall.",
        },
        {
          title: "Encouraging repeat visits",
          description:
            "Regular clients are the backbone of a barbershop, yet loyalty is easy to overlook when the day is busy. Tracking visits manually makes it difficult to reward returning customers.",
        },
        {
          title: "Tracking daily takings by barber",
          description:
            "Cash, card, and deposit payments add up quickly across a busy shop, and working out what each barber earned at the end of the day takes time better spent with customers.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Online booking",
          description:
            "Customers choose a service, barber, and time that suits them without calling the shop, and every confirmed appointment lands directly on the shared schedule.",
        },
        {
          title: "Barber availability",
          description:
            "Set each barber's working hours, breaks, and supported services so bookings only appear when the right person is available. This keeps the chair calendar realistic throughout the day.",
        },
        {
          title: "Deposits & reminders",
          description:
            "Collect a deposit at checkout and send automatic appointment reminders to cut down on missed bookings during peak hours. Your team spends less time calling clients to reconfirm.",
        },
        {
          title: "Loyalty",
          description:
            "Reward repeat visits with loyalty benefits that give regular customers a reason to keep booking with your shop. Visit history makes it easy to recognise your most loyal clients.",
        },
        {
          title: "Customer history",
          description:
            "Keep customer profiles and past visits together so barbers can pick up where they left off on every return appointment. Preferred cuts and styling notes stay ready before the client sits down.",
        },
        {
          title: "Payments & reporting",
          description:
            "Accept deposits and online payments at checkout, then review revenue by service and barber from the business dashboard. That gives you a clear picture of busy times and top earners.",
        },
      ]}
      useCases={[
        "Haircuts and fades",
        "Beard trims and shaping",
        "Traditional hot towel shaves",
        "Hair and beard services",
        "Children's cuts",
        "Per-barber availability and scheduling",
        "Loyalty programs for returning customers",
        "Online booking and appointment management",
      ]}
      benefits={[
        "Customers can book services online whenever they need to",
        "Deposits and reminders help keep appointments organized",
        "Manage services, barbers, customers, bookings, and revenue from one place",
        "Per-barber availability keeps every chair and schedule clear",
        "Loyalty rewards give returning customers a reason to come back",
        "Customer profiles and appointment history make repeat visits easier to handle",
        "Deposits and online payments reduce paperwork at the counter",
        "Revenue by service and barber is visible from the business dashboard",
      ]}
      relatedSolutions={[
        { label: "Hair Salons", to: "/solutions/hair-salon" },
        { label: "Freelancers", to: "/solutions/freelancers" },
      ]}
    />
  );
}