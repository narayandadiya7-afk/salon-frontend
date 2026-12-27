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
      heroIntro="Fyncho gives barbershops professional business software, online booking, and the tools to manage services, barbers, customers, and daily operations — built around the fast-paced rhythm of a busy shop, with clear service durations, per-barber availability, and payments connected to every appointment."
      heroImage="/assets/admin-website/barbershop-banner.png"
      heroImageAlt="Barber working with a customer in a modern barbershop"
      challenges={[
        {
          title: "Service and barber scheduling",
          description:
            "Different grooming services need specific barbers and durations. Keeping availability and appointments organized avoids double-booking chairs and keeps the shop moving.",
        },
        {
          title: "Frequent repeat visits",
          description:
            "Barbershop customers return regularly for trims and shaves. Easy rebooking creates a smoother experience and keeps the chair schedule full throughout the week.",
        },
        {
          title: "Managing busy appointment schedules",
          description:
            "Busy barbershops need services, barber availability, and appointments organized in one place. Manual scheduling leads to conflicts and unnecessary administrative work.",
        },
        {
          title: "Customer loyalty",
          description:
            "Regular customers drive barbershop growth. Memberships and loyalty programs encourage repeat visits and build lasting customer relationships over time.",
        },
        {
          title: "Chair and station management",
          description:
            "Each barber works at their own station with individual availability. Coordinating bookings across chairs keeps the shop running efficiently even during peak hours.",
        },
        {
          title: "Payments and deposits",
          description:
            "Deposits for appointments and online payments at checkout reduce no-shows and keep the front desk moving smoothly during busy periods.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Online booking",
          description:
            "Customers can book services directly with your business whenever they need to. Fyncho keeps the booking experience simple and convenient.",
        },
        {
          title: "Team management",
          description:
            "Manage your barbers, their availability, services, and schedules in one place. Coordinating bookings keeps every chair busy and appointments organized.",
        },
        {
          title: "Deposits & reminders",
          description:
            "Require deposits as part of the booking process and send automatic reminders. This reduces no-shows and keeps your barbershop schedule full.",
        },
        {
          title: "Loyalty",
          description:
            "Loyalty features reward returning customers and encourage them to keep coming back. Points and perks build lasting relationships with regulars.",
        },
        {
          title: "Customer management",
          description:
            "Keep customer profiles and appointment history organized in one place. Your barbers can see each regular's preferences and past visits for a consistent chair experience.",
        },
        {
          title: "Payments",
          description:
            "Accept deposits and online payments at checkout. Track revenue by service, barber, and time period from the business dashboard.",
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
