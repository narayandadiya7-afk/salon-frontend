'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Sparkles,
  LayoutGrid,
  CreditCard,
  ListChecks,
  MessageSquareQuote,
  Info,
  Mail,
} from "lucide-react";

const navIcons: Record<string, typeof Sparkles> = {
  "/features": Sparkles,
  "/solutions": LayoutGrid,
  "/pricing": CreditCard,
  "/how-it-works": ListChecks,
  "/customers": MessageSquareQuote,
  "/about": Info,
  "/contact": Mail,
};

const nav = [
  { to: "/features", label: "Features" },
  { to: "/solutions", label: "Solutions" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/customers", label: "Stories" },
  { to: "/about", label: "About" },
  { to: "/pricing", label: "Pricing" },
  { to: "/contact", label: "Contact" },
] as const;

const solutionsGroups = [
  {
    title: "Salons & Studios",
    links: [
      { label: "Hair Salons", to: "/solutions/hair-salon" },
      { label: "Beauty Salons", to: "/solutions/beauty-salon" },
      { label: "Nail Salons", to: "/solutions/nail-salon" },
      { label: "Lash & Brow", to: "/solutions/lash-brow" },
      { label: "Makeup Artists", to: "/solutions/makeup-artist" },
      { label: "Bridal", to: "/solutions/bridal" },
    ],
  },
  {
    title: "Wellness, Skin & Body",
    links: [
      { label: "Spa", to: "/solutions/spa" },
      { label: "Massage Therapy", to: "/solutions/massage-therapy" },
      { label: "Wellness Centers", to: "/solutions/wellness" },
      { label: "Skin Care", to: "/solutions/skincare" },
      { label: "Waxing & Hair Removal", to: "/solutions/waxing" },
    ],
  },
  {
    title: "Grooming & Solo",
    links: [
      { label: "Barbershops", to: "/solutions/barbershop" },
      { label: "Freelancers", to: "/solutions/freelancers" },
    ],
  },
] as const;

function isActive(pathname: string, to: string) {
  if (to === "/") return pathname === "/";
  return pathname === to || pathname.startsWith(`${to}/`);
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const [mobileNavInset, setMobileNavInset] = useState<number>();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const updateMobileNavInset = () => {
      const button = menuButtonRef.current;
      if (!button) return;

      const { left } = button.getBoundingClientRect();
      setMobileNavInset(left);
    };

    updateMobileNavInset();
    window.addEventListener("resize", updateMobileNavInset);
    return () => window.removeEventListener("resize", updateMobileNavInset);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prevBody = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevBody;
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 left-0 right-0 z-50 h-16 border-b border-foreground/15 bg-surface">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              aria-controls="mobile-nav-overlay"
              onClick={() => setOpen((v) => !v)}
              className="flex size-8 items-center justify-center rounded-full ring-1 ring-line transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brass sm:size-9 min-[1200px]:hidden"
            >
              {open ? <X className="size-4 sm:size-4" /> : <Menu className="size-4 sm:size-4" />}
            </button>
            <Link href="/" className={"flex items-baseline gap-3" + (isActive(pathname, "/") ? " active" : "")}>
              <span className="font-display text-2xl font-semibold tracking-tight sm:text-[1.75rem]">Fyncho</span>
              <span className="hidden text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground md:inline">
                beauty &amp; wellness
              </span>
            </Link>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-foreground min-[1200px]:flex">
            {nav.map((item) =>
              item.to === "/solutions" ? (
                <div
                  key={item.to}
                  className="relative"
                  onMouseEnter={() => setSolutionsOpen(true)}
                  onMouseLeave={() => setSolutionsOpen(false)}
                >
                  <Link
                    href={item.to}
                    aria-current={isActive(pathname, item.to) ? "page" : undefined}
                    className={"transition-colors hover:text-brass" + (isActive(pathname, item.to) ? " font-semibold text-brass" : " text-foreground")}
                  >
                    {item.label}
                  </Link>

                  {solutionsOpen && (
                    <div
                      className="absolute left-1/2 top-full z-50 w-[680px] -translate-x-1/2 pt-3"
                      onMouseEnter={() => setSolutionsOpen(true)}
                    >
                      <div className="rounded-2xl border border-line bg-surface p-6 shadow-lift">
                        <div className="grid grid-cols-3 gap-7">
                          {solutionsGroups.map((group) => (
                            <div key={group.title}>
                              <p className="mb-3 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.16em] text-brass">
                                {group.title}
                              </p>
                              <ul className="-mx-2.5 space-y-0.5">
                                {group.links.map((link) => {
                                  const linkActive = isActive(pathname, link.to);
                                  return (
                                    <li key={link.to}>
                                      <Link
                                        href={link.to}
                                        aria-current={linkActive ? "page" : undefined}
                                        className={
                                          "block rounded-lg px-2.5 py-1.5 text-sm transition-colors " +
                                          (linkActive
                                            ? "bg-brass/10 font-medium text-brass"
                                            : "font-normal text-foreground/80 hover:bg-background hover:text-foreground")
                                        }
                                        onClick={() => setSolutionsOpen(false)}
                                      >
                                        {link.label}
                                      </Link>
                                    </li>
                                  );
                                })}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="mt-5 border-t border-line pt-4">
                          <Link
                            href="/solutions"
                            className="group inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-brass-soft transition-colors hover:text-brass"
                            onClick={() => setSolutionsOpen(false)}
                          >
                            View all solutions
                            <span className="transition-transform duration-300 group-hover:translate-x-1">
                              &rarr;
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.to}
                  href={item.to}
                  aria-current={isActive(pathname, item.to) ? "page" : undefined}
                  className={"transition-colors hover:text-brass" + (isActive(pathname, item.to) ? " font-semibold text-brass" : " text-foreground")}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/register"
              className={"hidden whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:-translate-y-0.5 hover:bg-brass-soft hover:shadow-card sm:inline-flex" + (isActive(pathname, "/register") ? " active" : "")}
            >
              Get Your Business Software
            </Link>
          </div>
        </div>
      </header>

      {/* Backdrop dims the page behind the mobile drawer */ } 
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 min-[1200px]:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Professional side drawer — slides in from the left */}
      <div
        id="mobile-nav-overlay"
        className={
          "fixed top-16 left-0 bottom-0 z-50 flex w-full flex-col overflow-hidden overscroll-contain bg-surface shadow-[12px_0_40px_-16px_rgb(17_19_24/0.22)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform min-[441px]:w-[300px] min-[441px]:border-r min-[441px]:border-line sm:w-[340px] min-[1200px]:hidden " +
          (open ? "translate-x-0" : "-translate-x-full")
        }
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!open}
      >
        <nav
          className="flex min-h-0 flex-1 flex-col justify-start overflow-y-auto overscroll-contain py-4"
          style={mobileNavInset === undefined ? { paddingInline: "1.25rem" } : { paddingInline: mobileNavInset }}
        >
          <ul className="-mx-2.5 flex flex-col gap-1">
            {nav.map((item, index) => {
              const Icon = navIcons[item.to] ?? Sparkles;
              const active = isActive(pathname, item.to);

              if (item.to === "/solutions") {
                return (
                  <li
                    key={item.to}
                    className={
                      "transition-all duration-300 ease-out " +
                      (open ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0")
                    }
                    style={{ transitionDelay: open ? `${index * 30 + 40}ms` : "0ms" }}
                  >
                    <button
                      type="button"
                      onClick={() => setMobileSolutionsOpen((v) => !v)}
                      aria-expanded={mobileSolutionsOpen}
                      className={
                        "group flex w-full items-center justify-between rounded-xl px-2.5 py-2.5 text-left text-[15px] font-medium transition-colors " +
                        (active
                          ? "bg-brass/10 text-brass"
                          : mobileSolutionsOpen
                            ? "bg-background text-foreground"
                            : "text-foreground/85 hover:bg-background hover:text-foreground")
                      }
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={
                            "flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors " +
                            (active
                              ? "border-brass/30 bg-surface text-brass"
                              : mobileSolutionsOpen
                                ? "border-brass/30 bg-brass/10 text-brass"
                                : "border-line bg-surface text-muted-foreground group-hover:text-foreground")
                          }
                        >
                          <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                        </span>
                        <span>{item.label}</span>
                      </span>
                      <ChevronDown
                        className={
                          "size-4 transition-transform duration-200 " +
                          (mobileSolutionsOpen ? "rotate-180 " : "") +
                          (active || mobileSolutionsOpen ? "text-brass" : "text-muted-foreground")
                        }
                      />
                    </button>

                    {mobileSolutionsOpen && (
                      <div className="mx-2.5 mt-2 space-y-4 rounded-xl border border-line bg-background/80 p-3.5">
                        {solutionsGroups.map((group, groupIndex) => (
                          <div
                            key={group.title}
                            className={groupIndex > 0 ? "border-t border-line pt-3.5" : ""}
                          >
                            <p className="mb-1.5 px-2.5 text-[10.5px] font-semibold uppercase tracking-[0.15em] text-brass">
                              {group.title}
                            </p>
                            <ul className="space-y-0.5">
                              {group.links.map((link) => {
                                const linkActive = isActive(pathname, link.to);
                                return (
                                  <li key={link.to}>
                                    <Link
                                      href={link.to}
                                      onClick={() => setOpen(false)}
                                      className={
                                        "block rounded-lg px-2.5 py-2 text-[13.5px] transition-colors " +
                                        (linkActive
                                          ? "bg-brass/10 font-medium text-brass"
                                          : "text-foreground/75 hover:bg-surface hover:text-foreground")
                                      }
                                    >
                                      {link.label}
                                    </Link>
                                  </li>
                                );
                              })}
                            </ul>
                          </div>
                        ))}
                        <div className="border-t border-line pt-3">
                          <Link
                            href="/solutions"
                            onClick={() => setOpen(false)}
                            className="group inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-surface px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-brass-soft ring-1 ring-line transition-colors hover:ring-brass/40 hover:text-brass"
                          >
                            <span>View all solutions</span>
                            <span
                              className="transition-transform duration-300 group-hover:translate-x-1"
                              aria-hidden="true"
                            >
                              &rarr;
                            </span>
                          </Link>
                        </div>
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li
                  key={item.to}
                  className={
                    "transition-all duration-300 ease-out " +
                    (open ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0")
                  }
                  style={{ transitionDelay: open ? `${index * 30 + 40}ms` : "0ms" }}
                >
                  <Link
                    href={item.to}
                    onClick={() => setOpen(false)}
                    className={
                      "group flex items-center gap-3 rounded-xl px-2.5 py-2.5 text-[15px] font-medium transition-colors " +
                      (active
                        ? "bg-brass/10 text-brass"
                        : "text-foreground/85 hover:bg-background hover:text-foreground")
                    }
                  >
                    <span
                      className={
                        "flex size-8 shrink-0 items-center justify-center rounded-lg border transition-colors " +
                        (active
                          ? "border-brass/30 bg-surface text-brass"
                          : "border-line bg-surface text-muted-foreground group-hover:text-foreground")
                      }
                    >
                      <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div
          className="flex shrink-0 flex-col gap-3 border-t border-line bg-background/60 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] min-[1200px]:hidden"
          style={mobileNavInset === undefined ? { paddingInline: "1.25rem" } : { paddingInline: mobileNavInset }}
        >
          {/* Below 640px the header CTA is hidden, so it lives here instead. */}
          <div className="flex flex-col gap-2 sm:hidden">
            <Link
              href="/register"
              onClick={() => setOpen(false)}
              className="block rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground transition-colors hover:bg-brass-soft"
            >
              Get Your Business Software
            </Link>
          </div>
          <p className="text-center text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Fyncho &middot; beauty &amp; wellness
          </p>
        </div>
      </div>
    </>
  );
}
