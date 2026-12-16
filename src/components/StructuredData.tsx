import { glassSpecs, services, siteConfig } from "@/data/site";

// Business details in schema.org format, so Google can show the name, address,
// phone and services in search results and Maps.
export default function StructuredData() {
  const url = siteConfig.url;
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${url}/#business`,
    name: siteConfig.name,
    slogan: siteConfig.tagline,
    description: siteConfig.description,
    url,
    telephone: siteConfig.phoneE164,
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      telephone: siteConfig.phoneE164,
      url: `https://wa.me/${siteConfig.whatsapp}`,
    },
    image: `${url}/opengraph-image`,
    logo: `${url}/images/logo.webp`,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.line1,
      addressLocality: siteConfig.locality,
      addressRegion: siteConfig.region,
      postalCode: siteConfig.postalCode,
      addressCountry: siteConfig.country,
    },
    hasMap: siteConfig.mapsUrl,
    ...(siteConfig.geo && {
      geo: { "@type": "GeoCoordinates", latitude: siteConfig.geo.lat, longitude: siteConfig.geo.lng },
    }),
    areaServed: { "@type": "City", name: "Karur" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Glass solutions",
      itemListElement: [
        ...services.map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, description: s.tagline },
        })),
        ...glassSpecs.items.map((g) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Product", name: g.title, category: "Architectural glass" },
        })),
      ],
    },
  };

  return (
    <script
      type="application/ld+json"
      // escape "<" so the JSON can never close the script tag early
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
