import { MapPin, Phone } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { external, whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Section";
import { footer, navLinks, services, siteConfig } from "@/data/site";

export default function Footer() {
  return (
    <footer className="bg-avalanche text-pine">
      <Container className="pt-16 sm:pt-20">
        {/* phones: stacked · tablets: brand, then Explore + Visit side by side, then Services
            · desktop: one row of four columns, no empty gaps */}
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-3">
            <Logo />
            <p className="mt-6 max-w-sm text-base leading-relaxed text-pine/75">
              {footer.blurb}
            </p>
            <ButtonLink href={whatsappLink()} {...external} className="mt-6">
              Start a project
            </ButtonLink>
          </div>

          <FooterCol title="Explore" className="lg:col-span-2">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-ocean">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#why-us" className="hover:text-ocean">
                Why Choose Us
              </a>
            </li>
          </FooterCol>

          <FooterCol
            title="Services"
            className="sm:order-last sm:col-span-2 lg:order-none lg:col-span-4"
            listClassName="columns-2 gap-x-6 [&>li]:mb-3 [&>li]:break-inside-avoid"
          >
            {services.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="hover:text-ocean">
                  {s.title}
                </a>
              </li>
            ))}
            <li>
              <a href="#toughened-glass" className="hover:text-ocean">
                Toughened Glass
              </a>
            </li>
            <li>
              <a href="#glass-specifications" className="hover:text-ocean">
                Glass Specifications
              </a>
            </li>
          </FooterCol>

          <FooterCol title="Visit us" className="lg:col-span-3">
            <li>
              <a href={siteConfig.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-ocean">
                <MapPin size={18} className="mt-0.5 shrink-0 text-windstorm" />
                <address className="not-italic">
                  {siteConfig.address.line1}
                  <br />
                  {siteConfig.address.line2}
                </address>
              </a>
            </li>
            <li>
              <a href={`tel:${siteConfig.phoneE164}`} className="flex gap-3 hover:text-ocean">
                <Phone size={18} className="mt-0.5 shrink-0 text-windstorm" />
                {siteConfig.phone}
              </a>
            </li>
          </FooterCol>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-pine/15 py-6 text-sm text-pine/65 sm:flex-row sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p className="font-semibold text-ocean">{siteConfig.tagline}</p>
        </div>
      </Container>
    </footer>
  );
}

function FooterCol({
  title,
  className = "",
  listClassName = "space-y-3",
  children,
}: {
  title: string;
  className?: string;
  listClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <h3 className="mb-5 text-base font-bold text-pine">{title}</h3>
      <ul className={`text-[15px] text-pine/75 ${listClassName}`}>{children}</ul>
    </div>
  );
}
