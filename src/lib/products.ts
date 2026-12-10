/**
 * The product catalogue — the single source of truth for what Valnex makes.
 *
 * The nav links, the homepage grid, the mega menu, the mobile drawer, the
 * footer, the product pages and the inquiry form's product chips are all
 * derived from this array. Adding a product means adding one entry here.
 *
 * `summary`, `description`, `specs` and `applications` are the slots the
 * company product documents fill. Anything still empty renders as nothing
 * rather than as filler: a product page simply omits a block it has no data
 * for, so an unfinished entry looks unfinished instead of looking wrong.
 */

import type { DivisionSlug } from "@/lib/divisions";

/** Declared as a literal tuple so `ProductSlug` stays a union rather than
 *  widening to `string`. The inquiry form's `InquiryProduct` builds on it. */
export const PRODUCT_SLUGS = [
  "chillers",
  "flake-cutter",
  "hopper-loader",
  "laser-marking",
  "volumetric-feeder",
  "mould-temp",
  "dehumidifier",
  "hot-air-dryer",
  "eto-sterilizer-vertical",
  "eto-sterilizer-horizontal",
  "eto-cartridges",
  "self-sealing-pouches",
  "packing-rolls",
  "hot-air-hopper-loader",
] as const;

export type ProductSlug = (typeof PRODUCT_SLUGS)[number];

/** Product slugs kept hidden until final details and assets are ready. */
export const HIDDEN_PRODUCT_SLUGS: ReadonlySet<ProductSlug> = new Set<ProductSlug>([
  "eto-cartridges",
  "self-sealing-pouches",
  "packing-rolls",
]);

export interface ProductImage {
  file_path: string;
  alt: string;
  width: number | null;
  height: number | null;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  /** URL token. Doubles as the inquiry form's product value. */
  slug: ProductSlug;
  /** Zero-padded position, shown on the homepage cards. */
  index: string;
  /** Primary manufacturing division. */
  division?: DivisionSlug;
  /** Divisions where this line is applicable (e.g. chillers & dehumidifier serve both). */
  subDivisions?: readonly DivisionSlug[];
  title: string;
  /** One line. Used on cards and as the page meta description. */
  summary: string;
  /** Body copy for the product page. Empty until the documents land. */
  description: string;
  /**
   * Either an ImageKit path (`/products/…`) or a legacy `public/` path
   * (`/assets/…`). `CdnImage` tells them apart and picks the right pipeline,
   * so nothing downstream has to know which it got.
   */
  image: string;
  /** From the media library. Empty for a legacy `public/` image. */
  imageAlt?: string;
  /** Intrinsic dimensions, when known. Absent for legacy images, which is why
   *  the render path still uses `fill` rather than width/height. */
  imageWidth?: number | null;
  imageHeight?: number | null;
  gallery?: string[];
  galleryAssets?: ProductImage[];
  tags: string[];
  specs: ProductSpec[];
  applications: string[];
  /**
   * The catalogue page this product's `specs` were read off, as a full-page
   * image in `public/catalog/spec-sheets/`.
   *
   * `specs` can only hold flat label/value pairs, but the printed catalogue
   * specifies each machine as a matrix — fourteen chiller models against six
   * attributes. Reducing that to "2 - 59 TR" is the right thing to show on a
   * product page and the wrong thing to quote from, so the page links the
   * sheet the range came from. Absent for the products whose catalogue page
   * was never scanned — their per-model tables are transcribed in
   * docs/catalog-source/specifications.md instead.
   */
  specSheet?: string;
  /**
   * When the portal last saved this product's row (ISO 8601). Absent for the
   * compile-time catalogue, which has no honest edit date — the sitemap omits
   * `lastmod` rather than claiming one.
   */
  updatedAt?: string;
}

/**
 * All eight are filled from Valnex catalogue data: the five scanned spreads,
 * and the New Catalogue 2025, which also covers the water-cooled chiller, the
 * hopper loader, the volumetric feeder and the dehumidifier, and completes the
 * rows the scans cut off (the hot air dryer's VAL-800, for one).
 *
 * Every figure below is a range across a model series that the catalogue
 * specifies model by model. The narrowing is deliberate — see `specSheet` — and
 * no figure is rounded, invented or carried over from the parallel
 * `website-2` project, whose spec tables contradict the catalogue. The
 * reasoning and the full transcribed matrices are in docs/catalog-source/.
 *
 * `image` is the canonical product artwork used by the orbit, navigation and
 * product page. Every seeded image is square, so each surface can preserve the
 * complete frame without maintaining a second crop or gallery.
 */
const ALL_PRODUCTS: Product[] = [
  {
    slug: "chillers",
    index: "01",
    division: "plastic",
    subDivisions: ["plastic", "pharmaceutical"],
    title: "Air/Water Cooled Chillers",
    summary:
      "Industrial cooling systems designed for precision temperature control and maximum uptime.",
    description:
      "Two fourteen-model series on one integral skidded design: air-cooled from 2 to 59 TR and water-cooled from 2.7 to 65.5 TR. Every unit pairs its compressor with an integrated process pump and water tank, so the machine arrives as one skid rather than as a chiller plus a pump set to be matched on site. Both series run on R-22, R-407C or R-410; the water-cooled models reject heat to a cooling tower of 5 to 85 TR.",
    image: "/products/product-chillers.webp",
    gallery: [],
    tags: ["Air Cooled", "Water Cooled", "Thermal"],
    specs: [
      { label: "Air-cooled models", value: "VI 02A – VI060A (14)" },
      { label: "Water-cooled models", value: "VI02W – VI060W (14)" },
      { label: "Cooling capacity", value: "2 – 59 TR air / 2.7 – 65.5 TR water" },
      { label: "Refrigerant", value: "R-22 / R-407C / R-410" },
      { label: "Process pump", value: "0.46 – 7.5 kW" },
      { label: "Process pump flow", value: "55 – 880 LPM" },
      { label: "Max. pressure", value: "2.4 – 5.6 bar" },
      { label: "Water tank", value: "40 – 1000 L" },
      { label: "Condenser cooling tower", value: "5 – 85 TR (water-cooled)" },
    ],
    applications: [
      "Injection moulding",
      "Blow moulding",
      "Extrusion",
      "General process cooling",
    ],
    specSheet: "/catalog/spec-sheets/air-cooled-chiller.webp",
  },
  {
    slug: "flake-cutter",
    index: "02",
    division: "plastic",
    subDivisions: ["plastic"],
    title: "Flake Cutter",
    summary:
      "High-performance size reduction equipment for consistent, clean flake processing.",
    description:
      "Ten models across two series: seven sized by grinding chamber, from a 230 × 200 mm beside-the-press unit to a 960 × 610 mm central granulator, and three rated by motor. Throughput runs from 100 to 1000 kg/h against a 8 – 12 mm screen, so runners and rejects come back as regrind at a size the machine that made them can take.",
    image: "/products/product-flake-cutter.webp",
    gallery: [],
    tags: ["Size Reduction", "Processing"],
    specs: [
      { label: "Models", value: "VAL-230 – VAL-960, VAL-10/15/20 HP (10)" },
      { label: "Throughput", value: "100 – 1000 kg/h" },
      { label: "Grinding chamber", value: "230×200 – 960×610 mm" },
      { label: "Motor", value: "4 – 57 kW (5 – 75 HP)" },
      { label: "Rotary cutters", value: "6 – 30" },
      { label: "Screen mesh", value: "8 – 12 mm" },
      { label: "Max. cutting thickness", value: "1.5 – 14 mm" },
    ],
    applications: [
      "Beside-the-press regrind",
      "Central granulation",
      "Runner and reject recovery",
    ],
    specSheet: "/catalog/spec-sheets/flake-cutter.webp",
  },
  {
    slug: "hopper-loader",
    index: "03",
    division: "plastic",
    subDivisions: ["plastic"],
    title: "Vacuum Hopper Loader",
    summary:
      "Vacuum hopper loaders from 30 to 1200 kg/h for conveying granules straight to the machine.",
    description:
      "Six vacuum loaders, from a 6-litre single-phase unit conveying 30 kg/h to an 85-litre receiver conveying 1200 kg/h. The VAL-02 runs on 230 V single phase; every other model runs on 415 V three phase, with the vacuum blower sized from 0.9 to 7.5 kW. Automatic filter cleaning, a ratio valve, positive discharge, a common line valve, a photo-electric material sensor and an intermediate hopper are available as options.",
    image: "/products/product-vacuum-hopper-loader.webp",
    gallery: [],
    tags: ["Material Handling", "Automation"],
    specs: [
      { label: "Models", value: "VAL-02 – VAL-32 (6)" },
      { label: "Nominal throughput", value: "30 – 1200 kg/h" },
      { label: "Receiver volume", value: "6 – 85 L" },
      { label: "Vacuum blower", value: "0.9 – 7.5 kW" },
      { label: "Material / vacuum line", value: '1.5" – 4"' },
      { label: "Supply", value: "230 V 1-phase (VAL-02) / 415 V 3-phase" },
      { label: "Compressed air", value: "28.3 L/min at 5.51 bar" },
    ],
    applications: [
      "Conveying granules to the machine hopper",
      "Feeding injection moulding and extrusion machines",
      "Proportional loading of virgin and regrind (ratio valve)",
    ],
  },
  {
    slug: "laser-marking",
    index: "04",
    division: "plastic",
    subDivisions: ["plastic"],
    title: "Laser Marking Machine",
    summary:
      "High-speed, precision marking systems for permanent part identification and traceability.",
    description:
      "A 30 W or 50 W pulsed fibre laser on a floor-standing cabinet, built to mark product moving past it rather than parts placed under it. Air-cooled with no consumables, a touch control system and a centrifugal fume extractor; the two models are identical apart from laser power.",
    image: "/products/product-laser-marking.webp",
    gallery: [],
    tags: ["Marking", "Traceability"],
    specs: [
      { label: "Models", value: "VAL-30 / VAL-50" },
      { label: "Laser type", value: "Pulsed fibre, 1064 nm" },
      { label: "Laser power", value: "30 W / 50 W" },
      { label: "Marking area", value: "150 × 150 mm" },
      { label: "Marking type", value: "On-the-fly" },
      { label: "Materials", value: "LLDP / DRIP / HDPE / PVC" },
      { label: "Min. marking height", value: "0.1 mm" },
      { label: "Supply", value: "220 V AC, 50–60 Hz, 750 W" },
    ],
    applications: [
      "In-line coding on moving product",
      "Batch and traceability codes",
      "Permanent part identification",
    ],
    specSheet: "/catalog/spec-sheets/laser-marking.webp",
  },
  {
    slug: "volumetric-feeder",
    index: "05",
    division: "plastic",
    subDivisions: ["plastic"],
    title: "Volumetric Feeder",
    summary:
      "Volumetric masterbatch dosing from 0.004 to 73 kg/h, in five screw sizes.",
    description:
      "A screw-driven volumetric doser for masterbatch and additives. Five screw sizes cover 0.004 to 73 kg/h, from a 3/8 × 1/4 screw for the lightest additions to a 1 × 1 screw at the top of the range, all fed from a 20-litre hopper. The feeder weighs 19 kg, and its separate control panel runs on 230 V AC at 1 A.",
    image: "/products/product-volumetric-feeder.webp",
    gallery: [],
    tags: ["Dosing", "Feeding"],
    specs: [
      { label: "Models", value: "VAL 1 – VAL 5 (5)" },
      { label: "Dosing capacity", value: "0.004 – 73 kg/h" },
      { label: "Screw size", value: "3/8 × 1/4 – 1 × 1" },
      { label: "Hopper capacity", value: "20 L" },
      { label: "Feeder weight", value: "19 kg" },
      { label: "Control panel (H × W × D)", value: "300 × 230 × 160 mm" },
      { label: "Supply", value: "230 V AC, 50/60 Hz, 1 A" },
    ],
    applications: ["Masterbatch dosing", "Additive dosing"],
  },
  {
    slug: "mould-temp",
    index: "06",
    division: "plastic",
    subDivisions: ["plastic"],
    title: "Temperature Control Unit",
    summary:
      "Critical thermal regulation units to maintain precise mould conditions.",
    description:
      "Two series on one frame: five oil-circulating models reaching 180 °C and four water-circulating models reaching 95 °C. Choice of medium is set by the temperature the process needs rather than by unit size, so a water model and an oil model of the same heating capacity share their pump, flow and tank.",
    image: "/products/product-temperature-control-unit.webp",
    gallery: [],
    tags: ["Thermal", "Regulation"],
    specs: [
      { label: "Models", value: "VAL-O-3 – VAL-O-18, VAL-W-3 – VAL-W-18 (9)" },
      { label: "Circulating media", value: "Oil / Water" },
      { label: "Max. temperature", value: "180 °C oil / 95 °C water" },
      { label: "Heating capacity", value: "3 – 18 kW" },
      { label: "Nominal cooling capacity", value: "20 – 28 kW" },
      { label: "Pump motor", value: "0.5 – 2.2 kW at 3.8 – 5 bar" },
      { label: "Flow rate", value: "65 – 150 LPM" },
      { label: "Tank volume", value: "16 – 45 L" },
      { label: "Supply", value: "415 V, 50 Hz, 3-phase" },
    ],
    applications: ["Injection moulding", "Die casting", "Extrusion"],
    specSheet: "/catalog/spec-sheets/mould-temp-controller.webp",
  },
  {
    slug: "dehumidifier",
    index: "07",
    division: "plastic",
    subDivisions: ["plastic", "pharmaceutical"],
    title: "Dehumidifier",
    summary:
      "SS 304 industrial dehumidifiers extracting 200 to 500 litres of moisture a day.",
    description:
      "Three floor-standing models on an SS 304 structure, rated at 200, 300 and 500 litres a day at 30 °C and 80 % RH, and sized for 1600 to 3000 sq ft of non-air-conditioned floor. Each runs a reciprocating three-phase compressor on R22 or R407, moves 2500 to 5400 m³/h of air through a 20-micron filter, and collects condensate in its own stainless tank with a drain connection.",
    image: "/products/product-dehumidifier.webp",
    gallery: [],
    tags: ["Moisture Control", "Drying"],
    specs: [
      { label: "Models", value: "VI 2DH / VI 3DH / VI 5DH" },
      { label: "Moisture extraction", value: "200 – 500 L/day at 30 °C, 80 % RH" },
      { label: "Coverage (non-AC)", value: "1600 – 3000 sq ft" },
      { label: "Air flow", value: "2500 – 5400 m³/h" },
      { label: "Compressor", value: "Reciprocating, 3-phase" },
      { label: "Refrigerant", value: "R22 / R407" },
      { label: "Filter", value: "20 micron" },
      { label: "Structure", value: "SS 304" },
      { label: "Supply", value: "440 V AC, 50 Hz" },
    ],
    applications: [
      "Humidity control on production floors",
      "Moisture protection in material storage",
    ],
  },
  {
    slug: "hot-air-dryer",
    index: "08",
    division: "plastic",
    subDivisions: ["plastic"],
    title: "Hot Air Hopper Dryer",
    summary:
      "Hopper dryers from 60 to 800 litres for consistent pre-drying ahead of the press.",
    description:
      "Eight insulated hopper dryers, 60 to 800 litres, each with its own heater bank and blower sized to the hopper. They drive surface moisture off granules before processing, which is what keeps splay and voids out of the part. All models run on a 415 V three-phase supply.",
    image: "/products/product-hot-air-hopper-loader.webp",
    gallery: [],
    tags: ["Drying", "Material Preparation"],
    specs: [
      { label: "Models", value: "VAL-50 – VAL-800 (8)" },
      { label: "Hopper capacity", value: "60 – 800 L" },
      { label: "Heater capacity", value: "2.7 – 18 kW" },
      { label: "Blowing power", value: "90 – 750 W" },
      { label: "Height", value: "1040 – 2260 mm" },
      { label: "Supply", value: "415 V, 3-phase" },
    ],
    applications: ["Injection moulding", "Extrusion", "Blow moulding"],
    specSheet: "/catalog/spec-sheets/hot-air-dryer.webp",
  },
  {
    slug: "eto-sterilizer-vertical",
    index: "09",
    division: "pharmaceutical",
    subDivisions: ["pharmaceutical"],
    title: "Vertical ETO Sterilizer",
    summary:
      "Floor-standing Ethylene Oxide gas sterilizers from 55 to 250 L with Warm (55 °C) and Cold (38 °C) cycles.",
    description:
      "Seven floor-standing Ethylene Oxide gas sterilizer models from VAL-ETO-EDGE 55L to VAL-ETO-PRO 250L (2.0 to 9.0 FT chamber volume) for medical devices, pharmaceuticals, and heat- or moisture-sensitive products. Each 230 V unit runs a pre-programmed six-stage cycle with Warm (55 °C) and Cold (38 °C) modes, an automatic display-locked door, USB batch record storage, a built-in thermal printer, and an oil-free vacuum pump.",
    image: "/assets/eto/eto-vertical.webp",
    gallery: [
      "/assets/eto/eto-vertical.webp",
      "/assets/eto/eto-vertical-front.webp",
    ],
    tags: ["Pharmaceutical", "ETO Sterilization", "Vertical"],
    specs: [
      { label: "Models", value: "VAL-ETO-EDGE 55L – VAL-ETO-PRO 250L (7)" },
      { label: "Chamber volume", value: "55 – 250 L (2.0 – 9.0 FT)" },
      { label: "Chamber dimension", value: '12" × 12" × 24" – 18" × 18" × 48"' },
      { label: "Power", value: "1.5 – 3.0 kW" },
      { label: "Voltage", value: "230 V" },
      { label: "Sterilization cycles", value: "Warm 55 °C / Cold 38 °C (6 stages)" },
      { label: "Vacuum & controls", value: "Oil-free vacuum pump · Touch display · USB · Thermal printer" },
    ],
    applications: [
      "Single-use medical device sterilization (syringes, catheters, IV sets, surgical kits)",
      "Hospital CSSD & surgical centre heat-sensitive instruments",
      "Pharmaceutical & biotech sterile packaging and closures",
      "Electronics, cosmetics, research labs & regulated dry food ingredients",
    ],
  },
  {
    slug: "eto-sterilizer-horizontal",
    index: "10",
    division: "pharmaceutical",
    subDivisions: ["pharmaceutical"],
    title: "Horizontal ETO Sterilizer",
    summary:
      "Compact horizontal Ethylene Oxide gas sterilizers (55–125 L) for hospitals, CSSDs, and laboratories.",
    description:
      "Three compact horizontal Ethylene Oxide gas sterilizer models (VAL-ETO-EDGE 55L, 85L, and 125L; 2.0 to 4.5 FT chamber volume) designed for hospitals, central sterile services departments (CSSDs), and laboratories. Built around a 230 V, 1.5–2.0 kW chassis with pre-programmed Warm (55 °C) and Cold (38 °C) six-stage cycles, automatic display-locked door, USB data transfer, built-in thermal printer, and an oil-free vacuum pump.",
    image: "/assets/eto/eto-horizontal.webp",
    gallery: [
      "/assets/eto/eto-horizontal.webp",
      "/assets/eto/eto-horizontal-front.webp",
    ],
    tags: ["Pharmaceutical", "ETO Sterilization", "Horizontal"],
    specs: [
      { label: "Models", value: "VAL-ETO-EDGE 55L / 85L / 125L (3)" },
      { label: "Chamber volume", value: "55 – 125 L (2.0 – 4.5 FT)" },
      { label: "Chamber dimension", value: '12" × 12" × 24" – 12" × 12" × 54"' },
      { label: "Power", value: "1.5 – 2.0 kW" },
      { label: "Voltage", value: "230 V" },
      { label: "Sterilization cycles", value: "Warm 55 °C / Cold 38 °C (6 stages)" },
      { label: "Vacuum & controls", value: "Oil-free vacuum pump · Touch display · USB · Thermal printer" },
    ],
    applications: [
      "Hospital CSSD & surgical centres (endoscopes, plastic & electronic instruments)",
      "Research & laboratory plasticware sterilization",
      "Pharmaceutical & biotech heat-sensitive components",
    ],
  },
  {
    slug: "eto-cartridges",
    index: "11",
    division: "pharmaceutical",
    subDivisions: ["pharmaceutical"],
    title: "ETO Cartridges",
    summary:
      "Single-use Ethylene Oxide gas sterilizer cartridges for medical and pharmaceutical sterilization cycles.",
    description: "",
    image: "",
    gallery: [],
    tags: ["Med/Pharma", "Consumables", "ETO Sterilization"],
    specs: [],
    applications: [],
  },
  {
    slug: "self-sealing-pouches",
    index: "12",
    division: "pharmaceutical",
    subDivisions: ["pharmaceutical"],
    title: "Self-Sealing Pouches",
    summary:
      "Medical-grade self-sealing ETO sterilization pouches with chemical process indicators for sterile packaging.",
    description: "",
    image: "",
    gallery: [],
    tags: ["Med/Pharma", "Consumables", "Sterile Packaging"],
    specs: [],
    applications: [],
  },
  {
    slug: "packing-rolls",
    index: "13",
    division: "pharmaceutical",
    subDivisions: ["pharmaceutical"],
    title: "Packing Rolls",
    summary:
      "Flat and gusseted ETO sterilization packing rolls in medical-grade paper and film for sterile instrument wrapping.",
    description: "",
    image: "",
    gallery: [],
    tags: ["Med/Pharma", "Consumables", "Sterile Packaging"],
    specs: [],
    applications: [],
  },
];

export const PRODUCTS: Product[] = ALL_PRODUCTS.filter(
  (product) => !HIDDEN_PRODUCT_SLUGS.has(product.slug),
);

/**
 * Search-result text for each product page: the `<title>` and meta
 * description, kept apart from `title`/`summary` because those also drive the
 * H1, cards and menus, where "Industrial Chiller Manufacturer, Ahmedabad" would
 * read as clutter.
 *
 * Every figure is copied from that product's confirmed `specs`; change them
 * together. A product with no entry here (one added in the portal later)
 * falls back to its `title` and `summary`.
 */
export const PRODUCT_SEO: Partial<
  Record<ProductSlug, { title: string; description: string }>
> = {
  chillers: {
    title: "Industrial Chiller Manufacturer in Ahmedabad, Gujarat | Valnex",
    description:
      "Industrial chiller manufacturer in Ahmedabad, Gujarat, India. Air-cooled (2-59 TR) & water-cooled (2.7-65.5 TR) process chillers, 28 models by Valnex.",
  },
  "mould-temp": {
    title: "Mould Temperature Controller Manufacturer, Gujarat | Valnex",
    description:
      "Oil (to 180 °C) and water (to 95 °C) mould temperature controllers, 3-18 kW heating, 9 models. Manufactured by Valnex Industries in Ahmedabad, Gujarat, India.",
  },
  "hot-air-dryer": {
    title: "Hot Air Hopper Dryer Manufacturer, Ahmedabad | Valnex",
    description:
      "Hopper hot air dryers from 60 to 800 L, 2.7-18 kW heaters, 8 models for plastic resin pre-drying. Built by Valnex Industries in Ahmedabad, Gujarat, India.",
  },
  "flake-cutter": {
    title: "Flake Cutter & Granulator Manufacturer, Gujarat | Valnex",
    description:
      "Industrial flake cutter granulators (100-1000 kg/h, 4-57 kW, 10 models) for moulding and recycling. Built in Ahmedabad, Gujarat, India by Valnex Industries.",
  },
  "laser-marking": {
    title: "Fibre Laser Marking Machine Manufacturer, Gujarat | Valnex",
    description:
      "30 W and 50 W pulsed fibre laser marking machines for pipe extrusion and packaging traceability. Built in Ahmedabad, Gujarat, India by Valnex Industries.",
  },
  "hopper-loader": {
    title: "Vacuum Hopper Loader Manufacturer, Ahmedabad | Valnex",
    description:
      "Vacuum hopper loaders (30-1200 kg/h, 6-85 L receivers, 6 models) for resin conveying. Manufactured in Ahmedabad, Gujarat, India by Valnex Industries.",
  },
  "volumetric-feeder": {
    title: "Volumetric Feeder Manufacturer in Ahmedabad, India | Valnex",
    description:
      "Volumetric masterbatch dosing feeders (0.004-73 kg/h, 20 L hopper) for moulding and extrusion. Built in Ahmedabad, Gujarat, India by Valnex Industries.",
  },
  dehumidifier: {
    title: "Industrial Dehumidifier Manufacturer, Ahmedabad | Valnex",
    description:
      "SS 304 industrial dehumidifiers extracting 200-500 L/day at 30 °C / 80 % RH. Built for pharma & cleanrooms in Ahmedabad, Gujarat, India by Valnex.",
  },
  "eto-sterilizer-vertical": {
    title: "Vertical ETO Sterilizer Manufacturer in India | Valnex",
    description:
      "Vertical Ethylene Oxide (ETO) gas sterilizers (55-250 L, 6-stage Warm/Cold cycles) for pharma & hospitals. Built in Ahmedabad, Gujarat, India by Valnex.",
  },
  "eto-sterilizer-horizontal": {
    title: "Horizontal ETO Sterilizer Manufacturer in India | Valnex",
    description:
      "Horizontal Ethylene Oxide (ETO) gas sterilizers (55-125 L) for hospitals, CSSDs, and medical devices. Built in Ahmedabad, Gujarat, India by Valnex.",
  },
  "eto-cartridges": {
    title: "ETO Cartridges | Med/Pharma Division | Valnex Industries",
    description:
      "Ethylene Oxide (ETO) sterilizer cartridges for medical and pharmaceutical sterilization cycles from Valnex Med/Pharma Division, Ahmedabad, Gujarat, India.",
  },
  "self-sealing-pouches": {
    title: "Self-Sealing ETO Pouches | Med/Pharma Division | Valnex",
    description:
      "Medical-grade self-sealing sterilization pouches for ETO sterilization cycles from Valnex Med/Pharma Division in Ahmedabad, Gujarat, India.",
  },
  "packing-rolls": {
    title: "ETO Sterilization Packing Rolls | Med/Pharma Division | Valnex",
    description:
      "Medical-grade ETO sterilization packing rolls from Valnex Med/Pharma Division in Ahmedabad, Gujarat, India.",
  },
};

export const PRODUCT_KEYWORDS: Partial<
  Record<ProductSlug, readonly string[]>
> = {
  chillers: [
    "industrial chiller manufacturer in India",
    "industrial chiller manufacturer in Ahmedabad",
    "industrial chiller manufacturer in Gujarat",
    "air cooled chiller manufacturer Ahmedabad",
    "water cooled chiller manufacturer Gujarat",
    "process chiller manufacturer India",
    "plastic chiller manufacturer Gujarat",
    "water chiller machine Ahmedabad",
    "industrial chiller Vapi Daman Silvassa",
    "industrial chiller Ankleshwar Bharuch Surat Vadodara",
    "industrial chiller Himmatnagar Idar Patan Sidhpur",
    "industrial chiller Saurashtra Rajkot",
  ],
  "mould-temp": [
    "mould temperature controller manufacturer India",
    "oil mould temperature controller Ahmedabad",
    "water mould temperature controller Gujarat",
  ],
  "flake-cutter": [
    "flake cutter manufacturer Ahmedabad",
    "plastic granulator manufacturer Gujarat India",
    "plastic scrap grinder Ahmedabad",
  ],
  "eto-sterilizer-vertical": [
    "ETO sterilizer manufacturer India",
    "vertical ethylene oxide sterilizer Ahmedabad",
    "pharmaceutical ETO sterilizer Gujarat",
  ],
  "eto-sterilizer-horizontal": [
    "horizontal ETO sterilizer manufacturer India",
    "hospital CSSD ETO gas sterilizer Ahmedabad",
  ],
  "eto-cartridges": [
    "ETO gas cartridges India",
    "ethylene oxide cartridge Ahmedabad Gujarat",
    "Med/Pharma sterilization consumables",
  ],
  "self-sealing-pouches": [
    "self-sealing ETO sterilization pouches India",
    "medical sterilization pouch Ahmedabad Gujarat",
  ],
  "packing-rolls": [
    "ETO sterilization packing rolls India",
    "medical sterilization reel roll Ahmedabad Gujarat",
  ],
};

/** Returns true when a product belongs to a division primarily or as a shared cross-division line. */
export function belongsToDivision(
  product: Pick<Product, "division" | "subDivisions">,
  divisionSlug: DivisionSlug,
): boolean {
  if (product.subDivisions?.includes(divisionSlug)) return true;
  if (product.division === divisionSlug) return true;
  return !product.division && divisionSlug === "plastic";
}

export function productHref(slug: ProductSlug): string {
  return `/products/${slug}`;
}

/** Map legacy or alias slugs to their canonical catalogue slug. */
export function canonicalProductSlug(slug: string): string {
  if (slug === "hot-air-hopper-loader") return "hot-air-dryer";
  return slug;
}

/** Takes a raw route param, so it has to accept any string. */
export function getProduct(slug: string): Product | undefined {
  const canonical = canonicalProductSlug(slug);
  return PRODUCTS.find((product) => product.slug === canonical);
}

/** Prefilled inquiry for a specific product, used by the product page CTA.
 *  Uses a fragment rather than `?product=` so crawlers consolidate all product
 *  CTA links onto canonical `/inquiry` instead of indexing 8 parameter URLs. */
export function inquiryHref(slug?: ProductSlug, region?: "india" | "uk"): string {
  const parts: string[] = [];
  if (slug) parts.push(`product=${slug}`);
  if (region) parts.push(`region=${region}`);
  return parts.length > 0 ? `/inquiry#${parts.join("&")}` : "/inquiry";
}

export function ukInquiryHref(slug?: ProductSlug): string {
  return inquiryHref(slug, "uk");
}
