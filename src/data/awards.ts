export interface AwardItem {
  year: string;
  title: string;
  desc: string;
  pub: string;
  pubStyle: "sans" | "forbes" | "sans-bold" | "myfm" | "ht";
}

export const AWARDS: AwardItem[] = [
  {
    year: "2022",
    title: "Asia One India's Greatest Brand",
    desc: "Honoured by Asia-One Magazine as one of India's Greatest Brands.",
    pub: "ASIA ONE",
    pubStyle: "sans",
  },
  {
    year: "2022",
    title: "Most Influential Leaders 2021-22",
    desc: "Mr. Tejpreet Singh Gill honoured by Asia-One Magazine in the 40 Under 40 Most Influential Leaders category.",
    pub: "ASIA ONE",
    pubStyle: "sans",
  },
  {
    year: "2022",
    title: "Forbes India Celebrity 100",
    desc: "Tejpreet Gill recognized on the prestigious Forbes India Celebrity 100 for his extraordinary leadership and unparalleled contributions to real estate.",
    pub: "Forbes",
    pubStyle: "forbes",
  },
  {
    year: "2022",
    title: "India Today: Icons of India",
    desc: "Recognized and felicitated as the face of the region's most successful real estate group, further solidifying Gillco's legacy of excellence.",
    pub: "INDIA TODAY",
    pubStyle: "sans-bold",
  },
  {
    year: "2022",
    title: "MY FM Excellence Awards",
    desc: "Awarded the MY FM Young Entrepreneur Real Estate Award, celebrating our commitment to innovation and growth.",
    pub: "MY FM",
    pubStyle: "myfm",
  },
  {
    year: "2022",
    title: "Forbes Limelight - Tycoon of Tomorrow",
    desc: "Featured in Forbes' December issue as a 'Tycoon of Tomorrow', marking a golden milestone in Gillco Group's legacy.",
    pub: "Forbes",
    pubStyle: "forbes",
  },
  {
    year: "2010",
    title: "Hindustan Times Real Estate Developer of the Year",
    desc: "Recognized by Hindustan Times as a leading real estate developer for the fifth consecutive year.",
    pub: "Hindustan Times",
    pubStyle: "ht",
  },
  {
    year: "2009",
    title: "Hindustan Times Real Estate Developer of the Year",
    desc: "Awarded by Hindustan Times for excellence in real estate development.",
    pub: "Hindustan Times",
    pubStyle: "ht",
  },
  {
    year: "2008",
    title: "Hindustan Times Real Estate Developer of the Year",
    desc: "Recognized by Hindustan Times for sustained leadership in the real estate sector.",
    pub: "Hindustan Times",
    pubStyle: "ht",
  },
  {
    year: "2007",
    title: "Hindustan Times Real Estate Developer of the Year",
    desc: "Awarded by Hindustan Times for innovation and excellence in real estate.",
    pub: "Hindustan Times",
    pubStyle: "ht",
  },
  {
    year: "2006",
    title: "Hindustan Times Real Estate Developer of the Year",
    desc: "First recognition by Hindustan Times as a leading real estate developer.",
    pub: "Hindustan Times",
    pubStyle: "ht",
  },
];
