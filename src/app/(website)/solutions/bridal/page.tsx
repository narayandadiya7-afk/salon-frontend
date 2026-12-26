import type { Metadata } from "next";

import { SolutionPageTemplate } from "@/components/admin/admin-website/solution-page-template";

const TITLE = "Bridal Beauty Services Management & Booking Software | Fyncho";

const DESCRIPTION =
  "Fyncho helps bridal beauty professionals manage online bookings, services, customers, deposits and payments — all from one platform.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function BridalPage() {
  return (
    <SolutionPageTemplate
      eyebrow="Bridal Services"
      heroTitle={
        <>Bridal beauty management built for the detail that weddings demand.</>
      }
      heroIntro="Fyncho gives bridal beauty professionals professional business software, online booking, and the tools to manage services, customers, appointments, and payments in one place, with clear bridal packages, deposit collection, and a gallery that shows your work before booking."
      heroImage="/assets/admin-website/bridal-banner.png"
      heroImageAlt="Bridal beauty preparation with professional hair and makeup setup"
      challenges={[
        {
          title: "High-stakes appointment planning",
          description:
            "Bridal appointments are booked far ahead and cannot easily be moved. Service details, timings, and team availability all need to stay accurate months later.",
        },
        {
          title: "Confirming valuable bookings",
          description:
            "A cancelled wedding date leaves a significant gap in the calendar. Collecting deposits upfront is essential, but chasing them manually adds admin.",
        },
        {
          title: "Trials and wedding-day timelines",
          description:
            "Trials, pre-wedding appointments, and the day-of schedule often involve several separate bookings that need to stay linked to the same customer.",
        },
        {
          title: "Presenting your portfolio",
          description:
            "Brides research styles carefully before enquiring, so a clear gallery and service information are needed to build confidence early. Without examples of finished work, it is harder to turn interest into a booking.",
        },
        {
          title: "Keeping client details straight",
          description:
            "Preferences, party sizes, and trial notes matter on the day itself, yet they are easy to lose across messages and notebooks. Keeping those details connected to each bride avoids last-minute confusion.",
        },
        {
          title: "Coordinating the wedding party",
          description:
            "Bridal bookings often extend beyond one person to include trials, bridesmaids, and multiple team members, all of which need to fit around a fixed event date.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Online booking",
          description:
            "Let brides reserve trials and wedding-day services online, with available times drawn from your own calendar. Each booking confirms the service, duration, and date without a string of messages.",
        },
        {
          title: "Bridal service management",
          description:
            "Define packages and add-on services with clear descriptions, durations, and pricing so expectations are set from the first booking. Brides can see exactly what each package covers before they commit.",
        },
        {
          title: "Deposits",
          description:
            "Require a deposit at booking to confirm important dates and reduce the impact of last-minute cancellations. Payments are collected upfront instead of chased by hand closer to the event.",
        },
        {
          title: "Customer records",
          description:
            "Keep each bride's profile, trial history, and upcoming appointments in one place so your team stays prepared for every stage. Notes from earlier appointments remain available right through to the wedding day.",
        },
        {
          title: "Gallery",
          description:
            "Showcase bridal hair and makeup work in a professional gallery that customers can explore before they commit. Real examples of your style help brides decide whether you are the right fit.",
        },
        {
          title: "Payments & reporting",
          description:
            "Accept deposits and online payments at checkout and review revenue by service and team member from the business dashboard. You can see which bridal packages bring in the most revenue each season.",
        },
      ]}
      useCases={[
        "Bridal hair and makeup appointments",
        "Bridal hair styling services",
        "Bridal makeup services",
        "Wedding beauty appointments",
        "Pre-wedding beauty services",
        "Bridal beauty service scheduling",
        "Deposit collection for appointments",
        "Online booking and appointment management",
      ]}
      benefits={[
        "Manage bridal services, customers, appointments, and payments from one platform",
        "Deposits and reminders help keep important appointments organized",
        "A professional business presence helps customers explore your work and book with confidence",
        "Clear service descriptions, durations, and pricing set expectations before booking",
        "Your gallery lets prospective brides review your work before they book",
        "Customer profiles and appointment history keep every detail ready for the next visit",
        "Online payments and deposits help confirm high-value bookings in advance",
        "Revenue by service and team member stays visible in the business dashboard",
      ]}
      relatedSolutions={[
        { label: "Makeup Artists", to: "/solutions/makeup-artist" },
        { label: "Hair Salons", to: "/solutions/hair-salon" },
        { label: "Lash & Brow", to: "/solutions/lash-brow" },
        { label: "Freelancers", to: "/solutions/freelancers" },
      ]}
    />
  );
}