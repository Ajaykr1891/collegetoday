/** Placeholder for a fact we do not have. We never fill gaps with guesses. */
export function NotProvided({ children = "Not provided yet" }: { children?: React.ReactNode }) {
  return <span className="text-navy-500">{children}</span>;
}
