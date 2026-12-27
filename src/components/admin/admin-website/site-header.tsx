'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const nav = [
  { to: "/features", label: "Features" },
  { to: "/solutions", label: "Solutions" },
  { to: "/pricing", label: "Pricing" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/customers", label: "Stories" },
  { to: "/about", label: "About" },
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
      <header className="sticky top-0 left-0 right-0 z-50 h-16 border-b border-line bg-background shadow-card">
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
              <span className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">Fyncho</span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground md:inline">
                beauty &amp; wellness
              </span>
            </Link>
          </div>

          <nav className="hidden items-center gap-7 text-sm text-muted-foreground min-[1200px]:flex">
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
                    className={"transition-colors hover:text-foreground" + (isActive(pathname, item.to) ? " text-foreground" : "")}
                  >
                    {item.label}
                  </Link>

                  {solutionsOpen && (
                    <div
                      className="absolute left-1/2 top-full z-50 w-[580px] -translate-x-1/2 pt-3"
                      onMouseEnter={() => setSolutionsOpen(true)}
                    >
                      <div className="rounded-2xl border border-line bg-background p-6 shadow-lift">
                        <div className="grid grid-cols-3 gap-6">
                          {solutionsGroups.map((group) => (
                            <div key={group.title}>
                              <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-brass">
                                {group.title}
                              </p>
                              <ul className="space-y-1.5">
                                {group.links.map((link) => (
                                  <li key={link.to}>
                                    <Link
                                      href={link.to}
                                      className="block text-xs text-muted-foreground transition-colors hover:text-foreground"
                                      onClick={() => setSolutionsOpen(false)}
                                    >
                                      {link.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                        <div className="mt-5 border-t border-line pt-4">
                          <Link
                            href="/solutions"
                            className="group inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-brass-soft transition-colors hover:text-brass"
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
                  className={"transition-colors hover:text-foreground" + (isActive(pathname, item.to) ? " text-foreground" : "")}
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

      {/* Professional side drawer — slides in from the left */ }
      <div
        id="mobile-nav-overlay"
        className={
          "fixed top-16 left-0 bottom-0 z-50 flex flex-col overflow-hidden overscroll-contain bg-background border-r border-line shadow-card transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform w-[280px] sm:w-[320px] min-[1200px]:hidden " +
          (open ? "translate-x-0" : "-translate-x-full")
        }
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        aria-hidden={!open}
      >
        <nav
          className="flex min-h-0 flex-1 flex-col justify-start overflow-y-auto overscroll-contain py-6 sm:py-8"
          style={mobileNavInset === undefined ? undefined : { paddingInline: mobileNavInset }}
        >
          <ul className="flex flex-col gap-2 sm:gap-3">
            {nav.map((item, index) => {
              if (item.to === "/solutions") {
                return (
                  <li
                    key={item.to}
                    className={
                      "transition-all duration-600 ease-out " +
                      (open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0")
                    }
                    style={{ transitionDelay: open ? `${index * 60 + 80}ms` : "0ms" }}
                  >
                    <button
                      type="button"
                      onClick={() => setMobileSolutionsOpen((v) => !v)}
                      aria-expanded={mobileSolutionsOpen}
                      className="flex w-full items-center justify-between rounded-2xl py-2 text-left font-display text-2xl font-medium tracking-tight text-foreground transition-colors hover:text-brass sm:py-2.5 sm:text-3xl"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={"size-5 transition-transform duration-200 " + (mobileSolutionsOpen ? "rotate-180" : "")}
                      />
                    </button>

                    {mobileSolutionsOpen && (
                      <div className="mt-3 space-y-5 rounded-2xl bg-surface/70 p-5 sm:p-6">
                        {solutionsGroups.map((group) => (
                          <div key={group.title}>
                            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-brass">
                              {group.title}
                            </p>
                            <ul className="space-y-1.5">
                              {group.links.map((link) => (
                                <li key={link.to}>
                                  <Link
                                    href={link.to}
                                    onClick={() => setOpen(false)}
                                    className="block rounded-lg px-3 py-2 text-base text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
                                  >
                                    {link.label}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <Link
                          href="/solutions"
                          onClick={() => setOpen(false)}
                          className="group inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-brass-soft transition-colors hover:text-brass"
                        >
                          View all solutions
                          <span className="transition-transform duration-300 group-hover:translate-x-1">
                            &rarr;
                          </span>
                        </Link>
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li
                  key={item.to}
                  className={
                    "transition-all duration-600 ease-out " +
                    (open ? "translate-x-0 opacity-100" : "-translate-x-4 opacity-0")
                  }
                  style={{ transitionDelay: open ? `${index * 60 + 80}ms` : "0ms" }}
                >
                  <Link
                    href={item.to}
                    onClick={() => setOpen(false)}
                    className={
                      "block rounded-2xl py-2 font-display text-2xl font-medium tracking-tight transition-colors sm:py-2.5 sm:text-3xl " +
                      (isActive(pathname, item.to)
                        ? "text-brass"
                        : "text-foreground hover:text-brass")
                    }
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 flex-col gap-3 border-t border-line px-6 pt-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] min-[1200px]:hidden">
          {/* Below 640px the header CTA is hidden, so it lives here instead. */}
          <div className="flex flex-col gap-3 sm:hidden">
            <Link
              href="/register"
              onClick={() => setOpen(false)}
              className="block rounded-full bg-primary px-5 py-2.5 text-center text-sm font-semibold text-primary-foreground transition-all duration-300 hover:bg-brass-soft"
            >
              Get Your Business Software
            </Link>
          </div>
          <p className="mt-1 text-center font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground/60">
            Fyncho &middot; beauty &amp; wellness
          </p>
        </div>
      </div>
    </>
  );
}
