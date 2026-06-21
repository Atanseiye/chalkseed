import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "light" | "outline";
  icon?: ReactNode;
  className?: string;
};

const variants = {
  primary:
    "bg-coral text-white hover:bg-[#cf5d43] focus-visible:outline-coral",
  secondary:
    "bg-lagoon text-white hover:bg-[#0f6a70] focus-visible:outline-lagoon",
  light:
    "bg-white text-ink hover:bg-skywash focus-visible:outline-white",
  outline:
    "border border-ink/20 bg-white/80 text-ink hover:border-lagoon hover:text-lagoon focus-visible:outline-lagoon"
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  className = ""
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-bold transition ${variants[variant]} ${className}`}
    >
      {icon}
      <span>{children}</span>
    </Link>
  );
}
