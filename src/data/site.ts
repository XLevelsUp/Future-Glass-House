import type { Feature, GlassSpec, NavLink, Service } from "@/types";

// All website content lives here. Product facts come from the FGH catalogue;
// headlines and supporting lines are marketing copy built on those facts.
export const siteConfig = {
  name: "Future Glass House",
  tagline: "The Future of Transparency",
  description:
    "Future Glass House, Karur: premium glass solutions for homes, offices and architecture — toughened glass, automatic doors, spider fittings, office partitions, staircase glass, hand-railings and shower cubicles.",
  /** Shown on the page. */
  phone: "+91 81223 77617",
  /** Used for tap-to-call links and search engines (E.164 format). */
  phoneE164: "+918122377617",
  /** WhatsApp number for wa.me links: country code + number, digits only. */
  whatsapp: "918122377617",
  /** Live site address. Set NEXT_PUBLIC_SITE_URL once the domain is known; Vercel's production URL is used otherwise. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  locality: "Puliyur, Karur",
  region: "Tamil Nadu",
  postalCode: "639114",
  country: "IN",
  address: {
    line1: "No.13/2, Ground Floor, Ramana Garden",
    line2: "Puliyur, Karur – 639114",
  },
  /**
   * The business's Google Maps listing, by its permanent Google ID (CID).
   * Uses google.com directly — the maps.app.goo.gl short link is blocked on some networks.
   */
  mapsUrl: "https://maps.google.com/?cid=1144026781886292761",
  /**
   * Exact pin coordinates for the embedded map (the embed can't read a short link).
   * Taken from the full Google Maps URL ("!3d<lat>!4d<lng>"). If removed, the map
   * falls back to searching the address.
   */
  geo: { lat: 10.941997, lng: 78.1303284 } as { lat: number; lng: number } | undefined,
};

export const fullAddress = `${siteConfig.address.line1}, ${siteConfig.address.line2}`;

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Glass Types", href: "#glass-specifications" },
  { label: "Contact", href: "#contact" },
];

export const applications = ["Residential", "Commercial", "Interior", "Exterior"];

export const hero = {
  kicker: "The Future of Transparency",
  title: "Your house,",
  accent: "built in glass.",
  lead: "Facades, doors, partitions, staircases, railings and showers — Future Glass House brings every glass element of your home together, so the whole space feels open, bright and connected.",
};

export const about = {
  title: "We shape light, space and",
  accent: "possibility.",
  intro:
    "At Future Glass House, we believe glass is more than a building material — it is an essential element of contemporary architecture.",
  body: "Every project begins with how a space should feel: brighter, more open, more connected. We pair elegant design with practical engineering, careful workmanship and quality materials — so the glass you choose looks beautiful and works just as well.",
  cta: "Discover our services",
};

export const whyChooseUs = {
  title: "Built on clarity.",
  accent: "Driven by craft.",
  body: "The right glass solution can transform the way a space looks, feels, and functions. We focus on aesthetics, practical requirements, and architectural harmony.",
  features: [
    {
      title: "Architectural Aesthetics",
      text: "Elegant glass. Refined architecture.",
      detail: "Glass that complements your design instead of competing with it.",
    },
    {
      title: "Versatile Applications",
      text: "Solutions for every space.",
      detail: "From homes and showrooms to offices, staircases and facades.",
    },
    {
      title: "Quality-Conscious Approach",
      text: "Quality materials. Careful workmanship.",
      detail: "Every detail, from hardware to edge finish, is chosen with care.",
    },
    {
      title: "Contemporary Design",
      text: "More light. Open, connected spaces.",
      detail: "Clean lines and minimal frames for a truly modern finish.",
    },
    {
      title: "Customer-Focused Service",
      text: "Personalised solutions. Reliable support.",
      detail: "We listen first, then recommend what genuinely suits your space.",
    },
  ] satisfies Feature[],
  ctaTitle: "Let’s bring your vision into focus.",
  ctaText: "Share your plans and we’ll recommend the glass solution that fits your space, style and budget.",
};

export const partners = {
  title: "Our premium",
  accent: "partners.",
  body: "We work with trusted names in glass and hardware, so every installation starts with quality materials.",
  // logos cropped from the catalogue — width/height are the image's real size
  logos: [
    { name: "Saint-Gobain", src: "/images/partners/partner-saint-gobain.webp", width: 81, height: 34 },
    { name: "AIDO XL-C", src: "/images/partners/partner-aido-xlc.webp", width: 95, height: 22 },
    { name: "Ozone", src: "/images/partners/partner-ozone.webp", width: 83, height: 28 },
    { name: "$grip", src: "/images/partners/partner-sgrip.webp", width: 79, height: 28 },
    { name: "DRAIL", src: "/images/partners/partner-drail.webp", width: 80, height: 25 },
  ],
};

export const servicesIntro = {
  title: "Glass solutions for every",
  accent: "corner of your space.",
  body: "From hands-free entrances to frameless showers — every solution is designed to look refined, feel effortless and stand up to everyday life.",
};

export const services: Service[] = [
  {
    id: "automatic-doors",
    title: "Automatic Doors",
    tagline: "Make every entrance feel effortless — welcoming, hands-free and sensor-safe.",
    image: "/images/automatic-doors.webp",
    imageAlt: "Frameless automatic sliding glass doors opening onto a bright lobby",
    features: [
      { title: "Hands-free access", text: "Smooth, touchless entry and exit." },
      { title: "Seamless operation", text: "Quiet, smooth, and reliable door movement." },
      { title: "Enhanced safety", text: "Sensor-based obstruction detection." },
    ],
  },
  {
    id: "spider-fittings",
    title: "Spider Fittings",
    tagline: "Let your facade float — expansive glass held by minimal stainless-steel hardware.",
    image: "/images/spider-fittings.webp",
    imageAlt: "Frameless glass facade held by stainless-steel spider fittings",
    features: [
      { title: "Structural support", text: "Supports frameless glass facade systems." },
      { title: "High strength", text: "Durable stainless-steel hardware." },
      { title: "Minimalist design", text: "Clean, modern architectural appearance." },
    ],
  },
  {
    id: "office-partitions",
    title: "Office Partitions",
    tagline: "Open, light-filled workplaces that still give every team its own space.",
    image: "/images/office-partitions.webp",
    imageAlt: "Corridor of frameless glass office partitions with steel handles",
    features: [
      { title: "Open & modern design", text: "Creates a sleek, contemporary workspace." },
      { title: "Space optimisation", text: "Defines work zones without bulky walls." },
      { title: "Flexible configurations", text: "Adapts to diverse office layouts and needs." },
    ],
  },
  {
    id: "slim-series-partition",
    title: "Slim Series Partition",
    tagline: "Whisper-thin frames that divide a room without ever closing it in.",
    image: "/images/slim-series-partition.webp",
    imageAlt: "Meeting room enclosed by slim black-framed glass partitions",
    features: [
      { title: "Ultra-slim profiles", text: "Minimal frames for a sleek, modern look." },
      { title: "Space optimisation", text: "Defines areas without bulky walls." },
      { title: "Versatile configurations", text: "Adapts to diverse layouts and design needs." },
    ],
  },
  {
    id: "telescopic-sliding",
    title: "Telescopic Sliding Systems",
    tagline: "Panels that glide past one another to open up an entire wall.",
    image: "/images/telescopic-sliding.webp",
    imageAlt: "Kitchen opening framed by multi-panel black telescopic sliding glass doors",
    features: [
      { title: "Wide opening access", text: "Creates expansive openings with multiple sliding panels." },
      { title: "Smooth panel movement", text: "Enables effortless sliding with suitable track and roller systems." },
      { title: "Space-saving design", text: "Eliminates the need for swing clearance." },
    ],
  },
  {
    id: "pergola-ots-glass",
    title: "Pergola OTS Glass",
    tagline: "Enjoy the outdoors under a clear glass roof — open sky above, shelter below.",
    image: "/images/pergola-ots-glass.webp",
    imageShape: "portrait",
    imageAlt: "Garden patio with a dining set under a black-framed pergola with a glass roof",
    features: [
      { title: "Weather protection", text: "Helps shield areas from rain with a suitable glass and drainage system." },
      { title: "Open sky feel", text: "Maintains a bright, spacious ambience." },
      { title: "Durable construction", text: "Engineered glass and structural supports for long-term performance." },
    ],
  },
  {
    id: "aluminium-doors-windows",
    title: "Aluminium Doors and Windows",
    tagline: "Clean-lined aluminium frames for doors and windows across your home.",
    image: "/images/aluminium-doors.webp",
    imageShape: "portrait",
    imageAlt: "Black aluminium-framed double glass doors opening onto a garden",
    features: [
      { title: "Weather resistance", text: "Helps withstand outdoor conditions with suitable sealing." },
      { title: "Durable construction", text: "Built for long-lasting performance." },
      { title: "Low maintenance", text: "Easy-care surfaces for everyday convenience." },
    ],
  },
  {
    id: "staircase-glass",
    title: "Staircase Glass",
    tagline: "Turn your staircase into a statement with sleek, frameless glass balustrades.",
    note: "Residential, commercial, interior and exterior.",
    variants: [
      {
        title: "Point Fixing Type",
        image: "/images/staircase-point-fixing.webp",
        imageAlt: "Floating staircase with point-fixed glass balustrade",
        points: [
          "Strong, durable and rust-resistant components",
          "Minimal fitting, sleek look, strong and durable",
        ],
      },
      {
        title: "Spigot Fixing Type",
        image: "/images/staircase-spigot.webp",
        imageAlt: "Wooden staircase with spigot-fixed glass railing and timber handrail",
        points: ["Safety standard", "Easy installation, strong base support and modern design"],
      },
    ],
  },
  {
    id: "hand-railing",
    title: "Hand-Railing Systems",
    tagline: "Safety that never blocks the view — for balconies, terraces and landings.",
    image: "/images/hand-railing.webp",
    imageAlt: "Balcony with a frameless glass hand-railing overlooking the city",
    features: [
      { title: "Durable construction", text: "Built with robust, quality materials." },
      { title: "Secure grip", text: "Provides comfortable support and stability." },
      {
        title: "Corrosion resistance",
        text: "Suitable for appropriate interior and exterior applications.",
      },
    ],
  },
  {
    id: "shower-cubicles",
    title: "Shower Cubicles",
    tagline: "Spa-like bathrooms with crisp toughened glass and clean, durable hardware.",
    note: "Effective wet-and-dry separation.",
    variants: [
      {
        title: "With Patch Fittings",
        image: "/images/shower-patch-fitting.webp",
        imageAlt: "Frameless glass shower cubicle with patch fittings",
        points: ["Corrosion-resistant hardware", "Smooth sliding or hinged door options"],
      },
      {
        title: "With Aluminium Slim Frame",
        image: "/images/shower-slim-frame.webp",
        imageAlt: "Shower cubicle with black slim aluminium frame and frosted glass",
        points: ["Premium anodised aluminium frames", "8mm / 10mm toughened safety glass"],
      },
    ],
  },
];

export const glassSpecs = {
  title: "Our glass",
  accent: "specifications.",
  body: "The right glass makes all the difference. Choose for comfort, privacy, safety or pure design — we’ll help you match the glass to the space.",
  items: [
    {
      id: "tinted-glass",
      title: "Tinted Glass",
      image: "/images/tinted-glass-facade.webp",
      imageAlt: "Modern house with floor-to-ceiling tinted glass walls in slim black frames beside a pool",
      points: [
        { title: "Heat reduction", text: "Can help reduce solar heat gain with suitable glass specifications." },
        { title: "Enhanced privacy", text: "Limits visibility depending on tint and lighting conditions." },
      ],
    },
    {
      id: "laminated-glass",
      title: "Laminated Glass",
      image: "/images/laminated-glass.webp",
      imageAlt: "Frameless laminated glass railing with a magnified view of its layered edge",
      points: [],
      interlayers: [
        {
          name: "PVB",
          text: "The most common and cost-effective interlayer, used widely for general safety, standard windows, and architectural railings.",
        },
        { name: "EVA" },
        { name: "SGP" },
      ],
    },
    {
      id: "double-glass",
      title: "Double Glass",
      image: "/images/double-glass.webp",
      imageAlt: "Cutaway of a double-glazed window showing two glass panes, the air space and a desiccant-filled spacer",
      layers: ["Glass", "Air space", "Spacer", "Desiccant"],
      points: [
        { title: "Enhanced comfort", text: "Maintains more consistent indoor temperatures throughout the year." },
        { title: "Sound reduction", text: "Helps minimise external noise with suitable glass configurations." },
      ],
    },
    {
      id: "wizard-glass",
      title: "Wizard Glass (Switchable Glass)",
      image: "/images/switchable-glass.webp",
      imageAlt: "Bedroom glass wall switching from clear to frosted across its sliding panels",
      points: [
        { title: "Enhanced privacy", text: "Helps control visibility while maintaining a modern appearance." },
        { title: "Customised solutions", text: "Available in options to suit different architectural requirements." },
      ],
    },
    {
      id: "fluted-glass",
      title: "Fluted Glass",
      image: "/images/fluted-glass.webp",
      imageAlt: "Black-framed fluted glass shower screen with vertical grooves",
      points: [
        { title: "Textured elegance", text: "Adds a refined, contemporary look to interiors." },
        { title: "Linear aesthetics", text: "Creates visual depth with distinctive vertical grooves." },
      ],
    },
    {
      id: "lacquered-glass",
      title: "Lacquered Glass",
      image: "/images/lacquered-glass.webp",
      imageAlt: "Glossy red lacquered glass backsplash in a white modern kitchen",
      points: [
        { title: "Glossy or matte options", text: "Offers finishes to complement different design styles." },
        { title: "Rich colour finish", text: "Adds a smooth, vibrant appearance to interiors." },
      ],
    },
    {
      id: "bend-glass",
      title: "Bend Glass",
      image: "/images/bend-glass.webp",
      imageAlt: "Curved glass balustrade following a sweeping staircase",
      points: [
        { title: "Customised shapes", text: "Supports various curved profiles to suit design requirements." },
        { title: "Curved aesthetics", text: "Creates elegant curves for distinctive architectural designs." },
      ],
    },
    {
      id: "digital-printed-glass",
      title: "Digital Ceramic Printed Glass",
      image: "/images/digital-printed-glass.webp",
      imageAlt: "Office glass wall printed with a vivid red, orange and yellow abstract design",
      points: [
        { title: "Durable print finish", text: "Ceramic inks offer lasting colour and design." },
        { title: "Fade resistance", text: "Helps maintain colour vibrancy over time." },
      ],
    },
  ] satisfies GlassSpec[],
};

export const toughenedGlass = {
  kicker: "Beautiful on the surface. Engineered underneath.",
  intro:
    "Toughened glass, also known as tempered glass, is safety glass produced through a controlled heating and rapid cooling process. This treatment makes it stronger in bending than comparable annealed glass of the same thickness.",
  features: [
    { title: "Enhanced Strength", text: "Greater bending strength than comparable annealed glass." },
    { title: "Safety-Oriented Breakage", text: "Typically breaks into many small fragments." },
    { title: "Versatile Applications", text: "Suitable for a range of architectural and interior uses." },
    { title: "Contemporary Appearance", text: "A clean, refined look for modern spaces." },
  ] satisfies Feature[],
  disclaimer:
    "Glass selection depends on applicable safety standards, dimensions, thickness, edge treatment, fixing method, loading, thermal conditions, and intended application. Toughened glass generally cannot be cut or drilled after tempering and should never be considered unbreakable.",
};

export const contact = {
  title: "Let’s build with",
  accent: "light.",
  body: "A new home, an office upgrade or a complete facade — message us on WhatsApp with your idea, a photo or rough sizes, and we’ll help you find the right glass solution.",
  callLabel: "Speak to our team",
  quoteTitle: "Get a quick quote on WhatsApp",
  quoteText: "Pick what you need and WhatsApp opens with your message ready to send. Add photos or sizes if you have them.",
  quoteButton: "Chat on WhatsApp",
};

export const footer = {
  blurb: "Shaping light and space with premium glass solutions for homes, offices and architecture — proudly based in Karur.",
};
