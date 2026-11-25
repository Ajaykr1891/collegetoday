import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Logo } from "./Logo";
import { DemoNotice } from "@/components/ui/Demo";

/**
 * Split-screen frame for sign-in style pages (student now, admin later).
 * Left: brand panel (hidden on phones). Right: the form. Every page that uses
 * it shows the demo notice, because no real sign-in exists yet.
 */
export function AuthShell({
  heading,
  points,
  children,
}: {
  heading: string;
  points: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <aside className="relative hidden overflow-hidden bg-navy-900 p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-navy-500/30 blur-3xl" />
        <Logo light />
        <div className="relative">
          <p className="font-display max-w-md text-balance text-4xl leading-tight">{heading}</p>
          <ul className="mt-8 space-y-4">
            {points.map((p) => (
              <li key={p} className="flex items-center gap-3 text-navy-100"><CheckCircle2 className="h-5 w-5 shrink-0 text-saffron-400" aria-hidden />{p}</li>
            ))}
          </ul>
        </div>
        <p className="relative text-sm text-navy-300">Your Dream College, Our Guidance!</p>
      </aside>

      <main id="main" tabIndex={-1} className="flex flex-col bg-navy-50 px-4 py-8 outline-none sm:px-8">
        <div className="mb-8 flex items-center justify-between lg:hidden">
          <Logo />
          <Link href="/" className="text-sm font-semibold text-navy-600 hover:text-navy-900">Back to site</Link>
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
          <div className="mb-6"><DemoNotice>No real sign-in exists yet. Please do not type your real password. Nothing you enter here is sent or saved.</DemoNotice></div>
          {children}
          <p className="mt-8 hidden text-center text-sm text-navy-500 lg:block"><Link href="/" className="font-semibold hover:text-navy-900">← Back to website</Link></p>
        </div>
      </main>
    </div>
  );
}
