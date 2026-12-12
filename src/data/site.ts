export interface ProjectItem {
  id: number;
  code: string;
  title: string;
  category: string;
  src: string;
  alt: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
}

export const WHATSAPP_NUMBER = "919739999145";
export const PHONE_DISPLAY = "+91 97399 99145";
export const PHONE_HREF = "tel:+919739999145";
export const GOOGLE_BUSINESS_URL =
  "https://maps.app.goo.gl/TWRbCv5p87ymVb1z9?g_st=aw";
export const GOOGLE_MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?origin=mfe&pb=!1m3!3m2!1m1!4s13805610844435844939";

/**
 * Placeholder canonical base URL until the confirmed production domain is set
 * via NEXT_PUBLIC_SITE_URL.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "https://example.com";

export function buildWhatsAppUrl(message?: string): string {
  const defaultMessage =
    "Hello INDHU ENTERPRISES • Rajakal, I would like to discuss a heavy structural steel fabrication or erection requirement.";
  const text = encodeURIComponent(message || defaultMessage);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export const COMPANY_INFO = {
  name: "INDHU ENTERPRISES • Rajakal",
  tagline: "Engineering Strength. Building the Future.",
  specialty: "Heavy Structural Steel Fabrication & Erection Works",
  address: "Kallari Mount, Rajakal, Tamil Nadu – 635808, India",
  addressPlain: "Kallari Mount, Rajakal, Tamil Nadu 635808, India",
  logoSrc: "/indhu enterprices logo.png",
  logoAlt:
    "INDHU ENTERPRISES • Rajakal logo — Heavy Structural Steel Fabrication and Erection Works",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: "heavy-structural-steel-fabrication",
    number: "01",
    title: "Heavy Structural Steel Fabrication",
    summary:
      "Precision cutting, plate preparation, welding, and shop assembly of heavy structural columns, built-up beams, girders, and custom steel members engineered to project specifications.",
    highlights: [
      "CNC plate cutting & profile preparation",
      "Built-up I-sections, columns & trusses",
      "Dimensional accuracy & shop fit-up checks",
    ],
    image: "/our project 3.jpeg",
    imageAlt:
      "CNC plasma steel plate cutting in fabrication workshop for heavy structural steel fabrication",
  },
  {
    id: "structural-steel-erection",
    number: "02",
    title: "Structural Steel Erection",
    summary:
      "Coordinated on-site lifting, alignment, bolting, and multi-tier assembly of heavy steel structures using crane rigging and disciplined site engineering practices.",
    highlights: [
      "Multi-storey & high-bay crane erection",
      "Plumb, level & torque alignment control",
      "Coordinated site rigging & sequencing",
    ],
    image: "/our project 12.jpeg",
    imageAlt:
      "Mobile crane hoisting prefabricated multi-tier structural steel frame during erection",
  },
  {
    id: "industrial-steel-structures",
    number: "03",
    title: "Industrial Steel Structures",
    summary:
      "End-to-end structural steelworks for manufacturing plants, heavy workshops, logistics sheds, and industrial utility enclosures built for sustained operational loads.",
    highlights: [
      "Wide-span industrial sheds & factories",
      "Equipment support towers & utility bays",
      "Durable protective primer & finish coats",
    ],
    image: "/our project 1.png",
    imageAlt:
      "Wide-span industrial structural steel warehouse framework erected at site",
  },
  {
    id: "steel-framework-works",
    number: "04",
    title: "Steel Framework Works",
    summary:
      "Engineered skeletal steel framing, mezzanine systems, portal frames, and structural building extensions designed for strength, stability, and efficient floor utilization.",
    highlights: [
      "Portal frames & tapered rafter spans",
      "Multi-level steel column & beam grids",
      "Structural extensions & retrofit framing",
    ],
    image: "/our project 8.png",
    imageAlt:
      "Wide-span tapered steel portal frame rafters erected over masonry industrial walls",
  },
  {
    id: "roofing-structural-works",
    number: "05",
    title: "Roofing & Structural Works",
    summary:
      "Integrated roof truss fabrication, purlin networks, ventilator bays, and industrial metal roofing and wall cladding systems for weather-tight structural performance.",
    highlights: [
      "Tubular & angle steel roof trusses",
      "Purlin, bracing & skylight integration",
      "Industrial roofing & side cladding",
    ],
    image: "/our project 5.png",
    imageAlt:
      "Interior view of finished industrial steel roof trusses, purlins, skylights, and metal roofing",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    code: "01",
    title: "Project 01",
    category: "Industrial Steel Structure",
    src: "/our project 1.png",
    alt: "Project 01 — Wide-span structural steel industrial shed framework with columns, rafters, and purlins",
    description:
      "Clear-span industrial steel portal framework featuring heavy columns, roof rafters, cross-bracing, and purlin alignment.",
  },
  {
    id: 2,
    code: "02",
    title: "Project 02",
    category: "Utility & Cladding Structure",
    src: "/our project 2.jpeg",
    alt: "Project 02 — Industrial steel utility enclosure with cross-bracing, caged access ladder, and metal cladding",
    description:
      "Elevated structural steel utility enclosure complete with X-bracing, caged vertical access ladder, louvers, and cladding.",
  },
  {
    id: 3,
    code: "03",
    title: "Project 03",
    category: "Heavy Steel Fabrication",
    src: "/our project 3.jpeg",
    alt: "Project 03 — CNC plasma cutting heavy steel plates inside fabrication facility",
    description:
      "Precision CNC plasma plate cutting and profile preparation in our structural steel fabrication workshop.",
  },
  {
    id: 4,
    code: "04",
    title: "Project 04",
    category: "Steel Framework Extension",
    src: "/our project 4.jpeg",
    alt: "Project 04 — Heavy structural steel I-beam extension frame integrated over building structure",
    description:
      "Multi-level heavy steel column and I-beam structural framing engineered for upper-floor architectural expansion.",
  },
  {
    id: 5,
    code: "05",
    title: "Project 05",
    category: "Roofing & Structural Works",
    src: "/our project 5.png",
    alt: "Project 05 — Interior view of completed steel roof trusses, corrugated roofing sheets, and skylights",
    description:
      "Completed industrial bay interior featuring fabricated steel roof trusses, profiled metal sheeting, louvers, and skylights.",
  },
  {
    id: 6,
    code: "06",
    title: "Project 06",
    category: "Heavy Structural Erection",
    src: "/our project 6.png",
    alt: "Project 06 — Multi-bay yellow-primed heavy structural steel I-beam framework on concrete pedestals",
    description:
      "Multi-bay heavy I-beam structural framework anchored on reinforced concrete pedestals with primary and secondary girders.",
  },
  {
    id: 7,
    code: "07",
    title: "Project 07",
    category: "Multi-Tier Steel Structure",
    src: "/our project 7.png",
    alt: "Project 07 — Multi-level heavy built-up steel girder and column structure during erection",
    description:
      "Deep-web built-up plate girders and heavy vertical columns assembled for high-load multi-tier industrial framing.",
  },
  {
    id: 8,
    code: "08",
    title: "Project 08",
    category: "Wide-Span Portal Frame",
    src: "/our project 8.png",
    alt: "Project 08 — Long-span tapered steel roof rafters bolted across wide industrial building bay",
    description:
      "Long-span tapered steel rafters bolted with high-strength splice plates across a wide column-free production floor.",
  },
  {
    id: 9,
    code: "09",
    title: "Project 09",
    category: "Multi-Storey Steel Erection",
    src: "/our project 9.jpeg",
    alt: "Project 09 — Multi-storey structural steel building frame under crane erection",
    description:
      "Multi-storey structural steel skeletal building framework erected with mobile crane coordination and staged decking.",
  },
  {
    id: 10,
    code: "10",
    title: "Project 10",
    category: "Steel Framework Works",
    src: "/our project 10.jpeg",
    alt: "Project 10 — Multi-level structural steel column and beam skeleton framework",
    description:
      "Vertical steel column and multi-tier beam grid erected on concrete plinth beams for commercial-industrial framing.",
  },
  {
    id: 11,
    code: "11",
    title: "Project 11",
    category: "High-Rise Steel Erection",
    src: "/our project 11.jpeg",
    alt: "Project 11 — Telescopic crane erecting vertical multi-storey structural steel shaft frame",
    description:
      "High-reach telescopic crane installation of a vertical structural steel shaft frame integrated within a multi-storey tower.",
  },
  {
    id: 12,
    code: "12",
    title: "Project 12",
    category: "Crane Rigging & Erection",
    src: "/our project 12.jpeg",
    alt: "Project 12 — Heavy crane lifting prefabricated multi-tier structural steel frame module",
    description:
      "Precision rigging and crane hoisting of a pre-assembled multi-tier structural steel module into vertical alignment.",
  },
];

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: "01",
    title: "Structural Engineering Focus",
    description:
      "Every steel member, connection plate, and bracing bay is approached with strict adherence to structural drawings, load paths, and engineering geometry.",
  },
  {
    number: "02",
    title: "Quality-Oriented Execution",
    description:
      "From raw plate cutting and weld preparation to protective priming and final torque checks, quality control guides every stage of execution.",
  },
  {
    number: "03",
    title: "Professional Fabrication",
    description:
      "Dedicated workshop cutting, fit-up, and heavy structural steel fabrication ensure clean tolerances before components ever reach the project site.",
  },
  {
    number: "04",
    title: "Reliable Project Coordination",
    description:
      "Disciplined sequencing between shop fabrication, transport, crane mobilization, and erection crews keeps site schedules predictable and safe.",
  },
  {
    number: "05",
    title: "Industrial Construction Experience",
    description:
      "Hands-on execution across wide-span industrial sheds, multi-storey steel skeletons, heavy girders, and roofing assemblies across diverse site conditions.",
  },
];
