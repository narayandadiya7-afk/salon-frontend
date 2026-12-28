import type { Metadata } from "next";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import {
  SiteShell,
  PageHero,
} from "@/components/admin/admin-website/site-shell";
import { ClosingCta } from "@/components/admin/admin-website/marketing-sections";
import { ContactForm } from "./contact-form";
import { CONTACT, toTelHref, toWhatsAppHref } from "@/utils/constants";

const TITLE = "Contact Fyncho — Talk to the Fyncho Team";

const DESCRIPTION =
  "Get in touch with Fyncho about your service business, business software, bookings, payments, or getting started. Call, message, or email the team.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, type: "website" },
  twitter: { card: "summary_large_image" },
};

const WHATSAPP_MESSAGE = "Hello Fyncho, I would like to know more.";

const contactBanner = {
  src: "/assets/admin-website/contact-banner.png",
  generated: true,
  alt: "Professional service business preparing for a customer appointment",
  prompt:
    "A premium editorial hero photograph of a refined service business reception in warm cream and brass, a woman owner and a male team member welcoming a customer with a friendly, helpful conversation at the desk, a tablet and notebook nearby, soft natural window light, potted greenery, calm professional hospitality mood, shallow depth of field, generous negative space on the left for headline text, high-end architectural photography, 16:9 aspect ratio, no text overlays.",
} as const;

/**
 * The two primary ways a visitor can reach the team directly.
 */
const primaryChannels = [
  {
    icon: Phone,
    label: "Call us",
    value: CONTACT.phone,
    href: CONTACT.phone ? toTelHref(CONTACT.phone) : null,
    action: "Tap to call",
  },
  {
    icon: Mail,
    label: "Email us",
    value: CONTACT.email,
    href: CONTACT.email ? `mailto:${CONTACT.email}` : null,
    action: "Write to us",
  },
].filter((channel) => Boolean(channel.value && channel.href));

/**
 * Additional contact information.
 * Omitted entirely unless a real value is configured.
 */
const otherChannels = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: CONTACT.whatsapp,
    href: CONTACT.whatsapp
      ? toWhatsAppHref(CONTACT.whatsapp, WHATSAPP_MESSAGE)
      : null,
    note: "Send a quick message without filling in a form.",
  },
  {
    icon: MapPin,
    label: "Office",
    value: CONTACT.addressLines.join(", "),
    href: null,
    note: "Visits by appointment.",
  },
  {
    icon: Clock,
    label: "Hours",
    value: CONTACT.hours,
    href: null,
    note: "Our usual business hours.",
  },
].filter((channel) => Boolean(channel.value));

/**
 * What happens after an enquiry is submitted.
 */
const expectations = [
  {
    n: "01",
    title: "You reach out",
    detail:
      "Use the form, phone number, email, or WhatsApp — whichever is easiest for you. Share as much or as little detail as you like, and no account is needed to get started.",
    icon: MessageCircle,
  },
  {
    n: "02",
    title: "We review your enquiry",
    detail:
      "Your message is reviewed by someone on the Fyncho team so we can understand your business, your question, and what kind of support or information will be most useful.",
    icon: Clock,
  },
  {
    n: "03",
    title: "We get back to you",
    detail: CONTACT.responseTime
      ? `${CONTACT.responseTime} We reply by email or phone, whichever you prefer, with a clear answer, helpful guidance, and the right next steps for your business.`
      : "We reply by email or phone, whichever you prefer, with a clear answer, helpful guidance, and the right next steps for getting started or moving forward with your business.",
    icon: Mail,
  },
];

/** Plain section heading matching the other marketing pages. */
function SectionIntro({
  eyebrow,
  title,
  description,
  className = "min-[1201px]:max-w-2xl",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <span className="rule-brass mb-5" />
      <p className="eyebrow">{eyebrow}</p>

      <h2 className="mt-4 text-3xl leading-[1.14] sm:text-[2.5rem]">{title}</h2>

      {description && (
        <p className="mt-4 text-wrap leading-relaxed text-muted-foreground min-[1201px]:text-pretty">
          {description}
        </p>
      )}
    </div>
  );
}

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Contact"
        topRight="We are here to help"
        kicker="Talk to the Fyncho team"
        title={
          <>
            Let&apos;s talk about{" "}
            <em className="italic text-brass">your business.</em>
          </>
        }
        intro="Have a question about Fyncho, getting started, bookings, payments, or managing your business day to day? Send us a message, give us a call, or reach out directly — our team will help you understand how Fyncho can fit your business and guide you to the right next step."
        image={contactBanner.src}
        imageAlt={contactBanner.alt}
        imagePrompt={contactBanner.generated ? undefined : contactBanner.prompt}
        secondaryCta={{ label: "Explore all features", to: "/features" }}
        panel={{
          title: "Ways to reach us",
          badge: "We reply",
          items: [
            { icon: Mail, label: "Email us" },
            { icon: Phone, label: "Call us" },
            { icon: MessageCircle, label: "Message us" },
            { icon: Clock, label: "Quick reply" },
          ],
          link: { label: "Explore features", to: "/features" },
        }}
        meta={[
          { label: "Questions", value: "About Fyncho or getting started" },
          { label: "Response", value: "By email or phone" },
          { label: "Next step", value: "Start with a free account" },
        ]}
      />

      {/* ── CONTACT FORM + DIRECT CONTACT ─────────────────────────────── */}
      <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="grid gap-8 min-[1201px]:grid-cols-12 min-[1201px]:gap-10">
          <div className="scroll-reveal min-[1201px]:col-span-7">
            <ContactForm />
          </div>

          <div className="scroll-reveal min-[1201px]:col-span-5">
            <div className="min-[1201px]:sticky min-[1201px]:top-20">
              <div className="closing-glow relative overflow-hidden rounded-xl bg-primary p-6 text-primary-foreground shadow-lift ring-1 ring-brass/30 sm:p-7">
                <p className="eyebrow text-brass">Reach us directly</p>

                <p className="mt-3 max-w-[38ch] text-sm leading-relaxed text-primary-foreground/70">
                  Choose the way that works best for you. All enquiries reach
                  the Fyncho team.
                </p>

                {primaryChannels.length > 0 && (
                  <div className="mt-6 divide-y divide-primary-foreground/15 border-y border-primary-foreground/15">
                    {primaryChannels.map((channel) => {
                      const Icon = channel.icon;

                      return (
                        <a
                          key={channel.label}
                          href={channel.href!}
                          className="group flex items-center gap-4 py-5 transition-colors hover:bg-primary-foreground/5 focus-visible:outline-none focus-visible:bg-primary-foreground/5"
                        >
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brass text-accent-foreground transition-transform duration-300 group-hover:scale-105">
                            <Icon aria-hidden="true" className="size-4" />
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="eyebrow text-brass">
                              {channel.label}
                            </span>

                            <span className="mt-1.5 block font-display text-lg leading-tight break-words sm:text-xl">
                              {channel.value}
                            </span>

                            <span className="mt-2 block text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground/55">
                              {channel.action}
                            </span>
                          </span>

                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-4 shrink-0 text-brass/60 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass"
                          />
                        </a>
                      );
                    })}
                  </div>
                )}

                {CONTACT.responseTime && (
                  <p className="mt-5 text-xs leading-relaxed text-primary-foreground/60">
                    {CONTACT.responseTime}
                  </p>
                )}
              </div>

              {otherChannels.length > 0 && (
                <ul className="mt-6 divide-y divide-line rounded-xl border border-line bg-surface">
                  {otherChannels.map((channel) => {
                    const Icon = channel.icon;

                    const content = (
                      <>
                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-background ring-1 ring-line">
                          <Icon
                            aria-hidden="true"
                            className="size-4 text-brass"
                          />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                            {channel.label}
                          </span>

                          <span className="mt-1 block break-words font-medium text-foreground">
                            {channel.value}
                          </span>

                          <span className="mt-1 block text-sm text-muted-foreground">
                            {channel.note}
                          </span>
                        </span>

                        {channel.href && (
                          <ArrowUpRight
                            aria-hidden="true"
                            className="size-4 shrink-0 text-brass/60 transition-colors group-hover:text-brass"
                          />
                        )}
                      </>
                    );

                    return (
                      <li key={channel.label}>
                        {channel.href ? (
                          <a
                            href={channel.href}
                            className="group flex items-start gap-4 px-5 py-5 transition-colors hover:bg-background focus-visible:outline-none focus-visible:bg-background"
                          >
                            {content}
                          </a>
                        ) : (
                          <div className="flex items-start gap-4 px-5 py-5">
                            {content}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT HAPPENS NEXT ────────────────────────────────────────── */}
      <section className="border-y border-line bg-surface py-12 sm:py-16 lg:py-20 xl:py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionIntro
            eyebrow="After you send it"
            title="You will hear back from the Fyncho team."
            description="We keep the process simple. Send your question, tell us a little about your business and what you need help with, and a member of the Fyncho team will get back to you with clear, relevant guidance — whether you are just getting started or already running your business."
            className="scroll-reveal min-[1201px]:max-w-2xl"
          />

          <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-5 wide:grid-cols-3">
            {expectations.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.n}
                  className="scroll-reveal group relative flex min-h-0 flex-col overflow-hidden rounded-xl border border-line bg-background p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-brass/40 hover:shadow-lift sm:min-h-64 sm:p-8"
                >
                  <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
                    <span className="flex size-11 items-center justify-center rounded-full border border-brass/30 bg-brass/10 text-brass transition-all duration-300 group-hover:border-brass group-hover:bg-brass group-hover:text-accent-foreground">
                      <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span className="font-mono text-xs tracking-[0.18em] text-muted-foreground/70">
                      {item.n}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-xl leading-tight sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {item.detail}
                  </p>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl border-b-4 border-brass [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-400 group-hover:[clip-path:inset(0)]"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ClosingCta
        title="Ready to get started?"
        description="Create your Fyncho business software, choose your unique business address, and start building a professional online presence where customers can discover your services and book with confidence."
        primary={{ label: "Get Your Business Software", to: "/register" }}
        secondary={{ label: "Explore all features", to: "/features" }}
      />
    </SiteShell>
  );
}
