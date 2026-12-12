import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { external, whatsappLink } from "@/lib/whatsapp";

// Floating "Chat on WhatsApp" button, bottom-right on every screen (no animation).
// Sits below the header (z-50) and the mobile menu (z-40) so it never covers them.
export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      {...external}
      aria-label="Chat with Future Glass House on WhatsApp"
      title="Get a quote on WhatsApp"
      className="fixed right-4 bottom-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocean sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon size={30} />
    </a>
  );
}
