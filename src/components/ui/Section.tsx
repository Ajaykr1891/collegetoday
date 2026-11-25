import clsx from "clsx";
import { Container } from "./Container";

export function Section({
  id,
  tone = "white",
  className,
  children,
}: {
  id?: string;
  tone?: "white" | "soft" | "blue" | "navy";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={clsx(
        "py-20 sm:py-28",
        tone === "soft" && "bg-navy-50",
        tone === "blue" && "bg-navy-100/60",
        tone === "navy" && "bg-navy-900 text-white",
        className,
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}
