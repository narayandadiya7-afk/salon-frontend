import type { Metadata } from "next";

import { SolutionPageTemplate } from "@/components/admin/admin-website/solution-page-template";

const TITLE = "Lash & Brow Studio Management & Booking Software | Fyncho";

const DESCRIPTION =
  "Fyncho helps lash and brow studios manage online bookings, team schedules, service durations, customers and payments — all from one platform.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function LashBrowPage() {
  return (
    <SolutionPageTemplate
      eyebrow="Lash & Brow Studios"
      heroTitle={
        <>Lash and brow studio management built around precision and repeat customers.</>
      }
      heroIntro="Fyncho gives lash and brow studios professional business software, online booking, and the tools to manage services, team schedules, customers, and appointments — all in one place, with precise treatment durations, fill-visit scheduling, and a gallery for your work."
      heroImage="/assets/admin-website/lash-brow-banner.png"
      heroImageAlt="Lash professional performing a lash extension treatment"
      challenges={[
        {
          title: "Timing fills and full sets",
          description:
            "A full lash set and a two-week fill take very different lengths of time, so inaccurate durations quickly disrupt the rest of the day. Accurate timing keeps every client booked with enough room for the work.",
        },
        {
          title: "Frequent repeat appointments",
          description:
            "Lash and brow clients book on a regular cycle, and relying on manual reminders makes it easy for maintenance visits to slip. Without a steady rhythm of fills, clients may leave it too late and book elsewhere.",
        },
        {
          title: "Matching clients to the right artist",
          description:
            "Customers often return to the same artist, so team availability and service skills need to stay aligned on the calendar. Showing who is free for each treatment avoids disappointing regular clients.",
        },
        {
          title: "Showing detail and precision",
          description:
            "Clients want to see examples of symmetry, curl, and brow shape before choosing a treatment, which a text list of services cannot show. A visual portfolio helps them choose the right style with confidence.",
        },
        {
          title: "Protecting booked slots",
          description:
            "Short, back-to-back appointments leave little room to absorb a no-show without affecting every client that follows. Deposits and reminders help keep those tightly packed slots filled.",
        },
        {
          title: "Keeping aesthetic work consistent",
          description:
            "Clients return for the same lash curl or brow shape, and without clear notes from previous visits, each artist may have to guess at the details they liked.",
        },
      ]}
      howFynchoHelps={[
        {
          title: "Online booking",
          description:
            "Customers pick their treatment, artist, and time online, with bookings appearing on your studio schedule straight away. They can book a fill or a new set without messaging the studio first.",
        },
        {
          title: "Service management",
          description:
            "Set exact durations and pricing for classic, hybrid, volume, lifts, tinting, and brow lamination so every slot is realistic. Clients see what each treatment involves before they choose a time.",
        },
        {
          title: "Team management",
          description:
            "Manage each artist's availability and assigned services in one place to keep concurrent appointments organized. The calendar reflects who is qualified and free for each lash or brow service.",
        },
        {
          title: "Customer management",
          description:
            "Keep profiles and visit history together so returning clients can book their usual set and artist with less back and forth. Notes on previous sets make each fill appointment easier to prepare for.",
        },
        {
          title: "Gallery",
          description:
            "Display finished sets and before-and-after work in your business gallery to help new customers choose with confidence. Prospective clients can browse styles before deciding which treatment to reserve.",
        },
        {
          title: "Deposits & reminders",
          description:
            "Collect deposits and send automatic reminders to keep fill appointments on time and reduce missed visits. That protects the short slots set aside for regular maintenance work.",
        },
      ]}
      useCases={[
        "Classic, hybrid, and volume lash extensions",
        "Lash lift and tint",
        "Lash fill appointments",
        "Brow lamination",
        "Brow tinting and shaping",
        "HD and combination brow treatments",
        "Lash and brow service scheduling",
        "Online booking and repeat appointments",
      ]}
      benefits={[
        "Manage lash and brow services, team schedules, customers, and bookings from one place",
        "Clear service durations help customers choose the right appointment",
        "Deposits and reminders help keep your schedule organized",
        "Customers can explore treatments and book online at their convenience",
        "A gallery of your work helps new clients book with confidence",
        "Team availability stays coordinated across fills and new sets",
        "Customer profiles and appointment history make repeat visits easier to manage",
        "Online payments and dashboard reporting keep revenue easy to follow",
      ]}
      relatedSolutions={[
        { label: "Beauty Salons", to: "/solutions/beauty-salon" },
        { label: "Nail Salons", to: "/solutions/nail-salon" },
        { label: "Makeup Artists", to: "/solutions/makeup-artist" },
        { label: "Freelancers", to: "/solutions/freelancers" },
      ]}
    />
  );
}