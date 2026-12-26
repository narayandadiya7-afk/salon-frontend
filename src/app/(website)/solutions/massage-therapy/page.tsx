import type { Metadata } from "next";

import { SolutionPageTemplate } from "@/components/admin/admin-website/solution-page-template";

const TITLE = "Massage Therapy Booking & Management Software | Fyncho";

const DESCRIPTION =
  "Fyncho helps massage therapists manage online bookings, services, team schedules, customers and payments — whether you work solo or with a team.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function MassageTherapyPage() {
  return (
    <SolutionPageTemplate
      eyebrow="Massage Therapy"
      heroTitle={
        <>Massage therapy management that keeps you focused on the treatment, not the admin.</>
      }
      heroIntro="Fyncho gives massage therapists professional business software, online booking, and the tools to manage services, appointments, customers, payments, and team schedules — whether you practice solo or with a team, with clear session lengths, practitioner availability, and reminders between bookings."
      heroImage="/assets/admin-website/massage-therapy-banner.png"
      heroImageAlt="Massage therapy treatment room with soft lighting and professional equipment"
      challenges={[
        {
          title: "Booking around hands-on sessions",
          description:
            "Answering calls and messages during a treatment interrupts the session, while returning to a full inbox afterwards eats into your break. Online booking keeps enquiries out of your treatment room.",
        },
        {
          title: "Managing session lengths",
          description:
            "A 30-minute remedial session and a 90-minute hot stone treatment affect the schedule differently, especially when several practitioners share rooms.",
        },
        {
          title: "Coordinating practitioner availability",
          description:
            "Solo and multi-practitioner practices both need accurate working hours and service lists so clients do not book the wrong therapist. Clear availability prevents clashes across shared treatment spaces.",
        },
        {
          title: "Reducing missed appointments",
          description:
            "An unfilled treatment slot cannot be recovered later in the day, so confirmations and deposits matter more than in other businesses. Automatic reminders give clients time to confirm or reschedule.",
        },
        {
          title: "Tracking client care history",
          description:
            "Returning clients expect continuity around pressure, focus areas, and previous treatments, which is hard to maintain from memory alone. Organised visit notes help every practitioner pick up where the last session ended.",
        },
        {
          title: "Presenting a trustworthy practice",
          description:
            "New clients look for clear treatment descriptions, practitioner information, and an easy way to book before trusting you with their care, especially when choosing a therapist for the first time.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Online booking",
          description:
            "Clients select a treatment and available time without disturbing your session, and each booking appears on the calendar immediately. They can book between appointments or outside your working hours.",
        },
        {
          title: "Service management",
          description:
            "Set durations and pricing for Swedish, deep tissue, sports, hot stone, and aromatherapy treatments so sessions fit the day cleanly. Clients understand how much time each treatment needs before they reserve.",
        },
        {
          title: "Practitioner availability",
          description:
            "Manage each therapist's hours, schedules, and services in one place to keep shared calendars accurate. Everyone can see which practitioner is available for each session.",
        },
        {
          title: "Customer management",
          description:
            "Keep client profiles and appointment history together so returning visitors receive consistent care across sessions. Previous treatments and preferences stay close at hand for the next visit.",
        },
        {
          title: "Deposits & reminders",
          description:
            "Collect deposits at checkout and send automatic reminders to reduce cancellations and protect treatment time. Clients arrive prepared and your schedule stays predictable.",
        },
        {
          title: "Payments & reporting",
          description:
            "Accept online payments at checkout and review revenue by treatment, practitioner, and time period from the dashboard. Clear reporting shows which treatments and practitioners are busiest.",
        },
      ]}
      useCases={[
        "Swedish and relaxation massage",
        "Deep tissue and sports massage",
        "Hot stone therapy",
        "Aromatherapy massage",
        "Prenatal and postnatal massage",
        "Trigger point and remedial massage",
        "Massage service scheduling",
        "Solo practitioner availability management",
      ]}
      benefits={[
        "Customers can book without interrupting your treatment schedule",
        "Manage services, practitioners, customers, appointments, and payments from one place",
        "Deposits and reminders help keep your appointment schedule organized",
        "Clear durations and pricing help clients choose the right treatment",
        "Practitioner availability stays coordinated across solo and team schedules",
        "Customer profiles and session history support a consistent experience for returning clients",
        "Online payments and deposits reduce admin between sessions",
        "Track revenue by treatment, practitioner, and time period in one dashboard",
      ]}
      relatedSolutions={[
        { label: "Spa", to: "/solutions/spa" },
        { label: "Wellness Centers", to: "/solutions/wellness" },
        { label: "Freelancers", to: "/solutions/freelancers" },
        { label: "Skincare", to: "/solutions/skincare" },
      ]}
    />
  );
}