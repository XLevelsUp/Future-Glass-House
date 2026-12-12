// One source of truth for page width, vertical rhythm and heading style (mobile-first).
// Strict spacing: every section has exactly the same top/bottom padding, and every
// section header sits exactly the same distance above its content.

export const containerClass = "mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12";
export const sectionSpacing = "py-16 sm:py-20 lg:py-24";
/** Gap between a section's header (label + heading + intro) and its content. */
export const headerGap = "mt-10 sm:mt-12";
export const headingClass = "text-3xl leading-tight font-bold tracking-tight text-pine sm:text-4xl lg:text-5xl";
export const leadClass = "text-base leading-relaxed text-pine/75 sm:text-lg";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`${containerClass} ${className}`}>{children}</div>;
}

export default function Section({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return <section id={id} className={`relative ${sectionSpacing} ${className}`}>{children}</section>;
}
