import type { Metadata } from "next";

import { SolutionPageTemplate } from "@/components/admin/admin-website/solution-page-template";

const TITLE = "Wellness Center Management & Booking Software | Fyncho";

const DESCRIPTION =
  "Fyncho helps wellness centers manage online bookings, services, team schedules, customers, memberships and payments — all from one platform.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function WellnessPage() {
  return (
    <SolutionPageTemplate
      eyebrow="Wellness Centers"
      heroTitle={
        <>Wellness center management designed for a smooth customer experience.</>
      }
      heroIntro="Fyncho gives wellness centers professional business software, online booking, and the tools to manage services, team schedules, customers, memberships, and payments — all in one place, with clear session lengths, multi-practitioner availability, and memberships that support ongoing visits."
      heroImage="/assets/admin-website/wellness-banner.png"
      heroImageAlt="Wellness center with calm treatment space and natural light"
      challenges={[
        {
          title: "Coordinating different disciplines",
          description:
            "Therapists, nutritionists, and mindfulness practitioners each keep their own hours and service types, making one shared schedule essential.",
        },
        {
          title: "Explaining diverse services",
          description:
            "Consultations, sessions, and classes vary in length and format, so clients need clear details before choosing what to book. Vague descriptions make it harder for newcomers to pick the right starting point.",
        },
        {
          title: "Supporting ongoing programmes",
          description:
            "Wellness visits often form part of a longer plan, and keeping memberships, sessions, and visit history connected takes more than a diary. Missing that context makes it harder to guide a customer's progress.",
        },
        {
          title: "Encouraging regular engagement",
          description:
            "Consistency matters for wellness outcomes, yet manual follow-up makes it hard to bring clients back at the right interval. Reminders and membership plans help turn a first visit into an ongoing routine.",
        },
        {
          title: "Presenting a trustworthy presence",
          description:
            "Customers research a center's services and practitioners before booking, so a clear, professional online presence helps build confidence. Clear information makes the first step feel welcoming.",
        },
        {
          title: "Keeping group and one-to-one bookings separate",
          description:
            "Classes, workshops, and private sessions often follow different capacity rules, and mixing them in one diary makes availability hard to communicate clearly.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Online booking",
          description:
            "Customers explore your disciplines and reserve a suitable session directly, without calling to check who is available. Bookings reflect each practitioner's real hours and services.",
        },
        {
          title: "Service management",
          description:
            "Define each consultation, therapy, and class with descriptions, durations, and pricing so the programme is easy to navigate. Clients can compare options and choose what fits their goals.",
        },
        {
          title: "Team management",
          description:
            "Manage every practitioner's availability, services, and schedule in one place to keep multi-discipline bookings accurate. Coordinators can see at a glance who is free for each type of session.",
        },
        {
          title: "Memberships & loyalty",
          description:
            "Offer memberships and loyalty programs that support regular attendance and keep benefits attached to each customer profile. Your team can see a customer's plan whenever they book or check in.",
        },
        {
          title: "Customer management",
          description:
            "Keep profiles and appointment history together so your team can follow each customer's progress across visits. Previous consultations and session notes stay connected to future bookings.",
        },
        {
          title: "Payments & reporting",
          description:
            "Collect online payments at checkout and follow revenue by discipline, practitioner, and time period from the dashboard. That gives you a clear view of which programmes clients return for.",
        },
      ]}
      useCases={[
        "Holistic therapy appointments",
        "Nutritional consultation bookings",
        "Naturopathy and wellness sessions",
        "Meditation and mindfulness sessions",
        "Massage and relaxation services",
        "Multi-team-member scheduling",
        "Online booking and repeat appointments",
        "Wellness memberships",
      ]}
      benefits={[
        "Customers can explore your services and book directly with your wellness center",
        "Manage services, team schedules, customers, bookings, memberships, and payments from one place",
        "Customer profiles and appointment history help your team provide a consistent experience",
        "Clear descriptions, durations, and pricing make every discipline easy to book",
        "Memberships and loyalty programs encourage regular, lasting relationships",
        "Multi-practitioner availability stays coordinated across different wellness services",
        "Deposits and online payments make appointment confirmations and checkout simpler",
        "Revenue by service and team member stays visible in the business dashboard",
      ]}
      relatedSolutions={[
        { label: "Spa", to: "/solutions/spa" },
        { label: "Massage Therapy", to: "/solutions/massage-therapy" },
        { label: "Skin Care", to: "/solutions/skincare" },
      ]}
    />
  );
}