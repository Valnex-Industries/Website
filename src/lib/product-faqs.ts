import type { Product, ProductSlug } from "@/lib/products";

export interface ProductFaq {
  question: string;
  answer: string;
}

const CUSTOM_PRODUCT_FAQS: Partial<Record<ProductSlug, readonly ProductFaq[]>> = {
  chillers: [
    {
      question:
        "What cooling capacities does Valnex manufacture in industrial chillers?",
      answer:
        "Valnex Industries manufactures 28 standard skidded industrial chiller models at our Ahmedabad, Gujarat plant: 14 air-cooled models (VI02A to VI060A) from 2 to 59 TR and 14 water-cooled models (VI02W to VI060W) from 2.7 to 65.5 TR.",
    },
    {
      question:
        "Are Valnex air and water cooled chillers built with an integrated pump and water tank?",
      answer:
        "Yes. Every unit integrates the compressor, stainless/insulated process water tank (40 to 1000 L), and process circulation pump (0.46 to 7.5 kW, 55 to 880 LPM, 2.4 to 5.6 bar) on one compact industrial skid ready for plug-and-play installation.",
    },
    {
      question:
        "Which industries and Gujarat regions use Valnex industrial chillers?",
      answer:
        "Our industrial chillers serve injection moulding, blow moulding, extrusion, pharma, chemical, and packaging plants across Ahmedabad, Sanand, Changodar, Chiloda, Dehgam, Prantij, Himmatnagar, Idar, Mehsana, Patan, Sidhpur, Vadodara, Bharuch, Ankleshwar, Surat, Vapi, Daman, Silvassa, and Saurashtra (Rajkot, Morbi, Jamnagar), as well as pan-India and UK installations via VALNEX LTD.",
    },
    {
      question:
        "Which refrigerants are supported in Valnex process chillers?",
      answer:
        "Both the air-cooled and water-cooled chiller series operate on R-22, R-407C, or R-410 refrigerants depending on plant requirements and operating ambient conditions.",
    },
  ],
  "mould-temp": [
    {
      question:
        "What is the temperature and heating capacity range of Valnex mould temperature controllers?",
      answer:
        "Valnex builds 9 mould temperature controller models from 3 to 18 kW heating capacity: oil-circulating units (VAL-O-3 to VAL-O-18) rated up to 180 °C and water-circulating units (VAL-W-3 to VAL-W-18) rated up to 95 °C.",
    },
    {
      question:
        "When should a plant choose an oil mould temperature controller over a water unit?",
      answer:
        "Water-circulating MTCs suit standard injection moulds operating up to 95 °C, while oil-circulating MTCs handle engineering resins such as polycarbonate, nylon, and PEEK that require mould surface temperatures up to 180 °C.",
    },
  ],
  "flake-cutter": [
    {
      question:
        "What throughput capacity do Valnex flake cutter granulators offer?",
      answer:
        "Across 10 models (VAL-230 to VAL-960 plus VAL-10/15/20 HP motor-rated units), throughput runs from 100 to 1000 kg/h with grinding chambers from 230 × 200 mm to 960 × 610 mm.",
    },
  ],
  "hot-air-dryer": [
    {
      question: "What hopper capacities are available in Valnex hot air dryers?",
      answer:
        "Valnex manufactures 8 hot air hopper dryer models from 60 L to 800 L with 2.7 to 18 kW heating power for pre-drying hygroscopic and surface-wet polymer granules before moulding or extrusion.",
    },
  ],
  "eto-sterilizer-vertical": [
    {
      question:
        "What chamber sizes and cycle temperatures does the Vertical ETO Sterilizer support?",
      answer:
        "The floor-standing Vertical ETO Sterilizer series (VAL-ETO-EDGE & VAL-ETO-PRO, 7 models) covers 55 L to 250 L chambers with pre-programmed 55 °C Warm and 38 °C Cold cycles, touch PLC control, USB data logging, and thermal receipt printing.",
    },
  ],
  "eto-sterilizer-horizontal": [
    {
      question:
        "Where are Horizontal ETO Sterilizers recommended?",
      answer:
        "Horizontal ETO Sterilizers (55 L, 85 L, and 125 L models) are built for hospital CSSDs, medical device plants, laboratories, and pharmaceutical lines requiring heat- and moisture-free ethylene oxide sterilization.",
    },
  ],
};

export function getProductFaqs(product: Product): ProductFaq[] {
  const custom = CUSTOM_PRODUCT_FAQS[product.slug];
  if (custom) return [...custom];

  return [
    {
      question: `Where does Valnex manufacture the ${product.title}?`,
      answer: `${product.title} systems are designed, fabricated, and factory-tested in-house at Valnex Industries Private Limited in Dhamatvan, Ahmedabad, Gujarat, India, with UK installation and electrical service support through group company VALNEX LTD.`,
    },
    {
      question: `What applications is the ${product.title} engineered for?`,
      answer:
        product.applications.length > 0
          ? `${product.title} is built for ${product.applications.join(", ").toLowerCase()}. Contact our Ahmedabad engineering desk for model sizing or custom plant requirements.`
          : product.summary,
    },
  ];
}
