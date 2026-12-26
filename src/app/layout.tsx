import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { garageConfig } from "@/config/garage.config";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.garage-dupont.fr";
const { identity, contact, schedule, services } = garageConfig;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${identity.name} — Entretien et Réparation Automobile à ${contact.address.city}`,
    template: `%s | ${identity.name} — ${contact.address.city}`,
  },
  description: `${identity.name} à ${contact.address.city} : entretien, réparation, diagnostic électronique multimarque. Prise de rendez-vous par téléphone au ${contact.phoneDisplay}.`,
  keywords: [
    "garage automobile",
    "réparation voiture",
    contact.address.city,
    "entretien",
    "diagnostic",
    "multimarque",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName: identity.name,
    title: `${identity.name} — ${identity.badge}`,
    description: `Garage multimarque à ${contact.address.city}. Entretien, freinage, pneumatiques, diagnostic.`,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: garageConfig.branding.primary,
  width: "device-width",
  initialScale: 1,
};

function buildJsonLd() {
  const dayMap: Record<string, string> = {
    monday: "Mo",
    tuesday: "Tu",
    wednesday: "We",
    thursday: "Th",
    friday: "Fr",
    saturday: "Sa",
    sunday: "Su",
  };

  const openingHoursSpecification = Object.entries(schedule)
    .filter(([, s]) => s.open)
    .flatMap(([day, s]) => {
      const specs = [];
      if (s.morningOpen && s.morningClose) {
        specs.push({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: `https://schema.org/${dayMap[day] ?? day}`,
          opens: s.morningOpen,
          closes: s.morningClose,
        });
      }
      if (s.afternoonOpen && s.afternoonClose) {
        specs.push({
          "@type": "OpeningHoursSpecification",
          dayOfWeek: `https://schema.org/${dayMap[day] ?? day}`,
          opens: s.afternoonOpen,
          closes: s.afternoonClose,
        });
      }
      return specs;
    });

  return {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    name: identity.name,
    legalName: identity.legalName,
    image: `${siteUrl}/og-image.jpg`,
    url: siteUrl,
    telephone: contact.phone,
    email: contact.email,
    priceRange: "€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.street,
      postalCode: contact.address.postalCode,
      addressLocality: contact.address.city,
      addressCountry: contact.address.country,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: garageConfig.reviews.average,
      reviewCount: garageConfig.reviews.count,
      bestRating: 5,
      worstRating: 1,
    },
    review: garageConfig.reviews.list.map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.author },
      reviewRating: {
        "@type": "Rating",
        ratingValue: r.rating,
        bestRating: 5,
      },
      reviewBody: r.comment,
      datePublished: r.date,
    })),
    openingHoursSpecification,
    makesOffer: services.map((s) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: s.title,
        description: s.description,
      },
    })),
    paymentAccepted: garageConfig.paymentMethods.join(", "),
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = buildJsonLd();

  return (
    <html lang="fr" className={jakarta.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}