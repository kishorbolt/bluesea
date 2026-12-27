export {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
  type ProjectItem,
} from "./projects";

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
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Our Projects", href: "/#projects" },
  { label: "Contact", href: "/#contact" },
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
    image: "/projects/project-08.webp",
    imageAlt:
      "Heavy structural steel columns and multi-tier frame during fabrication and assembly",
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
    image: "/projects/project-39.webp",
    imageAlt:
      "Heavy cantilever structural steel canopy and multi-bay framework during erection",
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
    image: "/projects/project-17.webp",
    imageAlt:
      "Wide-span industrial structural steel bridge and plant framework",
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
    image: "/projects/project-23.webp",
    imageAlt:
      "Multi-level architectural tubular steel truss and column framework",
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
    image: "/projects/project-43.webp",
    imageAlt:
      "Wide-span industrial steel roof framework and structural shed assembly",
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
