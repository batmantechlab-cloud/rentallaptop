import type { Metadata } from "next";
import { site, chennaiAreas, products, type Product, type Location, type Area } from "./site";

export const abs = (path = "/") => new URL(path, site.url).toString();

const shareImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${site.name} – ${site.tagline}`,
};

export function pageMeta({
  title,
  description,
  path,
  keywords = [],
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
}): Metadata {
  return {
    title,
    description,
    keywords,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: "en_IN",
      type: "website",
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title, description, images: [shareImage] },
  };
}

export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ComputerStore"],
  "@id": abs("/#business"),
  name: site.name,
  alternateName: site.alternateNames,
  legalName: site.legalName,
  description: site.description,
  url: site.url,
  logo: abs("/logo-512.png"),
  image: abs("/opengraph-image"),
  telephone: site.phone,
  email: site.email,
  priceRange: "₹₹",
  foundingDate: site.founded,
  address: {
    "@type": "PostalAddress",
    ...(site.address.street && { streetAddress: site.address.street }),
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    ...(site.address.postalCode && { postalCode: site.address.postalCode }),
    addressCountry: site.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    opens: "09:00",
    closes: "20:00",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: site.phone,
    contactType: "sales",
    areaServed: "IN",
    availableLanguage: ["English", "Tamil"],
  },
  areaServed: [
    { "@type": "City", name: site.address.city },
    ...chennaiAreas.map((a) => ({ "@type": "Place", name: `${a.name}, ${site.address.city}` })),
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Laptop and computer rentals",
    itemListElement: products.map((p) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: `${p.keyword} in ${site.address.city}`, url: abs(`/rentals/${p.slug}`) },
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        priceCurrency: "INR",
        ...(p.hourly ? { price: p.hourly, unitCode: "HUR" } : { price: p.from, unitCode: "MON" }),
      },
    })),
  },
  slogan: site.tagline,
  knowsAbout: ["Laptop rental", "MacBook rental", "Desktop rental", "Workstation rental", "Gaming laptop rental", "IT equipment rental", "Event laptop rental"],
  sameAs: Object.values(site.social),
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": abs("/#website"),
  name: site.name,
  alternateName: site.alternateNames,
  url: site.url,
  publisher: { "@id": abs("/#business") },
  inLanguage: "en-IN",
});

export const faqLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

export const productLd = (p: Product) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: `${p.name} on Rent`,
  serviceType: p.keyword,
  description: p.intro,
  provider: { "@id": abs("/#business") },
  areaServed: ["Chennai"],
  url: abs(`/rentals/${p.slug}`),
  offers: {
    "@type": "AggregateOffer",
    priceCurrency: "INR",
    lowPrice: Math.min(...p.configs.map((c) => c.month)),
    highPrice: Math.max(...p.configs.map((c) => c.month)),
    offerCount: p.configs.length,
    availability: "https://schema.org/InStock",
  },
});

export const locationLd = (l: Location) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: `Laptop Rental in ${l.city}`,
  serviceType: "Laptop rental",
  provider: { "@id": abs("/#business") },
  areaServed: { "@type": "City", name: l.city },
  url: abs(`/locations/${l.slug}`),
});

export const areaLd = (a: Area, l: Location) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: `Laptop Rental in ${a.name}, ${l.city}`,
  serviceType: "Laptop rental",
  provider: { "@id": abs("/#business") },
  areaServed: { "@type": "Place", name: `${a.name}, ${l.city}`, containedInPlace: { "@type": "City", name: l.city } },
  url: abs(`/locations/${l.slug}/${a.slug}`),
});
