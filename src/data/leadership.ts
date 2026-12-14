export interface LeaderProfile {
  name: string;
  title: string;
  quote: string;
  bio: string[];
  image: string;
  side: "left" | "right";
}

export interface ExecutiveMember {
  name: string;
  title: string;
  desc: string;
  image: string;
}

export const LEADERS: LeaderProfile[] = [
  {
    name: "Mr. Ranjit Singh Gill",
    title: "Founder - Gillco Group",
    quote:
      "At Gillco, we believe that integrity is more than just a word; it is the very foundation upon which we have built lasting relationships with people and families.",
    bio: [
      "The founder of Gillco, Mr. Ranjit Singh Gill is a first-generation entrepreneur whose vision has been instrumental in shaping the urban landscape of Mohali. An alumnus of Government College, Ropar, where he pursued a Bachelor of Arts, Mr. Gill laid the foundation of the organisation with a clear and enduring belief of building not just homes, but communities anchored in trust, integrity and long-term value.",
      "Under his leadership, Gillco has evolved into a credible and respected name in the region, guided by a philosophy that places relationships at the centre of development. His interests in politics, spirituality, and philanthropy have informed a leadership style that is both pragmatic and values-driven. Over the years, his contributions have been recognised by leading institutions, including honours from The Times of India and India Today, where he was awarded Best Builder by the Hon'ble Chief Minister.",
      "As Gillco continues to grow, Mr. Gill remains focused on future-ready development, embracing change, encouraging innovation, and upholding the core values that have defined the group's journey. His vision continues to guide the organisation in building not just spaces, but lasting legacies.",
    ],
    image: "/assets/hero-skyline.jpg",
    side: "left",
  },
  {
    name: "Mr. Tejpreet Singh Gill",
    title: "Managing Director - Gillco Group",
    quote:
      "Gillco's vision for the future is defined by innovation, growth and an unwavering dedication to excellence.",
    bio: [
      "Mr. Tejpreet Singh Gill represents the next phase of leadership at Gillco Group, bringing a global perspective and a forward-looking approach to the organisation's growth. Educated at Bishop Cotton School, Shimla, and a graduate in Business Administration from GD Goenka, Gurgaon, with further academic exposure at Lancaster University, UK, he combines structured business understanding with a contemporary outlook on development.",
      "At Gillco, his vision is anchored in strengthening the group's role as a key contributor to Mohali's emergence as a high-potential urban centre. His approach reflects a conscious blend of tradition and modernity. Under his leadership, Gillco continues to create spaces that go beyond functionality, integrating design, technology, and planning to deliver developments that resonate with both aspiration and practicality. This commitment to quality and innovation has been recognised through several prestigious accolades, including Hindustan Times' Real Estate Developer of the Year, 40 Under 40 Most Influential Leaders (2021-22), India Today's Icons of India (2022), and India's Greatest Brand (2021-22) by AsiaOne.",
      "A fitness enthusiast with a keen interest in paddle, fine timepieces, and performance cars, Mr. Tejpreet Singh Gill brings a disciplined yet dynamic energy to his role. As Gillco expands its footprint, his focus remains on scaling responsibly while upholding the legacy of trust and excellence that defines the group.",
    ],
    image: "/assets/meraqui-hero.jpg",
    side: "right",
  },
  {
    name: "Mr. Amandeep Singh Gill",
    title: "Director - Gillco Group",
    quote:
      "Our goal remains clear: to be an unstoppable force in the real estate industry, creating opportunities and delivering excellence while upholding the trust of our stakeholders.",
    bio: [
      "Mr. Aman Singh Gill brings a globally informed perspective and a dynamic approach to Gillco Group's ongoing expansion. A graduate in International Business from Regent's Business School, London, he combines academic grounding with a keen understanding of evolving market aspirations and consumer behaviour.",
      "At Gillco, his focus remains on sustaining the group's role as a key contributor to Mohali's transformation while continuously elevating the quality and long-term value of its developments. He places strong emphasis on stakeholder relationships, recognising the trust of customers and shareholders as central to the organisation's growth. His contributions have been recognised with honours including the India Today Best Builder Award, presented by the Hon'ble Chief Minister, reflecting the group's continued pursuit of excellence.",
      "An accomplished pickleball player and travel enthusiast with a passion for automobiles, Aman Singh Gill brings an energetic and progressive outlook to the organisation. As Gillco looks ahead, he remains focused on driving sustained growth, creating new opportunities, and reinforcing the trust that defines the brand.",
    ],
    image: "/assets/parkhills.jpg",
    side: "left",
  },
];

export const EXECUTIVE_TEAM: ExecutiveMember[] = [
  {
    name: "Ms. Ritika Sachdeva",
    title: "CEO - Gillco Group",
    desc: "At the helm of Gillco, Ms. Ritika Sachdeva is a powerhouse in commercial real estate. With a keen eye for emerging markets and a strong ability to forge strategic partnerships, she has been instrumental in Gillco's remarkable growth.",
    image: "/assets/industrial-park.jpg",
  },
  {
    name: "Mr. Daljit Singh",
    title: "GM - Estates",
    desc: "With an instinct for market trends and a deep understanding of economic landscapes, Mr. Daljit Singh has navigated Gillco toward consistent success. By fostering a collaborative work environment, he has attracted top talent and propelled the company to new heights.",
    image: "/assets/villas.jpg",
  },
];
