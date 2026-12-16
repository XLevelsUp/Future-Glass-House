import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import Eyebrow from "@/components/ui/Eyebrow";
import Reveal from "@/components/ui/Reveal";
import Section, { Container, headerGap, headingClass, leadClass } from "@/components/ui/Section";
import { ButtonLink } from "@/components/ui/Button";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { contact, fullAddress, services, siteConfig } from "@/data/site";
import { external, whatsappLink, whatsappMessages } from "@/lib/whatsapp";

// Tapping one opens WhatsApp with "I'd like a quote for <topic>" ready to send.
const quoteTopics = [...services.map((s) => s.title), "Toughened Glass", "Specialty Glass"];

export default function Contact() {
  // Embedded map: exact pin when coordinates are set, otherwise an address search.
  const { geo } = siteConfig;
  const mapQuery = geo ? `${geo.lat},${geo.lng}` : encodeURIComponent(fullAddress);
  const mapSrc = `https://www.google.com/maps?q=${mapQuery}&z=17&output=embed`;
  // Turn-by-turn directions to the exact pin (falls back to the listing if no coordinates).
  const directions = geo
    ? `https://www.google.com/maps/dir/?api=1&destination=${geo.lat},${geo.lng}`
    : siteConfig.mapsUrl;

  return (
    <Section id="contact" className="bg-mist">
      <Container>
        <Reveal className="max-w-3xl">
          <Eyebrow>Contact us</Eyebrow>
          <h2 className={`mt-5 ${headingClass}`}>
            {contact.title} <span className="text-windstorm">{contact.accent}</span>
          </h2>
          <p className={`mt-5 ${leadClass}`}>{contact.body}</p>
        </Reveal>

        <div className={`${headerGap} grid gap-6 lg:grid-cols-12 lg:gap-8`}>
          {/* details */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:content-start">
            <Reveal>
              <a
                href={`tel:${siteConfig.phoneE164}`}
                className="group flex h-full items-start gap-4 rounded-3xl bg-ocean p-6 text-white transition-colors hover:bg-windstorm sm:p-7"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                  <Phone size={20} />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ice">{contact.callLabel}</span>
                  <span className="mt-1 block text-2xl font-bold tracking-tight break-all sm:text-[1.7rem]">
                    {siteConfig.phone}
                  </span>
                </span>
                <ArrowUpRight className="ml-auto shrink-0 transition-transform duration-300 group-hover:rotate-45" size={20} />
              </a>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="flex h-full items-start gap-4 rounded-3xl bg-avalanche p-6 sm:p-7">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ocean text-white">
                  <MapPin size={20} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-windstorm">Visit us</p>
                  <address className="mt-1 text-base leading-relaxed font-medium text-pine not-italic">
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.line2}
                  </address>
                  <a
                    href={directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-ocean underline-offset-4 hover:underline"
                  >
                    Get directions <ArrowUpRight size={14} />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="sm:col-span-2 lg:col-span-1">
              {/* The whole map is a link: one click/tap opens the business in Google Maps
                  (the app on phones). The embed itself is a non-interactive preview. */}
              <a
                href={siteConfig.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Future Glass House in Google Maps"
                className="group relative block aspect-[16/10] overflow-hidden rounded-3xl border border-pine/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ocean"
              >
                <iframe
                  title="Future Glass House location on Google Maps"
                  src={mapSrc}
                  tabIndex={-1}
                  className="pointer-events-none absolute inset-0 h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ocean shadow-md transition-colors group-hover:bg-ocean group-hover:text-white">
                  <MapPin size={16} /> Open in Google Maps <ArrowUpRight size={14} />
                </span>
              </a>
            </Reveal>
          </div>

          {/* WhatsApp quick quote — first on phones */}
          <Reveal delay={0.1} className="order-first lg:order-none lg:col-span-7">
            <div className="h-full rounded-3xl bg-avalanche p-6 sm:p-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#25D366] text-white">
                <WhatsAppIcon size={28} />
              </span>
              <h3 className="mt-6 text-2xl font-bold text-pine sm:text-3xl">{contact.quoteTitle}</h3>
              <p className="mt-3 text-base leading-relaxed text-pine/75">{contact.quoteText}</p>

              <p className="mt-8 text-sm font-semibold text-pine">What do you need?</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {quoteTopics.map((topic) => (
                  <li key={topic}>
                    <a
                      href={whatsappLink(whatsappMessages.forItem(topic))}
                      {...external}
                      className="inline-flex items-center gap-1.5 rounded-full border border-pine/10 bg-white px-4 py-2 text-sm font-semibold text-ocean transition-colors hover:border-[#128C4B] hover:bg-[#128C4B] hover:text-white"
                    >
                      {topic}
                    </a>
                  </li>
                ))}
              </ul>

              <ButtonLink href={whatsappLink()} {...external} variant="whatsapp" className="mt-8">
                {contact.quoteButton}
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
