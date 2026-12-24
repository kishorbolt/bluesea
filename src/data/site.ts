export interface ProjectItem {
  id: number;
  code: string;
  sno: string;
  projectName: string;
  clientName: string;
  qty: string;
  duration: string;
  src: string;
  alt: string;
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

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    code: "01",
    sno: "1",
    projectName: "Sree venkateshwara fab & engineering works",
    clientName: "Sree venkateshwara fab & engineering works",
    qty: "90 MT",
    duration: "15 Day",
    src: "/projects/project-01.webp",
    alt: "Sree venkateshwara fab & engineering works — structural steel project photograph",
  },
  {
    id: 2,
    code: "02",
    sno: "2",
    projectName: "Naruvi Hospital",
    clientName: "B&B Developers & Builders Private Limited",
    qty: "70MT",
    duration: "30 Days",
    src: "/projects/project-02.webp",
    alt: "Naruvi Hospital — structural steel project photograph",
  },
  {
    id: 3,
    code: "03",
    sno: "3",
    projectName: "Kannan Goli Soda Factory at irivan Kadu",
    clientName: "KSL Structures,",
    qty: "95 MT",
    duration: "45 Days",
    src: "/projects/project-03.webp",
    alt: "Kannan Goli Soda Factory at irivan Kadu — structural steel project photograph",
  },
  {
    id: 4,
    code: "04",
    sno: "4",
    projectName: "R I Puram Sports Complex",
    clientName: "KSL Structures,",
    qty: "100MT",
    duration: "30 Days",
    src: "/projects/project-04.webp",
    alt: "R I Puram Sports Complex — structural steel project photograph",
  },
  {
    id: 5,
    code: "05",
    sno: "5",
    projectName: "Sun Motors",
    clientName: "KSL Structures,",
    qty: "65 MT",
    duration: "30 Days",
    src: "/projects/project-05.webp",
    alt: "Sun Motors — structural steel project photograph",
  },
  {
    id: 6,
    code: "06",
    sno: "6",
    projectName: "Sun Beam School",
    clientName: "KSL Structures,",
    qty: "87 MT",
    duration: "47 Days",
    src: "/projects/project-06.webp",
    alt: "Sun Beam School — structural steel project photograph",
  },
  {
    id: 7,
    code: "07",
    sno: "7",
    projectName: "KRAMSKI Stamping and Molding India Pvt Ltd",
    clientName: "B&B Developers & Builders Private Limited",
    qty: "95MT",
    duration: "40 Days",
    src: "/projects/project-07.webp",
    alt: "KRAMSKI Stamping and Molding India Pvt Ltd — structural steel project photograph",
  },
  {
    id: 8,
    code: "08",
    sno: "8",
    projectName: "Jagadeesh Corton, Vengili",
    clientName: "Jagadeesh Corton",
    qty: "165 MT",
    duration: "40 Days",
    src: "/projects/project-08.webp",
    alt: "Jagadeesh Corton, Vengili — structural steel project photograph",
  },
  {
    id: 9,
    code: "09",
    sno: "9",
    projectName: "VIT, vellore",
    clientName: "Sakthi Engineering ",
    qty: "110 MT",
    duration: "30 Days",
    src: "/projects/project-09.webp",
    alt: "VIT, vellore — structural steel project photograph",
  },
  {
    id: 10,
    code: "10",
    sno: "10",
    projectName: "Prakriya Hospital , Jayanagar",
    clientName: "Prakriya Hospital , Jayanagar",
    qty: "105 MT",
    duration: "45 Days",
    src: "/projects/project-10.webp",
    alt: "Prakriya Hospital , Jayanagar — structural steel project photograph",
  },
  {
    id: 11,
    code: "11",
    sno: "11",
    projectName: "PLR Foods, Arakonda, chittor",
    clientName: "KSL Structures,",
    qty: "240 MT",
    duration: "80 Days",
    src: "/projects/project-11.webp",
    alt: "PLR Foods, Arakonda, chittor — structural steel project photograph",
  },
  {
    id: 12,
    code: "12",
    sno: "12",
    projectName: "Royal Looks , Murukambattu",
    clientName: "KSL Structures,",
    qty: "60 MT",
    duration: "45 Days",
    src: "/projects/project-12.webp",
    alt: "Royal Looks , Murukambattu — structural steel project photograph",
  },
  {
    id: 13,
    code: "13",
    sno: "13",
    projectName: "",
    clientName: "",
    qty: "",
    duration: "",
    src: "/projects/project-13.webp",
    alt: "Project S.No 13 — structural steel project photograph",
  },
  {
    id: 14,
    code: "14",
    sno: "14",
    projectName: "British Biologicals Private Limited",
    clientName: "SPC India Pvt ltd,Hokota",
    qty: "200 MT",
    duration: "45 Days",
    src: "/projects/project-14.webp",
    alt: "British Biologicals Private Limited (200 MT) — structural steel project photograph",
  },
  {
    id: 15,
    code: "15",
    sno: "15",
    projectName: "British Biologicals Private Limited",
    clientName: "SPC India Pvt ltd,Hokota",
    qty: "145 MT",
    duration: "30 Days",
    src: "/projects/project-15.webp",
    alt: "British Biologicals Private Limited (145 MT) — structural steel project photograph",
  },
  {
    id: 16,
    code: "16",
    sno: "16",
    projectName: "VIT , Vellore",
    clientName: "KSL Structures,",
    qty: "97 MT",
    duration: "45 Days",
    src: "/projects/project-16.webp",
    alt: "VIT , Vellore (97 MT) — structural steel project photograph",
  },
  {
    id: 17,
    code: "17",
    sno: "17",
    projectName: "Foxconn elephant project",
    clientName: "Hitech Engineering and Enviro solutions Pvt Ltd",
    qty: "92 MT",
    duration: "30 Days",
    src: "/projects/project-17.webp",
    alt: "Foxconn elephant project — structural steel project photograph",
  },
  {
    id: 18,
    code: "18",
    sno: "18",
    projectName: "",
    clientName: "Shalini fab tec h India Pvt Ltd",
    qty: "60 MT",
    duration: "45 Days",
    src: "/projects/project-18.webp",
    alt: "Project S.No 18 (Shalini fab tec h India Pvt Ltd) — structural steel project photograph",
  },
  {
    id: 19,
    code: "19",
    sno: "19",
    projectName: "VIT , Vellore",
    clientName: "KSL Structures,",
    qty: "85 Mt with 210 feet Height",
    duration: "35 Days",
    src: "/projects/project-19.webp",
    alt: "VIT , Vellore (85 Mt with 210 feet Height) — structural steel project photograph",
  },
  {
    id: 20,
    code: "20",
    sno: "20",
    projectName: "Indhra Industries",
    clientName: "KSL Structures,",
    qty: "310 mt",
    duration: "90 Days",
    src: "/projects/project-20.webp",
    alt: "Indhra Industries — structural steel project photograph",
  },
  {
    id: 21,
    code: "21",
    sno: "21",
    projectName: "Sample Steel House project M V Kuppam, Vellore Dist",
    clientName: "",
    qty: "15 MT",
    duration: "20 Days",
    src: "/projects/project-21.webp",
    alt: "Sample Steel House project M V Kuppam, Vellore Dist — structural steel project photograph",
  },
  {
    id: 22,
    code: "22",
    sno: "22",
    projectName: "Srinivasa Leadher , rani Pet",
    clientName: "Srinivasa Leadher , rani Pet",
    qty: "250 MT",
    duration: "60 dAYS",
    src: "/projects/project-22.webp",
    alt: "Srinivasa Leadher , rani Pet — structural steel project photograph",
  },
  {
    id: 23,
    code: "23",
    sno: "23",
    projectName: "Prestiege Modern House, valachari",
    clientName: "Shalini Fab Tech India Pvt Ltd",
    qty: "120 MT",
    duration: "30 Days",
    src: "/projects/project-23.webp",
    alt: "Prestiege Modern House, valachari — structural steel project photograph",
  },
  {
    id: 24,
    code: "24",
    sno: "24",
    projectName: "Café hotel , Near Fire station at  Guindy",
    clientName: "Shalini Fab Tech India Pvt Ltd",
    qty: "103 MT",
    duration: "30 Days",
    src: "/projects/project-24.webp",
    alt: "Café hotel , Near Fire station at Guindy — structural steel project photograph",
  },
  {
    id: 25,
    code: "25",
    sno: "25",
    projectName: "VIT, Chennai",
    clientName: "Sakthi Engineering",
    qty: "40 MT",
    duration: "20 Days",
    src: "/projects/project-25.webp",
    alt: "VIT, Chennai — structural steel project photograph",
  },
  {
    id: 26,
    code: "26",
    sno: "26",
    projectName: "Big tech, Chennai",
    clientName: "Hitech Engineering and Enviro solutions Pvt Ltd",
    qty: "102 MT",
    duration: "80 Days",
    src: "/projects/project-26.webp",
    alt: "Big tech, Chennai — structural steel project photograph",
  },
  {
    id: 27,
    code: "27",
    sno: "27",
    projectName: "Munnabai Shed, Nelamangala",
    clientName: "Munnabai Shed, Nelamangala",
    qty: "80 MT",
    duration: "35 Days",
    src: "/projects/project-27.webp",
    alt: "Munnabai Shed, Nelamangala — structural steel project photograph",
  },
  {
    id: 28,
    code: "28",
    sno: "28",
    projectName: "Tennice Court, Duraipadi",
    clientName: "Tennice Court, Duraipadi",
    qty: "45 MT",
    duration: "30 Days",
    src: "/projects/project-28.webp",
    alt: "Tennice Court, Duraipadi — structural steel project photograph",
  },
  {
    id: 29,
    code: "29",
    sno: "29",
    projectName: "VIT Chennai",
    clientName: "Sakthi Engineering",
    qty: "70 MT",
    duration: "35 Days",
    src: "/projects/project-29.webp",
    alt: "VIT Chennai — structural steel project photograph",
  },
  {
    id: 30,
    code: "30",
    sno: "30",
    projectName: "Kesari power company , chittor",
    clientName: "KSL Structures",
    qty: "120 M T",
    duration: "45 Days",
    src: "/projects/project-30.webp",
    alt: "Kesari power company , chittor — structural steel project photograph",
  },
  {
    id: 31,
    code: "31",
    sno: "31",
    projectName: "VIT vellore Campus car parking",
    clientName: "KSL Structures",
    qty: "80 MT",
    duration: "30 Days",
    src: "/projects/project-31.webp",
    alt: "VIT vellore Campus car parking (80 MT) — structural steel project photograph",
  },
  {
    id: 32,
    code: "32",
    sno: "32",
    projectName: "British Biologicals Private Limited",
    clientName: "SPC India Pvt ltd,Hokota",
    qty: "200 MT",
    duration: "45 Days",
    src: "/projects/project-32.webp",
    alt: "British Biologicals Private Limited (200 MT) — structural steel project photograph",
  },
  {
    id: 33,
    code: "33",
    sno: "33",
    projectName: "Samraj pet Industirals, ",
    clientName: "AVP Construction pvt Ltd",
    qty: "90 MT",
    duration: "60 Days",
    src: "/projects/project-33.webp",
    alt: "Samraj pet Industirals, — structural steel project photograph",
  },
  {
    id: 34,
    code: "34",
    sno: "34",
    projectName: "Super Gas Compnay shed",
    clientName: "SPC India Pvt ltd,Hokota",
    qty: "35 MT",
    duration: "30 Days",
    src: "/projects/project-34.webp",
    alt: "Super Gas Compnay shed — structural steel project photograph",
  },
  {
    id: 35,
    code: "35",
    sno: "35",
    projectName: "VIT vellore Campus car parking",
    clientName: "Sakthi Engineering",
    qty: "55 MT",
    duration: "30 Days",
    src: "/projects/project-35.webp",
    alt: "VIT vellore Campus car parking (55 MT) — structural steel project photograph",
  },
  {
    id: 36,
    code: "36",
    sno: "",
    projectName: "VIT vellore Campus car parking",
    clientName: "Sakthi Engineering",
    qty: "25 MT",
    duration: "30 Days",
    src: "/projects/project-36.webp",
    alt: "VIT vellore Campus car parking (25 MT) — structural steel project photograph",
  },
  {
    id: 37,
    code: "37",
    sno: "",
    projectName: "Bagayam Mental Health Hospital",
    clientName: "KSL Structures",
    qty: "55 MT",
    duration: "30 Days",
    src: "/projects/project-37.webp",
    alt: "Bagayam Mental Health Hospital — structural steel project photograph",
  },
  {
    id: 38,
    code: "38",
    sno: "",
    projectName: "VIT , CHENNAI Testing Center",
    clientName: "KSL Structures",
    qty: "47 MT",
    duration: "30 Days",
    src: "/projects/project-38.webp",
    alt: "VIT , CHENNAI Testing Center — structural steel project photograph",
  },
  {
    id: 39,
    code: "39",
    sno: "",
    projectName: "PK Steel  Devanahalli Airport",
    clientName: "SPC India Pvt ltd,Hokota",
    qty: "470 MT",
    duration: "90 Days",
    src: "/projects/project-39.webp",
    alt: "PK Steel Devanahalli Airport — structural steel project photograph",
  },
  {
    id: 40,
    code: "40",
    sno: "",
    projectName: "Mango Juice Company Kadapa",
    clientName: "KSL Structures",
    qty: "70 MT",
    duration: "30 Days",
    src: "/projects/project-40.webp",
    alt: "Mango Juice Company Kadapa — structural steel project photograph",
  },
  {
    id: 41,
    code: "41",
    sno: "",
    projectName: "Munnabai Shed,Madanapalli",
    clientName: "Munnabai Shed, Nelamangala",
    qty: "120 MT",
    duration: "45 Days",
    src: "/projects/project-41.webp",
    alt: "Munnabai Shed,Madanapalli — structural steel project photograph",
  },
  {
    id: 42,
    code: "42",
    sno: "",
    projectName: "Good Leather, Ranipet ",
    clientName: "KSL Structures",
    qty: "100 MT",
    duration: "45 Days",
    src: "/projects/project-42.webp",
    alt: "Good Leather, Ranipet — structural steel project photograph",
  },
  {
    id: 43,
    code: "43",
    sno: "",
    projectName: "King ston Convention center",
    clientName: "KSL Structures",
    qty: "80 MT",
    duration: "35 Days",
    src: "/projects/project-43.webp",
    alt: "King ston Convention center — structural steel project photograph",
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
