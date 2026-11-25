import clsx from "clsx";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  invert = false,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  invert?: boolean;
}) {
  return (
    <div className={clsx("max-w-3xl", align === "center" && "mx-auto text-center")}>
      {eyebrow && (
        <p
          className={clsx(
            "mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]",
            align === "center" && "justify-center",
            invert ? "text-saffron-400" : "text-saffron-700",
          )}
        >
          <span className="h-0.5 w-8 bg-saffron-500" aria-hidden />
          {eyebrow}
          {align === "center" && <span className="h-0.5 w-8 bg-saffron-500" aria-hidden />}
        </p>
      )}
      <h2
        className={clsx(
          "font-display text-balance text-3xl leading-[1.1] sm:text-4xl lg:text-5xl",
          invert ? "text-white" : "text-navy-900",
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={clsx("mt-5 text-pretty text-base leading-relaxed sm:text-lg", invert ? "text-navy-200" : "text-navy-700/80")}>
          {description}
        </p>
      )}
    </div>
  );
}
