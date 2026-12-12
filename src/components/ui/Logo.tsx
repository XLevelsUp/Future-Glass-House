import Image from "next/image";

// "light" = white lettering for dark backgrounds (over the hero photo);
// "dark" = Black Pine lettering for light backgrounds.
export default function Logo({ tone = "dark", className = "" }: { tone?: "light" | "dark"; className?: string }) {
  return (
    <a href="#home" aria-label="Future Glass House — back to top" className={`relative inline-block ${className}`}>
      <Image
        src={tone === "light" ? "/images/logo-light.webp" : "/images/logo.webp"}
        alt="Future Glass House"
        width={316}
        height={42}
        priority
        className="h-8 w-auto md:h-9"
      />
    </a>
  );
}
