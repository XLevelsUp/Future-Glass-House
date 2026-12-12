import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MotionProvider from "@/components/ui/MotionProvider";
import SmoothScroll from "@/components/ui/SmoothScroll";
import StructuredData from "@/components/StructuredData";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";
import { siteConfig } from "@/data/site";
import "./globals.css";

// Headings: Bricolage Grotesque (characterful, warm). Body: DM Sans (clean, easy to read).
const display = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const body = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });

const title = `${siteConfig.name} | Glass Solutions in Karur`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "Future Glass House",
    "glass solutions Karur",
    "toughened glass Karur",
    "automatic glass doors",
    "spider fittings",
    "glass office partitions",
    "staircase glass railing",
    "glass hand railing",
    "shower cubicles",
    "aluminium doors and windows",
    "pergola glass",
    "laminated glass",
    "double glazing",
    "switchable glass",
    "fluted glass",
    "Puliyur",
    "Tamil Nadu",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.name,
    title,
    description: siteConfig.description,
  },
  twitter: { card: "summary_large_image", title, description: siteConfig.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: true, address: true, email: false },
  category: "construction",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1b3d59",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body className={`${display.variable} ${body.variable} font-sans antialiased`}>
        <StructuredData />
        <SmoothScroll>
          <MotionProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <WhatsAppFloat />
          </MotionProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
