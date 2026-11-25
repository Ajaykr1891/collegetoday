import clsx from "clsx";
import { AlertTriangle, CheckCircle2, FlaskConical, Info, XCircle } from "lucide-react";

type Variant = "info" | "success" | "warning" | "danger" | "demo";

const styles: Record<Variant, { box: string; icon: React.ComponentType<{ className?: string }> }> = {
  info: { box: "border-navy-200 bg-navy-50 text-navy-800", icon: Info },
  success: { box: "border-success-600/30 bg-success-50 text-success-700", icon: CheckCircle2 },
  warning: { box: "border-warning-600/30 bg-warning-50 text-warning-600", icon: AlertTriangle },
  danger: { box: "border-danger-600/30 bg-danger-50 text-danger-700", icon: XCircle },
  demo: { box: "border-saffron-300 bg-saffron-50 text-saffron-700", icon: FlaskConical },
};

/** Inline message. Errors use role="alert" so screen readers announce them. */
export function Alert({
  variant = "info",
  title,
  children,
  className,
}: {
  variant?: Variant;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { box, icon: Icon } = styles[variant];
  return (
    <div role={variant === "danger" ? "alert" : "note"} className={clsx("flex gap-3 rounded-2xl border p-4 text-sm", box, className)}>
      <Icon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
      <div className="min-w-0">
        {title && <p className="font-bold">{title}</p>}
        <div className={clsx(title && "mt-0.5", "leading-relaxed")}>{children}</div>
      </div>
    </div>
  );
}
