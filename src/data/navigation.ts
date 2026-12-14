export interface NavDropdownItem {
  label: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
  testId: string;
  dropdown?: NavDropdownItem[];
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/", testId: "v13-menu-home" },
  {
    label: "Gillco Legacy",
    href: "/about",
    testId: "v13-menu-gillco-legacy",
    dropdown: [
      { label: "About Gillco", href: "/about" },
      { label: "Vision & Philosophy", href: "/vision" },
      { label: "Leadership", href: "/leadership" },
      { label: "Journey", href: "/journey" },
      { label: "Awards & Recognitions", href: "/awards" },
    ],
  },
  {
    label: "Projects",
    href: "/projects",
    testId: "v13-menu-projects",
    dropdown: [
      { label: "All Projects", href: "/projects" },
      { label: "Featured", href: "/projects/featured" },
      { label: "Residential", href: "/projects/residential" },
      { label: "Industrial", href: "/projects/industrial" },
    ],
  },
  { label: "Spotlight", href: "/spotlight", testId: "v13-menu-spotlight" },
  {
    label: "Culture",
    href: "/culture/humans",
    testId: "v13-menu-culture",
    dropdown: [
      { label: "Humans of Gillco", href: "/culture/humans" },
      { label: "CSR Initiatives", href: "/culture/csr" },
    ],
  },
  { label: "Careers", href: "/careers", testId: "v13-menu-careers" },
  { label: "Contact", href: "/contact", testId: "v13-menu-contact" },
];

export const ANNOUNCEMENTS = [
  {
    date: "July 2026",
    title: "Gillco Group to invest ₹800 crore to develop 12-acre housing project in Mohali",
  },
  {
    date: "Dec 2024",
    title: "Gillco Unveils Meraqui In Style — A premium high-rise lifestyle development for upscale living in Sector 126, Mohali",
  },
  {
    date: "Nov 2024",
    title: "Tricity's Biggest Run For Health Marathon — A health initiative led by Gillco Group",
  },
  {
    date: "Oct 2024",
    title: "Gillco Group Featured in Business Standard — Recognition of our commitment to quality & innovation",
  },
  {
    date: "Sep 2024",
    title: "Gillco Industrial Park crosses 200 acres of operational excellence on IT City Road",
  },
  {
    date: "Aug 2024",
    title: "Forbes India Celebrity 100 — Tejpreet Singh Gill recognized for visionary leadership",
  },
];

export const MILESTONES = [
  { number: "25", suffix: "+", label: "Years of Excellence" },
  { number: "19", suffix: "+", label: "Projects Delivered" },
  { number: "6000", suffix: "+", label: "Happy Families" },
  { number: "43", suffix: "M+", label: "Sq. Ft. Developed" },
];
