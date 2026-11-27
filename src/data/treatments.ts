export interface TreatmentStep {
  title: string;
  detail: string;
}

export interface TreatmentItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  highlight: string;
  duration: string;
  comfortProtocol: string;
  assurance: string;
  overview: string;
  steps: TreatmentStep[];
}

export const SIGNATURE_TREATMENTS: TreatmentItem[] = [
  {
    id: "microscopic-rct",
    index: "01",
    title: "Painless Microscopic RCT",
    summary: "Single-sitting rotary endodontics under computer-guided anesthesia.",
    highlight: "45 Mins • Single Visit",
    duration: "45 Minutes • Usually 1 Sitting",
    comfortProtocol: "Topical Numbing Gel + Computer-Guided Local Anesthesia",
    assurance: "Digital RVG Verified Seal",
    overview:
      "Save your natural tooth with calm, microscopic precision. High-magnification optics allow us to locate and gently disinfect microscopic canals without unnecessary drilling or post-visit throbbing.",
    steps: [
      {
        title: "Digital Low-Radiation Scan & Comfort Prep",
        detail: "Instant chairside RVG X-ray pinpoints the exact root anatomy while flavored topical gel numbs the gum surface before anesthesia.",
      },
      {
        title: "Microscopic Rotary Disinfection",
        detail: "Flexible Swiss NiTi instruments quietly clean and irrigate the canal space with laser-assisted sterilization—zero scraping sounds.",
      },
      {
        title: "3D Thermoplasticized Sealing",
        detail: "Biocompatible warm gutta-percha hermetically seals the tooth to prevent reinfection, restoring normal chewing comfort rapidly.",
      },
    ],
  },
  {
    id: "swiss-german-implants",
    index: "02",
    title: "Swiss & German Implants",
    summary: "Permanent, natural-feeling tooth replacement with lifetime implant warranty.",
    highlight: "0% EMI Available",
    duration: "30 Min Keyhole Placement",
    comfortProtocol: "Minimally Invasive Flapless Keyhole Protocol",
    assurance: "Lifetime Implant Fixture Warranty",
    overview:
      "Replace missing teeth permanently with medical-grade titanium fixtures from globally certified Swiss and German systems—designed to preserve jawbone architecture and bite strength for decades.",
    steps: [
      {
        title: "3D CBCT Bone Mapping & Digital Plan",
        detail: "We measure bone density and nerve pathways to the millimeter so placement angle and depth are predetermined before you sit in the chair.",
      },
      {
        title: "Gentle Keyhole Implant Placement",
        detail: "Performed under profound local anesthesia in under 30 minutes with minimal swelling—most patients resume normal office routines the next day.",
      },
      {
        title: "Custom-Milled Ceramic Crown Integration",
        detail: "Once integrated, a shade-matched zirconia tooth is secured onto the implant for seamless natural aesthetics and full chewing power.",
      },
    ],
  },
  {
    id: "clear-aligners",
    index: "03",
    title: "Clear Aligners",
    summary: "3D digital smile simulation to straighten teeth discreetly without metal wires.",
    highlight: "Free 3D Scan",
    duration: "6 – 14 Months Average",
    comfortProtocol: "Zero Brackets • Removable for Meals & Brushing",
    assurance: "Preview Final Smile Before Starting",
    overview:
      "Achieve balanced alignment without visible braces or emergency wire pokes. Using radiation-free 3D intraoral scanning, we show you your predicted tooth movement week by week before fabrication begins.",
    steps: [
      {
        title: "5-Minute 3D Intraoral Digital Scan",
        detail: "No messy putty trays—an optical wand captures a precise digital model of your teeth and generates an instant outcome preview.",
      },
      {
        title: "Specialist-Supervised Aligner Sequence",
        detail: "Each medical-grade BPA-free tray shifts teeth in micro-increments of 0.25mm with smooth laser-trimmed edges that protect your gums.",
      },
      {
        title: "Minimal Visits & Retainer Protection",
        detail: "Check-ins every 6–8 weeks plus custom clear retainers at completion to lock in your natural alignment effortlessly.",
      },
    ],
  },
  {
    id: "zirconia-crowns-veneers",
    index: "04",
    title: "Zirconia Crowns & Veneers",
    summary: "Metal-free, ultra-translucent ceramic restorations crafted for natural light reflection.",
    highlight: "15-Year Warranty",
    duration: "2 Short Visits • CAD/CAM Milled",
    comfortProtocol: "Conservative Enamel-Preserving Preparation",
    assurance: "15-Year Lab Authenticity Card",
    overview:
      "Eliminate dark gum lines and opaque artificial caps. Our CAD/CAM monolithic zirconia and lithium disilicate veneers replicate natural enamel translucency, edge texture, and light refraction.",
    steps: [
      {
        title: "Digital Shade Analysis & Smile Design",
        detail: "Matched under calibrated daylight lighting so the restoration blends invisibly alongside your neighboring natural teeth.",
      },
      {
        title: "Optical Scan & Protective Temporary",
        detail: "Conservative tooth shaping followed by a high-precision digital impression; you walk out with a natural-looking provisional tooth.",
      },
      {
        title: "Micron-Accurate Bonding & Bite Balance",
        detail: "Final ceramic bonding checked with digital occlusion paper so your bite feels immediately natural and effortless.",
      },
    ],
  },
  {
    id: "laser-teeth-whitening",
    index: "05",
    title: "Laser Teeth Whitening",
    summary: "Sensitivity-free enamel brightening up to 6 shades lighter in 40 minutes.",
    highlight: "Instant Result",
    duration: "40 Minutes • Single Session",
    comfortProtocol: "pH-Balanced Desensitizing Enamel Shield",
    assurance: "Up to 6 Shades Brighter Instantly",
    overview:
      "Lift years of tea, coffee, and wine staining safely without etching enamel. Our cool-wavelength photo-activated whitening gel pairs with a potassium-nitrate mineral barrier for zero post-visit zingers.",
    steps: [
      {
        title: "Ultrasonic Polish & Gum Isolation",
        detail: "Gentle surface biofilm removal followed by a protective liquid barrier that completely shields gums and lips.",
      },
      {
        title: "Photo-Activated Brightening Cycles",
        detail: "Three calm 12-minute cycles break down deep intrinsic pigment molecules while keeping tooth temperature cool and comfortable.",
      },
      {
        title: "Nano-Hydroxyapatite Remineralization",
        detail: "Finishes with an enamel-strengthening glaze that seals microscopic tubules and gives teeth a glossy, luminous sheen.",
      },
    ],
  },
  {
    id: "gentle-family-kids-care",
    index: "06",
    title: "Gentle Family & Kids Care",
    summary: "Preventive ultrasonic scaling, fluoride protection, and painless wisdom tooth care.",
    highlight: "Family Care",
    duration: "30 – 45 Minutes • Calm Pace",
    comfortProtocol: "Tell-Show-Do Approach for Children & Anxious Adults",
    assurance: "Long-Term Preventive Roadmap",
    overview:
      "Thoughtful, unhurried dentistry for every generation—from a child's positive first checkup to comfortable senior denture rehabilitation and atraumatic wisdom tooth care.",
    steps: [
      {
        title: "Unhurried Diagnostic Conversation",
        detail: "We listen first, examine gently with HD intraoral cameras, and explain findings on screen in plain language without pressure.",
      },
      {
        title: "Warm-Water Ultrasonic Hygiene & Sealants",
        detail: "Piezoelectric scaling removes tartar softly without sensitivity, paired with protective fluoride or pit-and-fissure sealants where needed.",
      },
      {
        title: "Personalized Home Care Guidance",
        detail: "Practical brushing, interdental, and 6-month recall reminders tailored to each family member's enamel and gum profile.",
      },
    ],
  },
];
