/**
 * Content for /about: one file for the copy and the photographs, so the page
 * components hold layout and motion only.
 *
 * The same rule as `lib/site.ts` applies. Every sentence here is either a
 * confirmed fact (founded 2021 in Ahmedabad, all eight lines made in-house,
 * the spec ranges in the catalogue) or the company's own voice already
 * published elsewhere on the site. A person's name or role renders only when
 * it is filled in, so an unnamed photo reads as a photo, never as a guess.
 */

interface AboutPhoto {
  src: string;
  /** Describe the people and the place, e.g. "Valnex founders on the assembly
   *  floor in Dhamatvan". Empty only for a purely decorative image. */
  alt: string;
  /** Shown under the photo when set. */
  name?: string;
  role?: string;
  /** Intrinsic size, for photos shown uncropped at their own aspect ratio. */
  width?: number;
  height?: number;
}

export const ABOUT_PHOTOS: {
  hero: AboutPhoto;
} = {
  /* The real team photograph, shown whole (3:2, never cropped). */
  hero: {
    src: "/assets/about/team-group.webp",
    alt: "The Valnex Industries Private Limited team in Ahmedabad, most in Valnex polo shirts",
    width: 1600,
    height: 1062,
  },
};

export const ABOUT_HERO = {
  title: ["Made in Ahmedabad.", "Since 2021."],
  lede: "We design and manufacture industrial process equipment and ETO sterilizers under one roof in Gujarat, with UK service support through VALNEX LTD.",
  /* Read under the photo once it has grown to fill the screen. */
  caption:
    "The Valnex team. Valnex Industries Private Limited was incorporated in Ahmedabad on 5 August 2021.",
};

/**
 * The story, written to be quotable on its own: each paragraph names the
 * company and says one thing a buyer or an answer engine can repeat without
 * the rest. Ranges come from the confirmed catalogue specs; change them with
 * `lib/products.ts`.
 */
export const ABOUT_STORY = {
  heading: "Built for the lines that cannot stop.",
  paragraphs: [
    "Valnex Industries Private Limited is an industrial equipment manufacturer in Ahmedabad, Gujarat. Incorporated on 5 August 2021, we serve both plastics processors and medical/pharmaceutical facilities: building the chillers, dryers, loaders, feeders, granulators, and laser markers around the press alongside Vertical and Horizontal Ethylene Oxide (ETO) gas sterilizers.",
    "Every Valnex machine is designed and manufactured in-house at our plant in Dhamatvan, on the Bakrol road outside Ahmedabad. Nothing in the range is bought in and rebadged, so the engineer who answers a question about a machine works where it is built.",
    "Our Plastic Division spans industrial chillers (2–65.5 TR), mould temperature controllers up to 180 °C, hot air dryers (60–800 L), flake cutters (100–1000 kg/h), hopper loaders, volumetric feeders, dehumidifiers, and 30 W / 50 W fibre laser markers. Our Med/Pharma Division builds ETO sterilizers (55 to 250 L with Warm 55 °C and Cold 38 °C cycles) alongside chillers, dehumidifiers, ETO cartridges, self-sealing pouches, and packing rolls.",
    "With group company VALNEX LTD (Harrow, England) handling UK installation, equipment repair, and electrical installation, every system is engineered in Ahmedabad and supported across India and the United Kingdom.",
  ],
};

/** Shown with the product lines: who the range is for, in one paragraph. */
export const ABOUT_LINES_LEDE =
  "Every line below is designed and built at the Dhamatvan plant. Each page lists the confirmed specifications, the processes the machine is built for and the catalogue sheet the figures come from.";

/** Plain questions with plain answers, so the facts a buyer (or an answer
 *  engine) looks for first sit in one place in the page text. Deliberately
 *  not marked up as FAQPage: Google no longer shows FAQ rich results, and the
 *  value here is the text itself. */
export const ABOUT_QUESTIONS_HEADING =
  "Valnex Industries Private Limited at a glance.";

export const ABOUT_VISION = {
  /* DRAFT: the owner to confirm or rewrite this sentence before merge. */
  statement:
    "Industrial and pharmaceutical plants running on precision process equipment designed and built in India.",
  principles: [
    {
      title: "One roof",
      body: "Thermal, materials and automation are designed and built together, so every system is validated before it reaches your line.",
    },
    {
      title: "An engineer reads every inquiry",
      body: "Your inquiry goes to the engineer who owns that product line, not to a queue.",
    },
    {
      title: "Bench, then line",
      body: "Every program is proved on the bench first, then on the line.",
    },
  ],
};
