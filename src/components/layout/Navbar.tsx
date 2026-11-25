"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Clock, Mail, Menu, Phone, X } from "lucide-react";
import clsx from "clsx";
import { siteConfig } from "@/data/site";
import { isGroup, mainNav, type NavGroup } from "@/data/navigation";
import { Logo } from "./Logo";
import { Button } from "@/components/ui/Button";

export function Navbar({ solid: forceSolid = false }: { solid?: boolean }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState<string | null>(null); // open desktop dropdown
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation; lock body scroll while the mobile menu is open.
  useEffect(() => {
    setOpen(false);
    setMenu(null);
  }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Dropdowns: close on outside click and Escape.
  useEffect(() => {
    if (!menu) return;
    const onPointer = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setMenu(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const label = menu;
      setMenu(null);
      if (label) btnRefs.current[label]?.focus(); // hand focus back to the button that opened it
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  // While the full-screen mobile menu is open, the page behind it cannot be reached
  // by keyboard, and Escape closes the menu and returns focus to its button.
  useEffect(() => {
    if (!open) return;
    const behind = document.querySelectorAll("main, footer, [data-floating]");
    behind.forEach((el) => el.setAttribute("inert", ""));
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      behind.forEach((el) => el.removeAttribute("inert"));
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));
  const groupActive = (g: NavGroup) => g.children.some((c) => isActive(c.href));
  const solid = forceSolid || scrolled || open;

  const topClass = (active: boolean) =>
    clsx(
      "relative inline-flex items-center gap-1 px-3 py-2 text-sm font-semibold transition after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded-full after:bg-saffron-500 after:transition-transform",
      active ? "after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
      solid ? "text-navy-800 hover:text-navy-900" : "text-white/85 hover:text-white",
      active && (solid ? "text-navy-900" : "text-white"),
    );

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Utility bar (desktop only, collapses on scroll) */}
      <div className={clsx("hidden overflow-hidden bg-navy-950 text-xs text-navy-200 transition-all duration-300 lg:block", solid ? "max-h-0" : "max-h-10")}>
        <div className="mx-auto flex h-10 max-w-7xl items-center justify-between px-8">
          <p className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-saffron-400" aria-hidden />{siteConfig.hours}</p>
          <div className="flex items-center gap-6">
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-2 hover:text-white"><Mail className="h-3.5 w-3.5 text-saffron-400" aria-hidden />{siteConfig.email}</a>
            <a href={siteConfig.phoneHref} className="flex items-center gap-2 hover:text-white"><Phone className="h-3.5 w-3.5 text-saffron-400" aria-hidden />{siteConfig.phone}</a>
          </div>
        </div>
      </div>

      <div className={clsx("transition duration-300", solid ? "bg-white/95 shadow-card backdrop-blur" : "bg-transparent")}>
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo light={!solid} />

          <nav ref={navRef} aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
            {mainNav.map((entry) =>
              isGroup(entry) ? (
                <div key={entry.label} className="relative">
                  <button
                    ref={(el) => {
                      btnRefs.current[entry.label] = el;
                    }}
                    type="button"
                    aria-expanded={menu === entry.label}
                    aria-haspopup="true"
                    onClick={() => setMenu(menu === entry.label ? null : entry.label)}
                    className={topClass(groupActive(entry))}
                  >
                    {entry.label}
                    <ChevronDown className={clsx("h-4 w-4 transition-transform", menu === entry.label && "rotate-180")} aria-hidden />
                  </button>
                  {menu === entry.label && (
                    <ul className="absolute left-0 top-full z-50 mt-2 w-64 rounded-2xl border border-navy-100 bg-white p-2 shadow-lift">
                      {entry.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            aria-current={isActive(c.href) ? "page" : undefined}
                            className={clsx(
                              "block rounded-xl px-3 py-2.5 text-sm font-semibold transition hover:bg-navy-50",
                              isActive(c.href) ? "text-saffron-700" : "text-navy-800",
                            )}
                          >
                            {c.label}
                            {c.description && <span className="block text-xs font-normal text-navy-500">{c.description}</span>}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : (
                <Link key={entry.href} href={entry.href} aria-current={isActive(entry.href) ? "page" : undefined} className={topClass(isActive(entry.href))}>
                  {entry.label}
                </Link>
              ),
            )}
          </nav>

          <div className="hidden lg:block">
            <Button href="/contact#enquiry">
              Free Counselling <ArrowRight className="h-4 w-4 transition group-hover/btn:translate-x-1" aria-hidden />
            </Button>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className={clsx("rounded-lg p-2.5 lg:hidden", solid ? "text-navy-900" : "text-white")}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls={open ? "mobile-menu" : undefined}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div id="mobile-menu" className="h-[calc(100dvh-4.5rem)] overflow-y-auto bg-white px-4 pb-10 pt-2 lg:hidden">
            <nav aria-label="Mobile" className="flex flex-col">
              {mainNav.map((entry) =>
                isGroup(entry) ? (
                  <div key={entry.label} className="border-b border-navy-100">
                    <button
                      type="button"
                      aria-expanded={mobileGroup === entry.label}
                      onClick={() => setMobileGroup(mobileGroup === entry.label ? null : entry.label)}
                      className="flex w-full items-center justify-between py-4 font-display text-xl text-navy-900"
                    >
                      {entry.label}
                      <ChevronDown className={clsx("h-5 w-5 text-navy-500 transition-transform", mobileGroup === entry.label && "rotate-180")} aria-hidden />
                    </button>
                    {mobileGroup === entry.label && (
                      <ul className="pb-3">
                        {entry.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} aria-current={isActive(c.href) ? "page" : undefined} className={clsx("block rounded-xl px-3 py-2.5 text-base font-semibold", isActive(c.href) ? "text-saffron-700" : "text-navy-700")}>
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : (
                  <Link key={entry.href} href={entry.href} aria-current={isActive(entry.href) ? "page" : undefined} className={clsx("flex items-center justify-between border-b border-navy-100 py-4 font-display text-xl", isActive(entry.href) ? "text-saffron-700" : "text-navy-900")}>
                    {entry.label}
                    <ArrowRight className="h-5 w-5 text-navy-300" aria-hidden />
                  </Link>
                ),
              )}
            </nav>
            <div className="mt-6 flex flex-col gap-3">
              <Button href="/contact#enquiry" size="lg">Free Counselling</Button>
              <Button href={siteConfig.phoneHref} variant="ghost" size="lg" external>
                <Phone className="h-4 w-4" aria-hidden /> {siteConfig.phone}
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
