export type NavLink = {
  label: string;
  href: string;
};

export type Feature = {
  title: string;
  text: string;
  /** Optional supporting sentence shown under the short text. */
  detail?: string;
};

export type ServiceVariant = {
  title: string;
  points: string[];
  /** Omit until the photo is supplied — a placeholder is shown. */
  image?: string;
  imageAlt: string;
};

export type GlassSpec = {
  id: string;
  title: string;
  /** Omit until the photo is supplied — a placeholder is shown. */
  image?: string;
  imageAlt: string;
  points: Feature[];
  /** Laminated glass: interlayer options. */
  interlayers?: { name: string; text?: string }[];
  /** Double glass: the parts of the unit. */
  layers?: string[];
};

export type Service = {
  id: string;
  title: string;
  /** One-line pitch shown under the service title. */
  tagline: string;
  /** Single-image services list features; services with sub-types use variants. Omit image until supplied. */
  image?: string;
  imageAlt?: string;
  /** Use "portrait" for tall/low-resolution photos so they aren't cropped or blown up. */
  imageShape?: "landscape" | "portrait";
  features?: Feature[];
  variants?: ServiceVariant[];
  note?: string;
};
