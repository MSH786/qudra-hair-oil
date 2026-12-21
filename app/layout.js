import { Marcellus, Nunito_Sans, Noto_Nastaliq_Urdu, Great_Vibes } from "next/font/google";
import "./globals.css";
import ArtSprite from "@/components/art/Sprite";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import ScrollReveal, { revealBootScript } from "@/components/ui/ScrollReveal";
import { site, product } from "@/lib/site";

// Fonts build ke waqt download ho kar site ke sath hi serve hote hain
const head = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-head" });
const body = Nunito_Sans({ subsets: ["latin"], variable: "--font-body" });
const script = Great_Vibes({ subsets: ["latin"], weight: "400", variable: "--font-script" });
const urdu = Noto_Nastaliq_Urdu({ subsets: ["arabic"], weight: "400", variable: "--font-urdu", preload: false });

const description =
  "Qudra Herbal Hair Oil with amla, rosemary, kalonji, methi, coconut and almond oil. Order on WhatsApp, cash on delivery all over Pakistan.";

export const metadata = {
  metadataBase: new URL(site.url.endsWith("/") ? site.url : site.url + "/"),
  title: `${site.name}: herbal hair oil, cash on delivery in Pakistan`,
  description,
  alternates: { canonical: "./" },
  openGraph: {
    title: site.name,
    description: "Herbal hair oil. Order on WhatsApp, cash on delivery all over Pakistan.",
    url: "./",
    siteName: site.name,
    type: "website",
    locale: "en_PK",
    images: [{ url: "og.jpg", width: 1200, height: 630, alt: site.name }],
  },
  twitter: { card: "summary_large_image", images: ["og.jpg"] },
};

export const viewport = { themeColor: "#2b1d0f", width: "device-width", initialScale: 1 };

// Google ke liye product ki maloomat (SEO)
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: product.name,
  brand: { "@type": "Brand", name: site.name },
  description,
  image: new URL("og.jpg", site.url.endsWith("/") ? site.url : site.url + "/").href,
  offers: {
    "@type": "Offer",
    priceCurrency: "PKR",
    price: product.price,
    availability: "https://schema.org/InStock",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${head.variable} ${body.variable} ${script.variable} ${urdu.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealBootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <ArtSprite />
        {children}
        <FloatingWhatsApp />
        <ScrollReveal />
      </body>
    </html>
  );
}
