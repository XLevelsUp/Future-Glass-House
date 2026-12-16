import { fullAddress, glassSpecs, partners, services, siteConfig, toughenedGlass, whyChooseUs } from "@/data/site";

// Served at /llms.txt — a plain-text summary of the business for AI assistants and LLM-based search
// (see llmstxt.org). Built from the same content file as the page, so the two never drift apart.
export const dynamic = "force-static";

export function GET() {
  const url = siteConfig.url;
  const lines = [
    `# ${siteConfig.name}`,
    "",
    `> ${siteConfig.description}`,
    "",
    `${siteConfig.name} is a glass solutions company in ${siteConfig.locality}, ${siteConfig.region}, India. Tagline: "${siteConfig.tagline}".`,
    "",
    "## Contact",
    "",
    `- Phone: ${siteConfig.phone}`,
    `- Address: ${fullAddress}, ${siteConfig.region}, India`,
    `- Google Maps: ${siteConfig.mapsUrl}`,
    `- Website: ${url}`,
    `- WhatsApp (quotes & enquiries): https://wa.me/${siteConfig.whatsapp}`,
    "",
    "## Services",
    "",
    ...services.flatMap((s) => [
      `### ${s.title}`,
      "",
      s.tagline,
      "",
      ...(s.features ?? []).map((f) => `- ${f.title}: ${f.text}`),
      ...(s.variants ?? []).flatMap((v) => [`- ${v.title}: ${v.points.join("; ")}`]),
      ...(s.note ? [`- ${s.note}`] : []),
      "",
    ]),
    "## Glass specifications",
    "",
    ...glassSpecs.items.flatMap((g) => [
      `### ${g.title}`,
      "",
      ...g.points.map((p) => `- ${p.title}: ${p.text}`),
      ...(g.interlayers ? [`- Interlayer options: ${g.interlayers.map((l) => (l.text ? `${l.name} (${l.text})` : l.name)).join(", ")}`] : []),
      ...(g.layers ? [`- Unit components: ${g.layers.join(", ")}`] : []),
      "",
    ]),
    "## Toughened glass",
    "",
    toughenedGlass.intro,
    "",
    ...toughenedGlass.features.map((f) => `- ${f.title}: ${f.text}`),
    "",
    `Note: ${toughenedGlass.disclaimer}`,
    "",
    "## Why choose us",
    "",
    ...whyChooseUs.features.map((f) => `- ${f.title}: ${f.text}`),
    "",
    "## Premium partners",
    "",
    partners.logos.map((p) => p.name).join(", "),
    "",
    "## Page sections",
    "",
    `- [About](${url}/#about)`,
    `- [Why choose us](${url}/#why-us)`,
    `- [Services](${url}/#services)`,
    `- [Glass specifications](${url}/#glass-specifications)`,
    `- [Toughened glass](${url}/#toughened-glass)`,
    `- [Contact](${url}/#contact)`,
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
