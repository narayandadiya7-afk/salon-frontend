import type { Metadata } from "next";

import { SolutionPageTemplate } from "@/components/admin/admin-website/solution-page-template";

const TITLE = "Nail Salon Management & Booking Software | Fyncho";

const DESCRIPTION =
  "Fyncho helps nail salons manage online bookings, services, team schedules, customers and payments — all from one platform.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function NailSalonPage() {
  return (
    <SolutionPageTemplate
      eyebrow="Nail Salons"
      heroTitle={
        <>Nail salon management as polished as the results you deliver.</>
      }
      heroIntro="Fyncho gives nail salons professional business software, online booking, and the tools to manage services, team schedules, customers, and appointments — all in one place, with clear service durations, preferred-technician bookings, and a gallery of your nail work."
      heroImage="/assets/admin-website/nail-salon-banner.png"
      heroImageAlt="Nail professional working at a modern nail studio"
      challenges={[
        {
          title: "High-volume daily scheduling",
          description:
            "Manicures, pedicures, and extensions often run back-to-back across several technicians, leaving little room for timing errors. One late start can push every following appointment off schedule.",
        },
        {
          title: "Pricing a detailed service menu",
          description:
            "Gel, acrylic, Russian manicure, and custom nail art each require different durations and prices that must stay consistent at booking. Inconsistent details lead to quoted prices that do not match the work.",
        },
        {
          title: "Booking a preferred technician",
          description:
            "Regular clients frequently ask for the same nail artist, so availability and service skills need to be visible at the time of booking. Showing each technician's real schedule prevents disappointments at check-in.",
        },
        {
          title: "Showcasing visual work",
          description:
            "Nail design is a visual service, and customers often want to see examples of styles and finishes before choosing an appointment. A gallery of finished sets makes those choices much easier.",
        },
        {
          title: "Managing repeat visits",
          description:
            "Maintenance appointments and favourite services are easy to lose track of when bookings are spread across calls and messages. A single customer record keeps repeat visits running smoothly.",
        },
        {
          title: "Reducing no-shows on long appointments",
          description:
            "Full set and luxury pedicure bookings take a significant slice of the day, and a missed appointment is hard to fill once that time has passed without disrupting other clients.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Online booking",
          description:
            "Customers choose a service, technician, and time that fits their day without calling the salon or waiting for a reply. Available slots reflect the real capacity of your team.",
        },
        {
          title: "Service management",
          description:
            "Define descriptions, durations, and pricing for every manicure, pedicure, extension, and nail art service on one menu. Clients know what to expect before arriving at the salon.",
        },
        {
          title: "Team management",
          description:
            "Keep each technician's availability, schedules, and services aligned so back-to-back appointments do not overlap. The calendar stays accurate as the team and service list grow.",
        },
        {
          title: "Gallery",
          description:
            "Showcase your finished sets and designs so new customers can explore your style before they book. Real examples of nail art, extensions, and finishes help clients choose confidently.",
        },
        {
          title: "Customer management",
          description:
            "Store profiles and appointment history together, making it easier to handle repeat visits and preferred services. Your team can see previous sets and favourite technicians at a glance.",
        },
        {
          title: "Payments & reporting",
          description:
            "Collect deposits and online payments at checkout and track revenue by service and technician from the business dashboard. That makes busy periods and popular services easy to spot.",
        },
      ]}
      useCases={[
        "Classic manicure and pedicure",
        "Gel and shellac nails",
        "Acrylic and structured extensions",
        "Nail art and custom designs",
        "Russian manicure and cuticle care",
        "Spa and luxury pedicure services",
        "Team member-specific bookings",
        "Online booking and repeat appointments",
      ]}
      benefits={[
        "Manage nail services, team schedules, customers, bookings, and payments from one place",
        "Customers can explore your work and book directly with your business",
        "Customer profiles and appointment history make repeat bookings easier to manage",
        "Clear descriptions and durations help clients choose the right service",
        "Team member-specific bookings keep the salon schedule balanced",
        "A gallery of your nail work helps new customers discover your style",
        "Deposits and online payments make checkout simple and dependable",
        "Revenue by service and team member stays clear in the business dashboard",
      ]}
      relatedSolutions={[
        { label: "Beauty Salons", to: "/solutions/beauty-salon" },
        { label: "Lash & Brow", to: "/solutions/lash-brow" },
        { label: "Waxing", to: "/solutions/waxing" },
        { label: "Freelancers", to: "/solutions/freelancers" },
      ]}
    />
  );
}