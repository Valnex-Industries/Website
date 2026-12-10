import type { ProductSlug } from "@/lib/products";

/**
 * Single source of truth for Valnex manufacturing divisions, categories,
 * processing workflows, and ETO sterilization engineering specifications
 * sourced from VALNEX-Website-v4-Division.html.
 */

export const DIVISION_SLUGS = ["plastic", "pharmaceutical"] as const;

export type DivisionSlug = (typeof DIVISION_SLUGS)[number];

export interface DivisionCategory {
  id: string;
  name: string;
  summary: string;
  productSlugs: readonly ProductSlug[];
  note?: string;
}

export interface DivisionProcess {
  id: string;
  name: string;
  summary: string;
  productSlugs: readonly ProductSlug[];
}

export interface DivisionMetric {
  label: string;
  value: string;
}

export interface Division {
  slug: DivisionSlug;
  index: string;
  title: string;
  shortLabel: string;
  eyebrow: string;
  headline: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  metrics: readonly DivisionMetric[];
  categories: readonly DivisionCategory[];
  processes: readonly DivisionProcess[];
  primaryProductSlugs: readonly ProductSlug[];
  crossDivisionProductSlugs: readonly ProductSlug[];
}

export const ETO_CYCLE_STAGES = [
  {
    step: "01",
    title: "Air Removal From Chamber",
    detail:
      "Initial vacuum pulls air from the chamber before conditioning so gas can penetrate sealed packs and narrow lumens.",
  },
  {
    step: "02",
    title: "Vacuum Leakage Test",
    detail:
      "Verifies chamber seal integrity under vacuum prior to introducing humidity or Ethylene Oxide gas.",
  },
  {
    step: "03",
    title: "Inject Relative Humidity",
    detail:
      "Conditions the load with controlled moisture to support reliable EO sterilization efficacy.",
  },
  {
    step: "04",
    title: "Sterilization Stage: EO Gas Exposure",
    detail:
      "Instruments and sealed products are exposed to Ethylene Oxide gas at the selected Warm (55 °C) or Cold (38 °C) cycle.",
  },
  {
    step: "05",
    title: "Gas Removal From Chamber",
    detail:
      "Flushes Ethylene Oxide molecules out of the chamber after the exposure dwell finishes.",
  },
  {
    step: "06",
    title: "Aeration Stage",
    detail:
      "Post-exposure aeration removes residual EO before the automatic display-locked door is released.",
  },
] as const;

export const ETO_CYCLE_MODES = [
  {
    id: "warm",
    label: "Warm Cycle",
    temp: "55 °C",
    summary:
      "Pre-programmed 55 °C Ethylene Oxide sterilization cycle for heat-tolerant medical plastics, surgical kits, and sterile packaging.",
  },
  {
    id: "cold",
    label: "Cold Cycle",
    temp: "38 °C",
    summary:
      "Pre-programmed 38 °C low-temperature Ethylene Oxide cycle for delicate, heat-sensitive, or moisture-sensitive medical and electronic instruments.",
  },
] as const;

export const ETO_FEATURES = [
  {
    title: "Pre-Programmed Cycle",
    detail:
      "Warm Cycle (55 °C) and Cold Cycle (38 °C). Displays cycle stage, cycle temperature, door status, and elapsed gas exposure and aeration times.",
  },
  {
    title: "USB",
    detail: "USB ports for cycle record storage and batch data transfer.",
  },
  {
    title: "Door Locking System",
    detail:
      "Automatic door interlocking that can be opened and closed solely from the touch display.",
  },
  {
    title: "Thermal Printer",
    detail: "Built-in thermal printer delivers physical cycle batch printouts.",
  },
  {
    title: "Vacuum System",
    detail:
      "Oil-free vacuum pump integrated on board; no external vacuum compressor required.",
  },
] as const;

export const ETO_REGULATED_FIELDS = [
  "Medical & Healthcare Industry",
  "Biotech & Pharmaceutical Manufacturing",
  "Food Industry (where local regulations permit)",
  "Electronics Industry",
  "Cosmetics & Personal Care",
  "Aerospace & Defence",
  "Research & Development",
] as const;

export const DIVISIONS: readonly Division[] = [
  {
    slug: "plastic",
    index: "01",
    title: "Plastic Division",
    shortLabel: "Plastic Division",
    eyebrow: "01 · Plastic Processing & Auxiliary Systems",
    headline: "Auxiliary equipment built for every stage around the press.",
    summary:
      "Eight core product lines across six functional categories (process cooling, mould temperature control, drying and dehumidification, conveying and dosing, granulation, and on-the-fly laser marking), built in-house in Ahmedabad for injection moulding, blow moulding, extrusion, and recycling lines.",
    seoTitle:
      "Plastic Auxiliary & Chiller Manufacturer, Gujarat | Valnex",
    seoDescription:
      "Industrial chillers, mould temperature controllers, dryers, dehumidifiers, hopper loaders, feeders, flake cutters & laser markers made in Ahmedabad, Gujarat, India.",
    metrics: [
      { label: "Product lines", value: "8 systems (9 v4 machine families)" },
      { label: "Cooling capacity", value: "2 – 59 TR air / 2.7 – 65.5 TR water" },
      { label: "Granulation & drying", value: "100 – 1000 kg/h · 60 – 800 L" },
      { label: "Manufacturing", value: "Ahmedabad, India · UK installation via VALNEX LTD" },
    ],
    categories: [
      {
        id: "process-cooling",
        name: "Process Cooling",
        summary:
          "Air cooled (VI02A–VI060A, 14 models) and water cooled (VI02W–VI060W, 14 models) chillers with evaporator, compressors, condenser, and operating controls in one skidded package.",
        productSlugs: ["chillers"],
      },
      {
        id: "mould-temperature-control",
        name: "Mould Temperature Control",
        summary:
          "Oil circulating (VAL-O-3 to VAL-O-18, up to 180 °C) and water circulating (VAL-W-3 to VAL-W-18, up to 95 °C) mould temperature controllers from 3 to 18 kW.",
        productSlugs: ["mould-temp"],
      },
      {
        id: "drying-dehumidification",
        name: "Drying & Dehumidification",
        summary:
          "Hot air hopper dryers from 60 to 800 litres and SS 304 industrial dehumidifiers extracting 200 to 500 litres per day.",
        productSlugs: ["hot-air-dryer", "dehumidifier"],
      },
      {
        id: "conveying-dosing",
        name: "Conveying & Dosing",
        summary:
          "Vacuum hopper loaders (30–1200 kg/h) and five-screw volumetric masterbatch dosing systems (0.004–73 kg/h).",
        productSlugs: ["hopper-loader", "volumetric-feeder"],
      },
      {
        id: "granulator",
        name: "Granulation / Size Reduction",
        summary:
          "Flake cutters for beside-the-press and central plastic scrap recovery from 100 to 1000 kg/h.",
        productSlugs: ["flake-cutter"],
      },
      {
        id: "laser-marking",
        name: "Laser Marking",
        summary:
          "30 W and 50 W online pulsed fibre laser marking machines for on-the-fly coding on LLDP, drip, HDPE, and PVC.",
        productSlugs: ["laser-marking"],
      },
    ],
    processes: [
      {
        id: "injection-moulding",
        name: "Injection Moulding",
        summary:
          "Cooling, mould temperature control, drying, loading, dosing, and scrap regrind around the press.",
        productSlugs: [
          "chillers",
          "mould-temp",
          "hot-air-dryer",
          "dehumidifier",
          "hopper-loader",
          "volumetric-feeder",
          "flake-cutter",
        ],
      },
      {
        id: "blow-moulding",
        name: "Blow Moulding",
        summary: "Auxiliary cooling, drying, conveying, dosing, and regrind for blow moulding lines.",
        productSlugs: [
          "chillers",
          "hot-air-dryer",
          "dehumidifier",
          "hopper-loader",
          "volumetric-feeder",
          "flake-cutter",
        ],
      },
      {
        id: "extrusion",
        name: "Extrusion: Pipe, Drip & Profile",
        summary:
          "Continuous process cooling and material preparation paired with on-the-fly laser marking.",
        productSlugs: [
          "chillers",
          "hot-air-dryer",
          "hopper-loader",
          "volumetric-feeder",
          "laser-marking",
        ],
      },
      {
        id: "plastic-recycling",
        name: "Plastic Recycling",
        summary: "Size reduction, pre-drying, and pneumatic conveying for reprocessing plastic scrap.",
        productSlugs: ["flake-cutter", "hot-air-dryer", "hopper-loader"],
      },
    ],
    primaryProductSlugs: [
      "chillers",
      "mould-temp",
      "hot-air-dryer",
      "dehumidifier",
      "hopper-loader",
      "volumetric-feeder",
      "flake-cutter",
      "laser-marking",
    ],
    crossDivisionProductSlugs: [],
  },
  {
    slug: "pharmaceutical",
    index: "02",
    title: "Med/Pharma Division",
    shortLabel: "Med/Pharma Division",
    eyebrow: "02 · Med/Pharma Division",
    headline: "Low-temperature ETO sterilization, process utilities and consumables.",
    summary:
      "Vertical (55-250 L) and horizontal (55-125 L) Ethylene Oxide (ETO) gas sterilizers engineered for medical devices, hospital CSSDs, and pharmaceutical manufacturing, categorized alongside process chillers, SS 304 dehumidifiers, ETO cartridges, self-sealing pouches, and packing rolls.",
    seoTitle:
      "Med/Pharma Division: ETO Sterilizers, Chillers & Consumables | Valnex",
    seoDescription:
      "Vertical & horizontal ETO gas sterilizers (55-250 L), process chillers, SS 304 dehumidifiers, ETO cartridges, self-sealing pouches & packing rolls built by Valnex, Ahmedabad.",
    metrics: [
      { label: "ETO model ranges", value: "VAL-ETO-EDGE & VAL-ETO-PRO (10 models)" },
      { label: "Chamber volumes", value: "55 – 250 L (2.0 – 9.0 FT)" },
      { label: "Process utilities", value: "Air/Water Chillers & SS 304 Dehumidifiers" },
      { label: "Consumables", value: "ETO Cartridges · Self-Sealing Pouches · Packing Rolls" },
    ],
    categories: [
      {
        id: "eto-sterilization",
        name: "ETO Gas Sterilizers",
        summary:
          "Floor-standing vertical (7 models, 55–250 L) and compact horizontal (3 models, 55–125 L) Ethylene Oxide sterilizers with touch control, USB export, thermal printer, and oil-free vacuum pump.",
        productSlugs: ["eto-sterilizer-vertical", "eto-sterilizer-horizontal"],
      },
      {
        id: "cleanroom-utilities",
        name: "Chillers & Dehumidifiers",
        summary:
          "Cross-division SS 304 dehumidifiers for moisture-sensitive powders, tablets, and capsules, plus Air & Water Cooled Chillers for accurate process water control.",
        productSlugs: ["chillers", "dehumidifier"],
        note: "Categorized for Med/Pharma utilities and shared with Plastic Division.",
      },
      {
        id: "sterilization-consumables",
        name: "Cartridges, Pouches & Packing Rolls",
        summary:
          "Sterilization consumables categorized under Med/Pharma Division: ETO cartridges, self-sealing pouches, and sterilization packing rolls.",
        productSlugs: ["eto-cartridges", "self-sealing-pouches", "packing-rolls"],
      },
    ],
    processes: [
      {
        id: "medical-device-sterilization",
        name: "Medical Device & Hospital Sterilization",
        summary:
          "Single-use syringes, catheters, IV sets, surgical kits, and heat-sensitive hospital CSSD endoscopes sterilized inside sealed final packs.",
        productSlugs: [
          "eto-sterilizer-vertical",
          "eto-sterilizer-horizontal",
          "eto-cartridges",
          "self-sealing-pouches",
          "packing-rolls",
        ],
      },
      {
        id: "pharma-biotech",
        name: "Pharmaceutical & Biotech Manufacturing",
        summary:
          "Low-temperature EO sterilization of packaging and components paired with SS 304 humidity control, process water cooling, and sterile packaging rolls.",
        productSlugs: [
          "eto-sterilizer-vertical",
          "eto-sterilizer-horizontal",
          "dehumidifier",
          "chillers",
          "self-sealing-pouches",
          "packing-rolls",
        ],
      },
      {
        id: "lab-food-cosmetics",
        name: "Laboratory, Food, Cosmetics & Electronics",
        summary:
          "Research lab plasticware, cosmetics, electronics, aerospace parts, and dry food ingredients where local food regulations permit ETO.",
        productSlugs: [
          "eto-sterilizer-horizontal",
          "eto-sterilizer-vertical",
          "dehumidifier",
          "eto-cartridges",
        ],
      },
    ],
    primaryProductSlugs: [
      "eto-sterilizer-vertical",
      "eto-sterilizer-horizontal",
      "eto-cartridges",
      "self-sealing-pouches",
      "packing-rolls",
    ],
    crossDivisionProductSlugs: ["chillers", "dehumidifier"],
  },
];

export function divisionHref(slug: DivisionSlug): string {
  return `/divisions/${slug}`;
}

export function getDivision(slug: string): Division | undefined {
  return DIVISIONS.find((division) => division.slug === slug);
}
