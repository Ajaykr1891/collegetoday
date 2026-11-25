import Link from "next/link";
import clsx from "clsx";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "whatsapp";
type Size = "md" | "lg";

const variants: Record<Variant, string> = {
  primary:
    "bg-saffron-500 text-navy-950 shadow-[0_10px_24px_-8px_rgba(255,138,36,0.7)] hover:bg-saffron-400 hover:shadow-[0_14px_30px_-8px_rgba(255,138,36,0.85)] hover:-translate-y-0.5",
  secondary: "bg-navy-900 text-white hover:bg-navy-700 hover:-translate-y-0.5",
  outline: "border border-white/35 text-white hover:border-white hover:bg-white/10",
  ghost: "border border-navy-900/15 text-navy-900 hover:border-navy-900 hover:bg-navy-900 hover:text-white",
  whatsapp: "bg-[#0f7a41] text-white hover:bg-[#0c6a38] hover:-translate-y-0.5",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-4 text-[15px]",
};

interface ButtonProps {
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
  external?: boolean;
  type?: "button" | "submit";
  /** id of a <form> to submit (lets a button outside the form, such as a modal footer, submit it). */
  form?: string;
  disabled?: boolean;
  onClick?: () => void;
}

export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  external,
  type = "button",
  form,
  disabled,
  onClick,
}: ButtonProps) {
  const classes = clsx(
    "group/btn inline-flex items-center justify-center gap-2 rounded-full font-bold transition duration-300 disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    sizes[size],
    className,
  );

  if (href) {
    return external ? (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ) : (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} form={form} className={classes} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
