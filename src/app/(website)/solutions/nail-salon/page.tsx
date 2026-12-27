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
      heroIntro="Fyncho gives nail salons professional business software, online booking, and the tools to manage services, team schedules, customers, and appointments — all in one place, with clear service durations and individual team availability."
      heroImage="/assets/admin-website/nail-salon-banner.png"
      heroImageAlt="Nail professional working at a modern nail studio"
      challenges={[
        {
          title: "Busy appointment schedules",
          description:
            "Nail salons often manage many appointments throughout the day. Keeping services, durations, team availability, and bookings organized can become difficult to manage manually.",
        },
        {
          title: "Managing different services",
          description:
            "Manicures, pedicures, gel services, extensions, and nail art can all have different durations and pricing. Keeping the service menu organized helps create a smoother booking experience.",
        },
        {
          title: "Presenting your work",
          description:
            "Nail services are highly visual. New customers often want to see your work before booking, making a professional business gallery an important part of your online presence.",
        },
        {
          title: "Repeat customer bookings",
          description:
            "Regular customers often return for their favourite services and team members. Keeping customer profiles and appointment history organized makes repeat bookings easier to manage.",
        },
        {
          title: "Team member-specific bookings",
          description:
            "Customers often prefer a particular nail technician. Coordinating bookings with individual team availability keeps the schedule balanced.",
        },
        {
          title: "Deposits and online payments",
          description:
            "Accepting deposits and online payments at checkout reduces time at the desk and keeps checkout simple and dependable for every customer.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Online booking",
          description:
            "Customers can explore your services and book directly with your nail salon, making it easy to schedule appointments whenever they need to.",
        },
        {
          title: "Service management",
          description:
            "Define your nail services with clear descriptions, durations, and pricing so customers know what they are booking. A clear menu removes guesswork before they commit.",
        },
        {
          title: "Team management",
          description:
            "Manage your nail technicians, their availability, schedules, and services in one place. Keeping everything coordinated avoids double-bookings.",
        },
        {
          title: "Gallery",
          description:
            "Showcase your nail work through your business gallery so potential customers can explore your services and see your work before booking.",
        },
        {
          title: "Customer management",
          description:
            "Keep customer profiles and appointment history organized in one place. Your team can see each customer's nail history for a consistent manicure and pedicure experience.",
        },
        {
          title: "Payments",
          description:
            "Accept deposits and online payments at checkout. Track revenue by nail service, technician, and time period from the business dashboard.",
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
        "Clear descriptions and durations help customers choose the right service",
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
