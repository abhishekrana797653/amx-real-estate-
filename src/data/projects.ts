export interface ProjectSummary {
  id: string;
  name: string;
  type: "residential" | "industrial";
  categoryLabel: string;
  location: string;
  image: string;
  desc: string;
  status: string;
  featured?: boolean;
}

export interface ProjectDetail {
  id: string;
  name: string;
  type: string;
  location: string;
  status: string;
  price: string;
  description: string;
  features: string[];
  specs: Record<string, string>;
  images: string[];
  externalUrl?: string;
}

export const PROJECTS_LIST: ProjectSummary[] = [
  {
    id: "meraqui",
    name: "Meraqui by Gillco",
    type: "residential",
    categoryLabel: "Ultra Luxe Residential",
    location: "Sector 126, Mohali",
    image: "/assets/meraqui-hero.jpg",
    desc: "An upcoming residential masterpiece in Sector 126, Mohali featuring 444 exquisitely designed 3 & 4 BHK luxury residences.",
    status: "New Launch",
    featured: true,
  },
  {
    id: "parkhills",
    name: "Gillco Parkhills",
    type: "residential",
    categoryLabel: "Residential",
    location: "Airport Road, Mohali",
    image: "/assets/parkhills.jpg",
    desc: "Mohali's finest and most sought after S + 19-story high Premium 2, 3, and 4 BHK apartments on Airport Road, Mohali.",
    status: "Delivered",
  },
  {
    id: "palms",
    name: "Gillco Palms",
    type: "residential",
    categoryLabel: "Residential",
    location: "Kharar-Landran Road, Mohali",
    image: "/assets/villas.jpg",
    desc: "Nestled on Kharar-Landran Road, Mohali featuring premium 2 BHK and 3 BHK living spaces designed to blend comfort and elegance.",
    status: "Delivered",
  },
  {
    id: "villas",
    name: "Gillco Villas",
    type: "residential",
    categoryLabel: "Independent Villas",
    location: "Gillco Valley",
    image: "/assets/villas.jpg",
    desc: "Artistically designed 200 Duplex Villas in Gillco Valley for those who value independent lifestyle in community environment.",
    status: "Delivered",
  },
  {
    id: "floors",
    name: "Gillco Floors",
    type: "residential",
    categoryLabel: "Independent Floors",
    location: "Sector 127, Mohali",
    image: "/assets/parkhills.jpg",
    desc: "Experience the comfort of independent living with thoughtfully designed Ground + 2, 3BHK Floors that offer privacy and space.",
    status: "Delivered",
  },
  {
    id: "towers",
    name: "Gillco Towers",
    type: "residential",
    categoryLabel: "High Rise",
    location: "Sector 127, Mohali",
    image: "/assets/hero-skyline.jpg",
    desc: "Gillco Towers brought together spacious living and contemporary design through thoughtfully crafted 3 & 4 BHK residences.",
    status: "Delivered",
  },
  {
    id: "heights",
    name: "Gillco Heights",
    type: "residential",
    categoryLabel: "High Rise",
    location: "Sector 127, Mohali",
    image: "/assets/villas.jpg",
    desc: "Envisioned as a thoughtfully planned residential community offering spacious 2 & 3 BHK apartments designed for modern family living.",
    status: "Delivered",
  },
  {
    id: "industrial-park",
    name: "Gillco Industrial Park",
    type: "industrial",
    categoryLabel: "Industrial",
    location: "Airport Road, Mohali",
    image: "/assets/industrial-park.jpg",
    desc: "200 acres of development on Airport Road, Mohali, Gillco Industrial Park is a game-changer in the business and industrial landscape.",
    status: "Ongoing",
  },
];

export const PROJECT_DETAILS: Record<string, ProjectDetail> = {
  meraqui: {
    id: "meraqui",
    name: "Meraqui by Gillco",
    type: "Ultra Luxe Residential",
    location: "Sector 126, Mohali",
    status: "New Launch",
    price: "On Request",
    description:
      "An upcoming residential masterpiece in Sector 126, Mohali featuring 444 exquisitely designed 3 & 4 BHK luxury residences across six iconic high-rise towers, paired with curated open greens and an elevated clubhouse.",
    features: [
      "Elite Clubhouse",
      "Mini Private Theatre",
      "Infinity Pool",
      "Multi Sports Court",
      "Landscaped Greens",
      "Jogging Track",
    ],
    specs: {
      Size: "12 Acres",
      Towers: "6 Towers",
      Configuration: "3 & 4 BHK",
      Units: "444 Residences",
    },
    images: [
      "/assets/meraqui-hero.jpg",
      "/assets/meraqui-pool.jpg",
      "/assets/hero-skyline.jpg",
      "/assets/villas.jpg",
    ],
    externalUrl: "/meraqui",
  },
  parkhills: {
    id: "parkhills",
    name: "Gillco Parkhills",
    type: "Premium Residential",
    location: "Airport Road, Mohali",
    status: "Delivered",
    price: "Sold Out",
    description:
      "Mohali's finest and most sought after S + 19-story high Premium 2, 3, and 4 BHK apartments on Airport Road, Mohali, crafted for expansive skyline views and thriving family life.",
    features: [
      "19 Stories High",
      "2, 3 & 4 BHK Apartments",
      "40+ Lifestyle Amenities",
      "Premium Clubhouse",
      "Swimming Pool",
      "Landscaped Gardens",
    ],
    specs: {
      Stories: "S + 19",
      Units: "600+ Residences",
      BHK: "2, 3 & 4 BHK",
      Area: "1,800 – 2,800 sq.ft.",
    },
    images: ["/assets/parkhills.jpg", "/assets/meraqui-pool.jpg", "/assets/hero-skyline.jpg"],
  },
  palms: {
    id: "palms",
    name: "Gillco Palms",
    type: "Residential",
    location: "Kharar-Landran Road, Mohali",
    status: "Delivered",
    price: "Sold Out",
    description:
      "Nestled on Kharar-Landran Road, Mohali featuring premium 2 BHK and 3 BHK living spaces designed to blend comfort and elegance.",
    features: [
      "Spacious Apartments",
      "24 Hr Water Supply",
      "24 Hr Security & Surveillance",
      "24 Hr In-house Ambulance",
      "100% Harvesting for Horticulture",
      "3.5 km From Chandigarh",
    ],
    specs: {
      BHK: "2 / 3 BHK Floors",
      Units: "100+",
      Location: "Sector 115, Kharar",
    },
    images: ["/assets/villas.jpg", "/assets/parkhills.jpg", "/assets/meraqui-pool.jpg"],
  },
  villas: {
    id: "villas",
    name: "Gillco Villas",
    type: "Independent Villas",
    location: "Gillco Valley",
    status: "Delivered",
    price: "Sold Out",
    description:
      "Artistically designed 200 Duplex Villas in Gillco Valley for those who value independent lifestyle in a serene gated community environment.",
    features: [
      "Duplex Villas",
      "Landscaped Greens",
      "Premium Interiors",
      "Community Living",
      "24x7 Security",
      "Part of Gated Township",
    ],
    specs: {
      Units: "200",
      Type: "Duplex Villas",
      BHK: "3–4 BHK",
    },
    images: ["/assets/villas.jpg", "/assets/meraqui-pool.jpg"],
  },
  floors: {
    id: "floors",
    name: "Gillco Floors",
    type: "Independent Floors",
    location: "Sector 127, Mohali",
    status: "Delivered",
    price: "Sold Out",
    description:
      "Experience the comfort of independent living with thoughtfully designed Ground + 2, 3BHK Floors that offer privacy and space.",
    features: [
      "3BHK Independent Floors",
      "Part of Gated Township",
      "Premium Interiors",
      "Modular Kitchen",
      "Community Living",
      "24x7 Security",
    ],
    specs: {
      BHK: "3 BHK Floors",
      Location: "Sector 127, Mohali",
      Area: "1,450 sq.ft.",
    },
    images: ["/assets/parkhills.jpg", "/assets/villas.jpg"],
  },
  towers: {
    id: "towers",
    name: "Gillco Towers",
    type: "High Rise Apartments",
    location: "Sector 127, Mohali",
    status: "Delivered",
    price: "Sold Out",
    description:
      "Gillco Towers brought together spacious living and contemporary design through thoughtfully crafted 3 & 4 BHK residences.",
    features: [
      "3 & 4 BHK Apartments",
      "Part of Gated Township",
      "Premium Interiors",
      "Modular Kitchen",
      "Community Living",
      "24x7 Security",
    ],
    specs: {
      BHK: "3 & 4 BHK",
      Location: "Sector 127, Mohali",
      Area: "1,650 – 2,550 sq.ft.",
    },
    images: ["/assets/hero-skyline.jpg", "/assets/parkhills.jpg"],
  },
  heights: {
    id: "heights",
    name: "Gillco Heights",
    type: "High Rise Apartments",
    location: "Sector 127, Mohali",
    status: "Delivered",
    price: "Sold Out",
    description:
      "Envisioned as a thoughtfully planned residential community offering spacious 2 & 3 BHK apartments designed for modern family living.",
    features: [
      "2 & 3 BHK Apartments",
      "Part of Gated Township",
      "Premium Interiors",
      "Modular Kitchen",
      "Community Living",
      "24x7 Security",
    ],
    specs: {
      BHK: "2 & 3 BHK",
      Location: "Sector 127, Mohali",
      Area: "1,250 – 1,750 sq.ft.",
    },
    images: ["/assets/parkhills.jpg", "/assets/hero-skyline.jpg"],
  },
  "industrial-park": {
    id: "industrial-park",
    name: "Gillco Industrial Park",
    type: "Industrial",
    location: "Airport Road, Mohali",
    status: "Ongoing",
    price: "On Request",
    description:
      "200 acres of development on Airport Road, Mohali, Gillco Industrial Park is a game-changer in the business and industrial landscape.",
    features: [
      "200 Acres",
      "IT City Mohali, Airport Road",
      "Industrial Plots",
      "Showrooms",
      "Modern Infrastructure",
      "Business-Friendly",
    ],
    specs: {
      Size: "200 Acres",
      Type: "Industrial",
      Location: "IT City Mohali",
    },
    images: ["/assets/industrial-park.jpg", "/assets/hero-skyline.jpg"],
  },
};
