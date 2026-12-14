export interface Maestro {
  id: string;
  name: string;
  firm: string;
  discipline: string;
  credential: string;
  works: string[];
  quote?: string;
}

export interface ResidencePlan {
  id: string;
  config: string;
  type: string;
  variant: string;
  area: number;
  dimensions: string;
  highlights: string[];
}

export interface AmenityItem {
  title: string;
  note: string;
  category: string;
}

export const MERAQUI_INFO = {
  developer: "AMX Group",
  tagline: "Majestic · Mesmerising · Marvellous",
  address: "AMX Group Project Site, Sector 126, Mohali, Punjab 140301",
  phone: "+91 00000 00000",
  phoneHref: "+910000000000",
  email: "contact@amxgroup.in",
  rera: "RERA REGISTRATION NO. AMX-RERA-DEMO-2026",
  disclaimer:
    "This site is purely conceptual and does not constitute a legally binding offer. All images are artist's impressions and not necessarily fully representative. Services, infrastructure, designs, amenities, site plans, layout plans, floor plans, areas, dimensions, specifications and elevations are tentative and subject to variation without notice until final completion, at the sole discretion of the competent statutory authorities or the company. Meraqui is a government approved group housing project.",
};

export const MAESTROS: Maestro[] = [
  {
    id: "manit-rastogi",
    name: "Manit Rastogi",
    firm: "Morphogenesis",
    discipline: "Principle Architecture",
    credential:
      "Founded 1996. Practising across eight countries and ranked among the world's hundred largest studios by Building Design, London. Author of the S.O.U.L. philosophy — sustainability, optimisation, uniqueness, livability.",
    works: [
      "Surat Diamond Bourse",
      "Trump Towers, Gurugram",
      "Infosys Campus, Nagpur",
      "JW Marriott, Chandigarh",
    ],
  },
  {
    id: "suneet-mohindru",
    name: "Suneet Mohindru",
    firm: "Oracles",
    discipline: "Landscape",
    credential:
      "Design, planning and conservation held as one continuum — architecture and landscape drawn together, from inception through construction administration.",
    works: [
      "IGI Airport, Terminal 1",
      "DLF Magnolias",
      "M3M Golf Estate",
      "Jagannath Temple, Puri",
    ],
  },
  {
    id: "ajay-gupta",
    name: "Ajay Gupta",
    firm: "Perceptive Ideas",
    discipline: "Structure",
    credential:
      "Consulting engineers for tall buildings, residential towers and mixed-use — structural intelligence resolved as techno-commercial solutions.",
    works: ["Thapar University, Patiala", "M3M 65th Avenue"],
  },
  {
    id: "mohammad-nafees",
    name: "Mohammad Nafees",
    firm: "Paradise Consultants",
    discipline: "MEP",
    credential:
      "Full-spectrum mechanical, electrical and plumbing consultancy across every phase — multi-storey residences, hotels, townships and institutional work.",
    works: ["DLF Emporio, Delhi", "Emaar", "Godrej", "ITC Hotels"],
  },
  {
    id: "sarvdeep-basur",
    name: "Sarvdeep Basur",
    firm: "Lucent Worldwide",
    discipline: "Lighting",
    credential:
      "Three decades of architectural lighting from studios in London, New York and Sydney — work delivered in more than forty countries, interiors to exteriors.",
    works: [
      "Ram Mandir, Ayodhya",
      "Guwahati Airport",
      "Grand Paris Express",
      "IFC, China",
    ],
  },
  {
    id: "baba-vyas",
    name: "Sri Guru Baba Vyas",
    firm: "Pranaurja",
    discipline: "Vastu",
    credential:
      "Four decades of Vastu Shastra. A consultant and spiritual mentor who draws the line between the physical and the metaphysical, and then works on both sides of it.",
    works: [],
    quote:
      "Beyond architecture, at Meraqui, design is a symphony of structure, space, and energy.",
  },
];

export const ARCHITECTURE_VIEWS = [
  {
    title: "The Arrival Court",
    caption: "Double-height air-conditioned grand entrance lobbies framed in travertine stone.",
    image: "/assets/meraqui-hero.jpg",
  },
  {
    title: "The Podium Gardens",
    caption: "Over 70% open landscaped greens with vehicular-free pedestrian avenues.",
    image: "/assets/meraqui-pool.jpg",
  },
  {
    title: "The Skyline Towers",
    caption: "Six sculptural Stilt + 25 towers built with advanced Mivan construction.",
    image: "/assets/hero-skyline.jpg",
  },
  {
    title: "The Greek Clubhouse",
    caption: "Multi-level leisure pavilion inspired by classical Mediterranean proportion.",
    image: "/assets/villas.jpg",
  },
];

export const AMENITIES: AmenityItem[] = [
  {
    title: "The Infinity Horizon Pool",
    note: "Edgeless, west-facing, held above the podium",
    category: "Water",
  },
  {
    title: "The All-Season Pool",
    note: "Temperature controlled, sheltered, year round",
    category: "Water",
  },
  {
    title: "The Mindfulness Zone",
    note: "Yoga and meditation, screened by tree avenue",
    category: "Wellness",
  },
  {
    title: "The Epicurean Pavilion",
    note: "Private dining, barbeque preparation, event lawn",
    category: "Social",
  },
  {
    title: "The Indoor Games Parlour",
    note: "Billiards, table tennis, card lounge",
    category: "Leisure",
  },
  {
    title: "The Advanced Fitness Studio",
    note: "Strength, cardio and functional floors",
    category: "Wellness",
  },
  {
    title: "The Little Kingdom",
    note: "Kids' play area, kids pool, creche",
    category: "Family",
  },
  {
    title: "The Champion's Sports Court",
    note: "Pickleball, padel, badminton, futsal, multi-play",
    category: "Sports",
  },
  {
    title: "The Athletic Track",
    note: "Full-perimeter running track",
    category: "Sports",
  },
  {
    title: "The Star Gazing Deck",
    note: "Elevated viewing deck above the meadow",
    category: "Leisure",
  },
  {
    title: "The Open-Air Theatre",
    note: "Amphitheatre seating onto the recreational lawn",
    category: "Social",
  },
  {
    title: "The Pet Park",
    note: "Enclosed, shaded, with its own water feature",
    category: "Family",
  },
];

export const RESIDENCE_PLANS: ResidencePlan[] = [
  {
    id: "3-t1",
    config: "3 BHK + S",
    type: "Type 1",
    variant: "Extended Balcony Unit",
    area: 3500,
    dimensions: "Wrap-around 8 ft deep sky deck",
    highlights: ["3 Bedrooms + Servant Suite", "Double-height foyer", "Modular Kitchen with Hob & Chimney"],
  },
  {
    id: "3-t2",
    config: "3 BHK + S",
    type: "Type 2",
    variant: "Compact Unit",
    area: 3150,
    dimensions: "Efficient dual-aspect cross-ventilated plan",
    highlights: ["3 Bedrooms + Servant Suite", "Imported Vitrified Living", "Smart Home Automation"],
  },
  {
    id: "3-t3",
    config: "3 BHK + S",
    type: "Type 3",
    variant: "Standard Unit",
    area: 3200,
    dimensions: "Balanced corner-facing luxury residence",
    highlights: ["3 Bedrooms + Servant Suite", "Wooden Bedroom Flooring", "Split AC Pre-installed"],
  },
  {
    id: "4-t1",
    config: "4 BHK + S",
    type: "Type 1",
    variant: "Extended Balcony Unit",
    area: 4550,
    dimensions: "Panoramic 270° vista sky villa",
    highlights: ["4 Bedrooms + Servant Suite", "Private Lift Lobby", "Expansive Family Lounge"],
  },
  {
    id: "4-t2",
    config: "4 BHK + S",
    type: "Type 2",
    variant: "Standard Unit",
    area: 4350,
    dimensions: "Grand formal living & dining pavilion",
    highlights: ["4 Bedrooms + Servant Suite", "Walk-in Wardrobes", "3-Tier Security Access"],
  },
];

export const LOCATION_DISTANCES = [
  { place: "Chandigarh International Airport", time: "07 min" },
  { place: "Mohali Cricket Stadium", time: "12 min" },
  { place: "Fortis & Max Hospitals", time: "14 min" },
  { place: "ISB & IISER Mohali", time: "16 min" },
  { place: "Elante Mall", time: "18 min" },
  { place: "Chandigarh · Sector 17", time: "22 min" },
];
