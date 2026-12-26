import type { Metadata } from "next";

import { SolutionPageTemplate } from "@/components/admin/admin-website/solution-page-template";

const TITLE = "Waxing & Hair Removal Business Booking Software | Fyncho";

const DESCRIPTION =
  "Fyncho helps waxing and hair removal businesses manage online bookings, services, team schedules, customers and payments — all from one platform.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function WaxingPage() {
  return (
    <SolutionPageTemplate
      eyebrow="Waxing & Hair Removal"
      heroTitle={
        <>Waxing and hair removal management built for high-frequency, returning customers.</>
      }
      heroIntro="Fyncho gives waxing and hair removal businesses professional business software, online booking, and the tools to manage services, team schedules, customers, appointments, and payments — all in one place, with clear treatment durations, preferred-technician bookings, and reminders for regular visits."
      heroImage="/assets/admin-website/waxing-banner.png"
      heroImageAlt="Waxing treatment room set up for a professional appointment"
      challenges={[
        {
          title: "Short, tightly packed appointments",
          description:
            "Waxing appointments often run back-to-back in small time slots, so a single overrun or late arrival can disrupt the whole afternoon. Accurate durations keep the schedule realistic from the first booking.",
        },
        {
          title: "A long list of treatment areas",
          description:
            "Legs, brows, underarms, and full-body services each carry their own duration and price, which is easy to misquote manually. Clear menu details prevent confusion over what each area includes.",
        },
        {
          title: "Booking a preferred specialist",
          description:
            "Clients often return to the same technician, so availability and service lists must be accurate when they book online. Showing real availability avoids double bookings with preferred staff.",
        },
        {
          title: "Regular maintenance cycles",
          description:
            "Repeat visits follow a steady rhythm, and without reminders clients can miss the window and book late or elsewhere. Automated prompts help keep regular maintenance on schedule.",
        },
        {
          title: "No-shows and cancellations",
          description:
            "A missed short appointment is difficult to replace at short notice, leaving gaps that affect the day's earnings. Deposits and reminders give clients a clear reason to honour their slot.",
        },
        {
          title: "Presenting clear treatment information",
          description:
            "Clients often have questions about preparation, duration, and suitable areas before booking, and repeating those answers by message slows down the day.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Online booking",
          description:
            "Clients choose a treatment area, technician, and time online, with only genuinely available slots shown on your calendar. They can book outside business hours without calling the salon.",
        },
        {
          title: "Service management",
          description:
            "Set clear descriptions, durations, and pricing for each waxing service so customers know what to expect before arriving. Accurate timing keeps short, back-to-back appointments on track.",
        },
        {
          title: "Team management",
          description:
            "Manage each technician's availability and booked appointments in one place to keep busy days running on time. Everyone can see which specialist is free for each treatment area.",
        },
        {
          title: "Deposits & reminders",
          description:
            "Collect deposits at checkout and send automatic reminders to reduce missed appointments and protect tight schedules. Fewer empty slots means a more predictable day for your team.",
        },
        {
          title: "Customer management",
          description:
            "Keep customer profiles and appointment history together so repeat visits and preferred services are easy to handle. Previous treatments and technician choices stay ready at each booking.",
        },
        {
          title: "Payments & reporting",
          description:
            "Accept deposits and online payments at checkout and see revenue by service and technician in the dashboard. That makes it easy to spot your busiest services and team members.",
        },
      ]}
      useCases={[
        "Full and half leg waxing",
        "Bikini and Brazilian waxing",
        "Brow and facial waxing",
        "Underarm and arm waxing",
        "Back and chest waxing",
        "Full body waxing services",
        "Team member-specific bookings",
        "Online booking and repeat appointments",
      ]}
      benefits={[
        "Manage waxing services, team schedules, customers, bookings, and payments from one place",
        "Customers can book their preferred service and team member online",
        "Deposits and reminders help keep a busy appointment schedule organized",
        "Clear service descriptions, durations, and pricing set expectations before arrival",
        "Customer profiles and appointment history make repeat visits easy to manage",
        "Team availability stays organized across short and full-body appointments",
        "Online payments at checkout reduce time spent at the desk",
        "Track revenue by service and team member from the business dashboard",
      ]}
      relatedSolutions={[
        { label: "Beauty Salons", to: "/solutions/beauty-salon" },
        { label: "Lash & Brow", to: "/solutions/lash-brow" },
        { label: "Nail Salons", to: "/solutions/nail-salon" },
        { label: "Freelancers", to: "/solutions/freelancers" },
      ]}
    />
  );
}