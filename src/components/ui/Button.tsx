import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";
import { ArrowUpRight } from "lucide-react";

type Variant = "primary" | "ice" | "outline-light" | "outline-dark" | "whatsapp";

const base =
  "group inline-flex items-center justify-between gap-3 rounded-full py-2 pr-2 pl-6 text-[15px] font-semibold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-windstorm disabled:opacity-60";

const variants: Record<Variant, { btn: string; dot: string }> = {
  // Deep Ocean
  primary: { btn: "bg-ocean text-white hover:bg-windstorm", dot: "bg-white text-ocean" },
  // Melting Ice
  ice: { btn: "bg-ice text-ocean hover:bg-white", dot: "bg-ocean text-white" },
  "outline-light": {
    btn: "border border-white/40 text-white hover:bg-white hover:text-pine",
    dot: "bg-white/15 text-white group-hover:bg-ocean",
  },
  // WhatsApp green, for chat buttons
  whatsapp: { btn: "bg-[#128C4B] text-white hover:bg-[#0E7A40]", dot: "bg-white text-[#128C4B]" },
  "outline-dark": {
    btn: "border border-pine/20 text-pine hover:border-ocean hover:bg-ocean hover:text-white",
    dot: "bg-ocean text-white group-hover:bg-white group-hover:text-ocean",
  },
};

function Inner({ children, variant }: { children: React.ReactNode; variant: Variant }) {
  return (
    <>
      <span>{children}</span>
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-full transition-all duration-300 ${variants[variant].dot}`}
      >
        <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:rotate-45" />
      </span>
    </>
  );
}

export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant }) {
  return (
    <a className={`${base} ${variants[variant].btn} ${className}`} {...props}>
      <Inner variant={variant}>{children}</Inner>
    </a>
  );
}

export default function Button({
  variant = "primary",
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button className={`${base} ${variants[variant].btn} ${className}`} {...props}>
      <Inner variant={variant}>{children}</Inner>
    </button>
  );
}
