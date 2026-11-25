import clsx from "clsx";

/** Generic white card. Use for dashboards, forms and lists. */
export function Card({
  className,
  children,
  hover = false,
}: {
  className?: string;
  children: React.ReactNode;
  hover?: boolean;
}) {
  return (
    <div
      className={clsx(
        "rounded-3xl bg-white p-6 shadow-card",
        hover && "transition duration-300 hover:-translate-y-1 hover:shadow-lift",
        className,
      )}
    >
      {children}
    </div>
  );
}
