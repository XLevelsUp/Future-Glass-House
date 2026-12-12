import { siteConfig } from "@/data/site";

/** Opens a WhatsApp chat with the business, with a message already typed in. */
export function whatsappLink(message = whatsappMessages.general): string {
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const whatsappMessages = {
  general: "Hi Future Glass House, I'd like a quote for my project.",
  forItem: (item: string) => `Hi Future Glass House, I'd like a quote for ${item}.`,
};

/** Shared props for links that open WhatsApp in a new tab. */
export const external = { target: "_blank", rel: "noopener noreferrer" } as const;
