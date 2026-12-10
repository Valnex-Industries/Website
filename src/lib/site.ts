/**
 * Canonical identity for the site — one place for the facts that appear in
 * metadata, structured data, llms.txt and the footer.
 *
 * Everything here is verified. Nothing on this page may be a placeholder:
 * structured data is consumed verbatim by search engines, answer engines and
 * LLM crawlers, so an invented figure here is republished as fact. Claims the
 * company has not confirmed (founding year, headcount, plant count) are
 * deliberately absent rather than guessed.
 */

/**
 * www is the canonical host: the apex 308-redirects to it at the edge, so a
 * canonical naming the apex would point at a URL that never serves content.
 *
 * www rather than the apex because GoDaddy has no ALIAS/CNAME-flattening
 * record, so the apex is pinned to a hardcoded A record while www stays a
 * CNAME that Vercel can repoint on its own. Cookies set on an apex are also
 * visible to every subdomain, which www avoids.
 *
 * This is the *site* host only — email stays on the apex domain.
 *
 * Do not flip this after launch. Switching canonical host once Google has
 * indexed the site forces a full reprocess and costs rankings in the interim.
 */
export const SITE_ORIGIN = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.valnexindustries.com"
).replace(/\/$/, "");

export function siteUrl(path = "/"): string {
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export const SITE_NAME = "Valnex Industries Private Limited";

/** Incorporation date of Valnex Industries Private Limited, from the public
 *  company record; the owner confirms 2021 as the year the company started. */
export const FOUNDING_DATE = "2021-08-05";

export const SITE_TAGLINE = "QUALITY - EXCELLENCE - COMMITMENT";

export const CATALOG_PDF = {
  href: "/Valnex-Industries-Catalog.pdf",
  filename: "Valnex-Industries-Catalog.pdf",
} as const;

export const PRIVACY_SUMMARY =
  "We use cookieless first-party analytics (daily-rotating hashes, no tracking cookies or ad profiling) and use inquiry, WhatsApp click, or double opt-in newsletter details strictly to respond to you. We do not sell your data or engage in unlawful practices today; if our data practices or tools evolve in the future, we will disclose those changes here transparently before or as they take effect.";

/** The entity statement: who, what, where, in one quotable sentence. It feeds
 *  the Organization/WebSite JSON-LD, llms.txt and the web manifest, so it names
 *  every product line and the place they are made rather than a slogan.
 *  "Manufactures" is owner-confirmed for all eight lines, and the owner wants
 *  both "flake cutter" and "granulator" used. */
export const SITE_DESCRIPTION =
  "Valnex Industries Private Limited manufactures industrial chillers, plastic auxiliary machinery and Ethylene Oxide (ETO) gas sterilizers in Ahmedabad, Gujarat, India across its Plastic Division and Med/Pharma Division, with UK installation and service support through group company VALNEX LTD.";

/** What the home page is, in the words a buyer searches with. The search
 *  result title, ahead of the brand. The tagline says nothing a search
 *  matches. */
export const SITE_HEADLINE =
  "Industrial Chiller Manufacturer in Ahmedabad, Gujarat, India";

/** The home page's search snippet. Kept under ~158 characters, where Google
 *  truncates; the long SITE_DESCRIPTION was cut off mid-list. */
export const SITE_META_DESCRIPTION =
  "Industrial chiller manufacturer in Ahmedabad, Gujarat, India. Air & water cooled chillers (2-65.5 TR), plastics machinery & ETO sterilizers by Valnex.";

/**
 * Facts that tie the website to the Google Business Profile / Maps listing.
 *
 * All optional and all omitted from structured data until filled: a wrong pin
 * or wrong opening hours on a map listing is materially worse than none, since
 * customers act on it. Fill these from the verified profile, not from a guess.
 */
export const BUSINESS = {
  /** Exact pin. Take it from the verified profile, or right-click the pin in
   *  Google Maps → the first menu item is "lat, lng". */
  geo: null as { latitude: number; longitude: number } | null,

  /** Canonical Maps URL of the listing, once verified. */
  mapUrl: null as string | null,

  /** e.g. [{ days: ["Monday", …, "Saturday"], opens: "09:30", closes: "18:30" }] */
  openingHours: [] as {
    days: string[];
    opens: string;
    closes: string;
  }[],

  /** Profiles Google can use to corroborate the same entity: LinkedIn,
   *  IndiaMART, Justdial, the Maps listing itself. */
  sameAs: [] as string[],
} as const;

export const CONTACT = {
  legalName: "Valnex Industries Private Limited",
  domain: "www.valnexindustries.com",
  email: "info@valnexindustries.com",
  phones: ["+91 7574848748", "+91 94294 81086"],
  servicePhone: "+91 91731 94131",
  address: {
    street: "3, Maruti Industrial Park-2, Dhamatvan Bakrol Road",
    locality: "Dhamatvan, Ahmedabad",
    region: "Gujarat",
    postalCode: "382435",
    country: "IN",
    /** Single-line form, as printed in the footer. */
    full: "3, Maruti Industrial Park-2, Dhamatvan Bakrol Road, Dhamatvan, Ahmedabad-382435, Gujarat, INDIA.",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Valnex+Industries+Private+Limited+3+Maruti+Industrial+Park-2+Dhamatvan+Bakrol+Road+Dhamatvan+Ahmedabad+382435",
  },
} as const;

/**
 * wa.me wants the number as digits only, country code first — it rejects the
 * "+", the spaces and the dashes that CONTACT.phones is formatted with.
 * Derived automatically from CONTACT.phones[0].
 */
export const WHATSAPP = {
  number: CONTACT.phones[0].replace(/\D/g, ""),
  message:
    "Hello Valnex Industries Private Limited, I would like to inquire about your equipment.",
} as const;

/**
 * Prefilled chat link, routed through this site so the click is recorded.
 */
export function whatsappHref(options?: { product?: string; from?: string }) {
  const params = new URLSearchParams();
  if (options?.product) params.set("product", options.product);
  if (options?.from) params.set("from", options.from);

  const query = params.toString();
  return query ? `/go/whatsapp?${query}` : "/go/whatsapp";
}

/** The raw wa.me URL, for places that must not go through a redirect --
 *  structured data, and the plain-text fallbacks a crawler reads. */
export function whatsappDirectHref(message: string = WHATSAPP.message) {
  return `https://wa.me/${WHATSAPP.number}?text=${encodeURIComponent(message)}`;
}

/**
 * Group entities across India and the United Kingdom.
 *
 * Unconfirmed fields (UK listing/exchange details, UK telephone, UK email,
 * UK VAT/EORI, operational office vs. registered office confirmation) stay null
 * or empty and are omitted from rendered UI, JSON-LD, and llms.txt until the
 * client confirms them.
 */
export interface GroupEntity {
  id: "valnex-india" | "valnex-uk";
  legalName: string;
  shortName: string;
  countryLabel: string;
  roleLabel: string;
  summary: string;
  href: string;
  registeredOffice: {
    street: string;
    locality: string;
    region: string;
    postalCode: string;
    country: string;
    full: string;
    mapsUrl: string;
  };
  registration: {
    companyNumber: string;
    jurisdiction: string;
    companyType: string;
    incorporated: string;
    registryUrl: string | null;
  };
  listing: {
    status: "private" | "public" | null;
    exchange: string | null;
    ticker: string | null;
    isin: string | null;
    profileUrl: string | null;
  };
  contact: {
    email: string | null;
    phones: readonly string[];
    hours: string | null;
  };
  services: readonly string[];
  /** Optional local path under /assets/uk/ once a verified UK photo is added. */
  media: {
    src: string | null;
    alt: string;
    caption: string;
  };
}

export const GROUP_ENTITIES: Record<"india" | "uk", GroupEntity> = {
  india: {
    id: "valnex-india",
    legalName: SITE_NAME,
    shortName: "Valnex India",
    countryLabel: "India · Ahmedabad, Gujarat",
    roleLabel: "Head Office & Manufacturing",
    summary:
      "Engineering, design and manufacturing of industrial chillers, plastics auxiliary machinery and pharmaceutical ETO sterilization systems at our Ahmedabad unit.",
    href: "/about",
    registeredOffice: {
      street: CONTACT.address.street,
      locality: CONTACT.address.locality,
      region: CONTACT.address.region,
      postalCode: CONTACT.address.postalCode,
      country: CONTACT.address.country,
      full: CONTACT.address.full,
      mapsUrl: CONTACT.address.mapsUrl,
    },
    registration: {
      companyNumber: "24AAICV2083K1Z3 (GSTIN)",
      jurisdiction: "India (Gujarat)",
      companyType: "Private Limited Company",
      incorporated: "5 August 2021",
      registryUrl: null,
    },
    listing: {
      status: "private",
      exchange: null,
      ticker: null,
      isin: null,
      profileUrl: null,
    },
    contact: {
      email: CONTACT.email,
      phones: CONTACT.phones,
      hours: null,
    },
    services: [
      "In-house engineering & R&D",
      "Industrial chiller & plastics auxiliary manufacturing",
      "Pharmaceutical ETO sterilizer manufacturing",
    ],
    media: {
      src: "/assets/about/team-group.webp",
      alt: "The Valnex Industries Private Limited team in Ahmedabad",
      caption: "Valnex Industries Private Limited · Dhamatvan, Ahmedabad",
    },
  },
  uk: {
    id: "valnex-uk",
    legalName: "VALNEX LTD",
    shortName: "Valnex UK",
    countryLabel: "United Kingdom · Harrow, England",
    roleLabel: "UK Group Company",
    summary:
      "Our UK group company, providing installation of industrial machinery and equipment, equipment repair and electrical installation.",
    href: "/uk",
    registeredOffice: {
      street: "34 Branksome Way",
      locality: "Harrow",
      region: "England",
      postalCode: "HA3 9SH",
      country: "GB",
      full: "34 Branksome Way, Harrow, England, HA3 9SH",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=VALNEX+LTD+34+Branksome+Way+Harrow+England+HA3+9SH",
    },
    registration: {
      companyNumber: "15764515",
      jurisdiction: "England & Wales",
      companyType: "Private Limited Company",
      incorporated: "6 June 2024",
      registryUrl: null,
    },
    listing: {
      status: "private",
      exchange: null,
      ticker: null,
      isin: null,
      profileUrl: null,
    },
    contact: {
      email: null,
      phones: [],
      hours: null,
    },
    services: [
      "Installation of industrial machinery and equipment",
      "Repair of equipment",
      "Electrical installation",
    ],
    media: {
      src: null,
      alt: "Greater London operations supporting VALNEX LTD in Harrow, England",
      caption: "United Kingdom Operations · Harrow, Greater London",
    },
  },
};

/**
 * Industrial supply & commissioning coverage across Gujarat belts, neighboring
 * Daman & Silvassa hubs, pan-India, and UK service via VALNEX LTD. Single
 * source of truth consumed by structured data, homepage, product pages, and llms.txt.
 */
export const SERVICE_REGION_CLUSTERS = [
  {
    region: "Ahmedabad & North Gujarat",
    places: [
      "Ahmedabad",
      "Gandhinagar",
      "Sanand",
      "Changodar",
      "Bavla",
      "Chiloda",
      "Dehgam",
      "Prantij",
      "Himmatnagar",
      "Idar",
      "Kalol",
      "Kadi",
      "Mehsana",
      "Patan",
      "Sidhpur",
    ],
  },
  {
    region: "South Gujarat, Daman & Silvassa",
    places: [
      "Vadodara",
      "Halol",
      "Bharuch",
      "Ankleshwar",
      "Surat",
      "Navsari",
      "Valsad",
      "Vapi",
      "Daman",
      "Silvassa",
    ],
  },
  {
    region: "Saurashtra & Kutch",
    places: [
      "Saurashtra",
      "Rajkot",
      "Morbi",
      "Jamnagar",
      "Bhavnagar",
      "Junagadh",
      "Gandhidham",
      "Mundra",
      "Kutch",
    ],
  },
  {
    region: "Countries & National Reach",
    places: [
      "Gujarat",
      "India (Pan-India supply)",
      "United Kingdom (VALNEX LTD)",
    ],
  },
] as const;

export const SCHEMA_CITIES = [
  "Ahmedabad",
  "Gandhinagar",
  "Sanand",
  "Changodar",
  "Bavla",
  "Chiloda",
  "Dehgam",
  "Prantij",
  "Himmatnagar",
  "Idar",
  "Kalol",
  "Kadi",
  "Mehsana",
  "Patan",
  "Sidhpur",
  "Vadodara",
  "Halol",
  "Bharuch",
  "Ankleshwar",
  "Surat",
  "Navsari",
  "Valsad",
  "Vapi",
  "Daman",
  "Silvassa",
  "Rajkot",
  "Morbi",
  "Jamnagar",
  "Bhavnagar",
  "Junagadh",
  "Gandhidham",
  "Mundra",
] as const;

