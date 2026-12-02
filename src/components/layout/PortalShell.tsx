"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import {
  Bell, BookOpen, Building2, Megaphone, Tag, CalendarDays, ChartColumn, ClipboardList, Columns3, FileText, Globe,
  GraduationCap, Handshake, Heart, LayoutDashboard, LogOut, Menu, MessageSquare, Settings, ShieldCheck,
  Upload, User, Users, Wallet, X, type LucideIcon,
} from "lucide-react";
import { Logo } from "./Logo";
import { DemoNotice } from "@/components/ui/Demo";

// Icons are referenced by NAME so server-rendered layouts can pass them to this
// client component (React cannot send component functions across that boundary).
const icons = {
  dashboard: LayoutDashboard, users: Users, user: User, graduation: GraduationCap, building: Building2,
  book: BookOpen, file: FileText, calendar: CalendarDays, bell: Bell, settings: Settings, chart: ChartColumn,
  wallet: Wallet, handshake: Handshake, kanban: Columns3, shield: ShieldCheck, globe: Globe,
  clipboard: ClipboardList, heart: Heart, upload: Upload, message: MessageSquare, megaphone: Megaphone, tag: Tag,
} satisfies Record<string, LucideIcon>;

export type NavIconName = keyof typeof icons;

export interface PortalNavItem {
  label: string;
  href: string;
  icon?: NavIconName;
}

export interface PortalNavGroup {
  heading?: string;
  items: PortalNavItem[];
}

export interface PortalUser {
  name: string;
  role: string;
}

/**
 * Dashboard frame for the admin CRM and the student portal:
 * navy sidebar (becomes a slide-in menu on phones), top bar with notifications
 * and profile, and a standing DEMO notice. Authentication is added in a later phase.
 */
export function PortalShell({
  title,
  groups,
  user,
  notificationsHref,
  homeHref,
  loginHref,
  bellIndicator,
  children,
}: {
  title: string;
  groups: PortalNavGroup[];
  user: PortalUser;
  notificationsHref: string;
  homeHref: string;
  /** Where the person lands after signing out. */
  loginHref: string;
  /** Optional marker drawn on the bell (for example an unread dot). Nothing is drawn if omitted. */
  bellIndicator?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const closeMenu = () => setOpen(false);

  // Give focus back to the menu button once the drawer has closed. Doing it in an
  // effect (not right after setOpen) matters: the page is still locked until React re-renders.
  const wasOpen = useRef(false);
  useEffect(() => {
    if (wasOpen.current && !open) menuBtnRef.current?.focus();
    wasOpen.current = open;
  }, [open]);

  // Close the mobile menu after navigating; allow Esc; lock page scroll while open.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeMenu();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const [signingOut, setSigningOut] = useState(false);
  async function signOut() {
    setSigningOut(true);
    // Ask the server to end the session first; a full page load then shows the login screen.
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => undefined);
    window.location.assign(loginHref);
  }

  const isActive = (href: string) =>
    pathname === href || (href !== homeHref && pathname.startsWith(`${href}/`));

  const initials = user.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  const sidebar = (
    <div className="flex h-full flex-col bg-navy-900 text-white">
      <div className="flex h-16 shrink-0 items-center justify-between px-5">
        <Logo light />
      </div>
      <p className="px-5 pb-2 pt-3 text-[10px] font-bold uppercase tracking-[0.25em] text-saffron-400">{title}</p>
      <nav aria-label={`${title} navigation`} className="flex-1 overflow-y-auto px-3 pb-6">
        {groups.map((g, gi) => (
          <div key={g.heading ?? gi} className={gi > 0 ? "mt-5" : undefined}>
            {g.heading && <p className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-widest text-navy-300">{g.heading}</p>}
            <ul className="space-y-0.5">
              {g.items.map((item) => {
                const Icon = item.icon ? icons[item.icon] : null;
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={clsx(
                        "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition",
                        active ? "bg-white/12 text-white" : "text-navy-200 hover:bg-white/8 hover:text-white",
                      )}
                    >
                      {Icon && <Icon className={clsx("h-[18px] w-[18px]", active && "text-saffron-400")} aria-hidden />}
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <div className="border-t border-white/10 p-4">
        <Link href="/" className="block rounded-xl px-3 py-2 text-sm font-semibold text-navy-200 transition hover:bg-white/8 hover:text-white">
          ← Back to website
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-navy-50 lg:pl-64">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 lg:block">{sidebar}</aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label={`${title} menu`}>
          <button type="button" aria-label="Close menu" tabIndex={-1} className="absolute inset-0 bg-navy-950/60" onClick={closeMenu} />
          <div className="relative h-full w-72 max-w-[85%]">
            {sidebar}
            <button ref={closeRef} type="button" onClick={closeMenu} aria-label="Close menu" className="absolute right-3 top-3.5 rounded-full p-2 text-white hover:bg-white/10">
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
        </div>
      )}

      <div className="flex min-h-screen flex-col" inert={open || undefined}>
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-navy-100 bg-white/90 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button ref={menuBtnRef} type="button" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open} className="rounded-full p-2 text-navy-900 hover:bg-navy-50 lg:hidden">
              <Menu className="h-6 w-6" aria-hidden />
            </button>
            <span className="font-display text-lg text-navy-900">{title}</span>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <Link href={notificationsHref} aria-label="Notifications" className="relative rounded-full p-3 text-navy-700 transition hover:bg-navy-50">
              <Bell className="h-5 w-5" aria-hidden />
              {bellIndicator}
            </Link>
            <div className="flex items-center gap-3 rounded-full bg-navy-50 py-1.5 pl-1.5 pr-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white" aria-hidden>{initials}</span>
              <span className="hidden leading-tight sm:block">
                <span className="block text-sm font-bold text-navy-900">{user.name}</span>
                <span className="block text-[11px] text-navy-600">{user.role}</span>
              </span>
            </div>
            <button
              type="button"
              onClick={signOut}
              disabled={signingOut}
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-navy-700 transition hover:bg-navy-50 disabled:opacity-60"
            >
              <LogOut className="h-5 w-5" aria-hidden />
              <span className="hidden sm:inline">{signingOut ? "Signing out…" : "Sign out"}</span>
              <span className="sr-only sm:hidden">Sign out</span>
            </button>
          </div>
        </header>
        <main id="main" tabIndex={-1} className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 outline-none sm:px-6 sm:py-8">
          <div className="mb-6"><DemoNotice /></div>
          {children}
        </main>
      </div>
    </div>
  );
}
