/**
 * schema.org payloads.
 *
 * Kept apart from the components so every route describes the company the same
 * way, and so the shapes are reviewable in one place. Fields the company has
 * not confirmed (foundingDate, numberOfEmployees, aggregateRating) are omitted
 * on purpose — see the note in `lib/site.ts`.
 */

import {
  BUSINESS,
  CONTACT,
  FOUNDING_DATE,
  GROUP_ENTITIES,
  SCHEMA_CITIES,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TAGLINE,
  siteUrl,
} from "@/lib/site";

const AREA_SERVED = [
  ...SCHEMA_CITIES.map((name) => ({ "@type": "City", name })),
  { "@type": "AdministrativeArea", name: "Saurashtra" },
  { "@type": "AdministrativeArea", name: "Kutch" },
  { "@type": "State", name: "Gujarat" },
  { "@type": "AdministrativeArea", name: "Dadra and Nagar Haveli and Daman and Diu" },
  { "@type": "Country", name: "India" },
  { "@type": "Country", name: "United Kingdom" },
];
import { divisionHref, type Division } from "@/lib/divisions";
import { PRODUCTS, inquiryHref, productHref, type Product } from "@/lib/products";
import type { ProductFaq } from "@/lib/product-faqs";
import { absoluteImageUrl } from "@/lib/imagekit";

/** Stable @id so Product and Breadcrumb nodes can reference the same company. */
const ORGANIZATION_ID = siteUrl("/#organization");

/**
 * One node typed as both Organization and LocalBusiness.
 *
 * Two types rather than two nodes, sharing a single @id, so Product's
 * `manufacturer` and WebSite's `publisher` still resolve to the same entity —
 * emitting a separate LocalBusiness would give Google two companies to
 * reconcile. LocalBusiness is what carries an address, a pin and hours, and so
 * is what a Maps listing is matched against.
 *
 * Structured data does not create a Maps listing. Only a verified Google
 * Business Profile does. This is what lets Google recognise the profile and
 * this site as one business rather than two.
 */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    url: siteUrl("/"),
    description: SITE_DESCRIPTION,
    slogan: SITE_TAGLINE,
    foundingDate: FOUNDING_DATE,
    email: CONTACT.email,
    telephone: CONTACT.phones[0],
    /* Google wants an image on a LocalBusiness; the generated OG card is a
       legitimate one and needs no extra asset. */
    image: siteUrl("/opengraph-image"),
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.address.street,
      addressLocality: CONTACT.address.locality,
      addressRegion: CONTACT.address.region,
      postalCode: CONTACT.address.postalCode,
      addressCountry: CONTACT.address.country,
    },
    contactPoint: CONTACT.phones.map((phone) => ({
      "@type": "ContactPoint",
      telephone: phone,
      email: CONTACT.email,
      contactType: "sales",
      areaServed: "Worldwide",
      availableLanguage: ["English", "Hindi", "Gujarati"],
    })),
    areaServed: AREA_SERVED,
    knowsAbout: [
      "Industrial Chillers",
      "Air Cooled Chillers",
      "Water Cooled Chillers",
      "Process Cooling Systems",
      "Mould Temperature Controllers",
      "Plastic Processing Auxiliary Machinery",
      "Ethylene Oxide Gas Sterilizers",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Industrial Chillers, Plastics Auxiliaries & ETO Sterilizers",
      itemListElement: PRODUCTS.map((product) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: product.title,
          url: siteUrl(productHref(product.slug)),
        },
      })),
    },
    /* Everything below is emitted only once verified — see BUSINESS in
       lib/site.ts for why a guessed pin or guessed hours is worse than none. */
    ...(BUSINESS.geo
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: BUSINESS.geo.latitude,
            longitude: BUSINESS.geo.longitude,
          },
        }
      : {}),
    ...(BUSINESS.mapUrl ? { hasMap: BUSINESS.mapUrl } : {}),
    ...(BUSINESS.openingHours.length > 0
      ? {
          openingHoursSpecification: BUSINESS.openingHours.map((slot) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: slot.days,
            opens: slot.opens,
            closes: slot.closes,
          })),
        }
      : {}),
    ...(BUSINESS.sameAs.length > 0 ? { sameAs: BUSINESS.sameAs } : {}),
  };
}

export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": siteUrl("/#website"),
    name: SITE_NAME,
    url: siteUrl("/"),
    description: SITE_DESCRIPTION,
    publisher: { "@id": ORGANIZATION_ID },
  };
}

/**
 * Equipment specification page node (`ItemPage` + `Service` for custom B2B quote
 * manufacturing).
 *
 * Plain `@type: "Product"` triggers a critical error in Google Search Console
 * ("Either 'offers', 'review' or 'aggregateRating' should be specified") on
 * B2B quote-only machinery pages that carry neither online checkout prices nor
 * customer reviews. Using `ItemPage` paired with `Service` preserves image,
 * manufacturer, category and description metadata for crawlers and answer
 * engines without inventing prices or ratings (see `lib/site.ts`).
 */
export function productSchema(product: Product) {
  const pageUrl = siteUrl(productHref(product.slug));
  const quoteUrl = siteUrl(inquiryHref(product.slug));
  const imageUrl = absoluteImageUrl(product.image);

  return {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: product.title,
    description: product.description || product.summary,
    isPartOf: { "@id": siteUrl("/#website") },
    significantLink: quoteUrl,
    ...(imageUrl
      ? {
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: imageUrl,
            caption: `${product.title} | ${SITE_NAME}`,
          },
        }
      : {}),
    mainEntity: {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: product.title,
      serviceType: "Custom Industrial Equipment Manufacturing",
      category: "Industrial Equipment",
      slogan: SITE_TAGLINE,
      description: product.description || product.summary,
      url: pageUrl,
      ...(imageUrl ? { image: imageUrl } : {}),
      provider: { "@id": ORGANIZATION_ID },
      areaServed: AREA_SERVED,
      termsOfService: siteUrl("/terms-of-use"),
      availableChannel: {
        "@type": "ServiceChannel",
        serviceUrl: quoteUrl,
        servicePhone: CONTACT.phones[0],
        availableLanguage: ["English", "Hindi", "Gujarati"],
      },
      potentialAction: {
        "@type": "CommunicateAction",
        target: quoteUrl,
      },
    },
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: siteUrl(crumb.path),
    })),
  };
}

/** The homepage product grid, so an answer engine can enumerate the range. */
export function productListSchema(products: Product[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${SITE_NAME} product range`,
    numberOfItems: products.length,
    itemListElement: products.map((product, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: product.title,
      url: siteUrl(productHref(product.slug)),
    })),
  };
}

/** /about, tied to the same company node every other page describes. */
export function aboutPageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": siteUrl("/about#webpage"),
    url: siteUrl("/about"),
    name: `About ${SITE_NAME}`,
    about: { "@id": ORGANIZATION_ID },
    mainEntity: { "@id": ORGANIZATION_ID },
    primaryImageOfPage: {
      "@type": "ImageObject",
      url: siteUrl("/assets/about/team-group.webp"),
      width: 1600,
      height: 1062,
      caption: `The ${SITE_NAME} team in Ahmedabad`,
    },
  };
}

export function divisionsOverviewSchema(divisions: readonly Division[]) {
  const pageUrl = siteUrl("/divisions");
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: `Manufacturing Divisions | ${SITE_NAME}`,
    description:
      "Plastic Division auxiliary machinery and Med/Pharma Division ETO sterilization systems, utilities, and consumables manufactured by Valnex Industries Private Limited.",
    isPartOf: { "@id": siteUrl("/#website") },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: divisions.length,
      itemListElement: divisions.map((division, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: division.title,
        url: siteUrl(divisionHref(division.slug)),
      })),
    },
  };
}

export function divisionSchema(division: Division, products: readonly Product[]) {
  const pageUrl = siteUrl(divisionHref(division.slug));
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: `${division.title} | ${SITE_NAME}`,
    description: division.summary,
    isPartOf: { "@id": siteUrl("/#website") },
    mainEntity: {
      "@type": "ItemList",
      name: `${division.title} equipment`,
      numberOfItems: products.length,
      itemListElement: products.map((product, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: product.title,
        url: siteUrl(productHref(product.slug)),
      })),
    },
  };
}

/**
 * /uk schema grounded strictly in verified VALNEX LTD facts.
 * Unconfirmed fields (listing profile, phone, email) are omitted.
 */
export function ukGroupSchema() {
  const uk = GROUP_ENTITIES.uk;
  const pageUrl = siteUrl("/uk");
  const ukOrgId = `${pageUrl}#organization`;

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name: `${uk.legalName} | Valnex UK Group`,
    description: uk.summary,
    isPartOf: { "@id": siteUrl("/#website") },
    about: { "@id": ukOrgId },
    mainEntity: {
      "@type": "Organization",
      "@id": ukOrgId,
      name: uk.legalName,
      url: pageUrl,
      description: uk.summary,
      foundingDate: "2024-06-06",
      identifier: uk.registration.companyNumber,
      address: {
        "@type": "PostalAddress",
        streetAddress: uk.registeredOffice.street,
        addressLocality: uk.registeredOffice.locality,
        addressRegion: uk.registeredOffice.region,
        postalCode: uk.registeredOffice.postalCode,
        addressCountry: uk.registeredOffice.country,
      },
      areaServed: "GB",
      ...(uk.contact.email ? { email: uk.contact.email } : {}),
      ...(uk.contact.phones[0] ? { telephone: uk.contact.phones[0] } : {}),
      ...(uk.listing.profileUrl ? { sameAs: [uk.listing.profileUrl] } : {}),
    },
  };
}

export function faqSchema(items: readonly ProductFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

