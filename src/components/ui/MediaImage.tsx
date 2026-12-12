import Image from "next/image";
import { ImageIcon } from "lucide-react";

// Shows a photo, or a tidy branded placeholder when the photo hasn't been supplied yet.
export default function MediaImage({
  src,
  alt,
  sizes,
  className = "",
  label,
}: {
  src?: string;
  alt: string;
  sizes: string;
  className?: string;
  label?: string;
}) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-ice via-avalanche to-frost text-ocean/60"
        >
          <ImageIcon size={28} strokeWidth={1.5} />
          <span className="text-xs font-semibold">Photo coming soon</span>
        </div>
      )}
      {label && (
        <span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-pine backdrop-blur sm:bottom-4 sm:left-4 sm:text-sm">
          {label}
        </span>
      )}
    </div>
  );
}
