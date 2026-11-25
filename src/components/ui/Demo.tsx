import { Alert } from "./Alert";

/** Small "DEMO" pill. Put it next to any figure or record that is sample data. */
export function DemoBadge({ className }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-saffron-100 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-saffron-700 ${className ?? ""}`}
    >
      Demo
    </span>
  );
}

/**
 * Banner for screens that use sample data. Wording is deliberate: it says the
 * data is sample and that nothing is saved, so nobody mistakes a demo
 * interaction for a real integration.
 */
export function DemoNotice({ children }: { children?: React.ReactNode }) {
  return (
    <Alert variant="demo" title="Demo screen">
      {children ?? "This screen uses sample data. Changes you make here are not saved and nothing is sent anywhere."}
    </Alert>
  );
}
