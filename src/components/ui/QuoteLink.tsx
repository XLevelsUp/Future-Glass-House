import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { external, whatsappLink, whatsappMessages } from "@/lib/whatsapp";

// Small "Get a quote" link that opens WhatsApp with the item already named in the message.
export default function QuoteLink({ item, className = "" }: { item: string; className?: string }) {
  return (
    <a
      href={whatsappLink(whatsappMessages.forItem(item))}
      {...external}
      className={`mt-6 inline-flex items-center gap-2 rounded-full border border-[#128C4B]/30 bg-white px-4 py-2 text-sm font-semibold text-[#128C4B] transition-colors hover:bg-[#128C4B] hover:text-white ${className}`}
    >
      <WhatsAppIcon size={16} />
      Get a quote on WhatsApp
    </a>
  );
}
