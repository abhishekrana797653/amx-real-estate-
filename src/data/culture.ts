export interface HumanStory {
  name: string;
  brief: string;
  image: string;
  videoId: string;
}

export interface CsrInitiative {
  title: string;
  date: string;
  excerpt: string;
  image: string;
  link: string;
  tag: string;
}

export const HUMAN_STORIES: HumanStory[] = [
  {
    name: "Ms. Kulpreet Brar",
    brief:
      "Kulpreet Brar is a fierce woman who has redefined the meaning of hard work & dedication. She symbolises strong women who are born to achieve & conquer.",
    image: "/assets/villas.jpg",
    videoId: "uGQFik_Yokg",
  },
  {
    name: "Col. SPS Gill",
    brief:
      "Col. SPS Gill is a valourous soldier who has served the country with pride all his life. His courageous story and all-positive view of life are worth watching every second.",
    image: "/assets/parkhills.jpg",
    videoId: "uXjQ_tmxgZQ",
  },
  {
    name: "Ms. Sangeeta Gupta",
    brief:
      "Turning her weakness into her strength, Sangeeta Gupta is a mother who became her family's cornerstone through their journey.",
    image: "/assets/meraqui-pool.jpg",
    videoId: "d4N2_fZR-WI",
  },
  {
    name: "Mr. Jagbir Maangat",
    brief:
      "Jagbir Maangat is an entrepreneur and believer who fought against all odds to entrench a successful life and career for himself.",
    image: "/assets/industrial-park.jpg",
    videoId: "NMVc9gBlWSU",
  },
  {
    name: "Brig. Inderjeet Singh",
    brief:
      "Witness Brig. Inderjeet Singh's inspiring journey of courage and resilience, from serving in the 1971 war to redefining life beyond the army.",
    image: "/assets/hero-skyline.jpg",
    videoId: "DP9NVfoNZew",
  },
  {
    name: "Ms. Dheeraj",
    brief:
      "Ms. Dheeraj's journey from adversity to recovery reflects extraordinary resilience, inspiring hope and strength in those facing life's toughest struggles.",
    image: "/assets/meraqui-hero.jpg",
    videoId: "d4N2_fZR-WI",
  },
];

export const CSR_FEATURED = {
  title: "Gillco Stands with Punjab: Together in Strength and Solidarity",
  date: "August 2025",
  excerpt:
    "When Punjab needed us, we stood together. A heartfelt initiative reaffirming Gillco's commitment to the land that has nurtured our story for over two decades.",
  image: "/assets/villas.jpg",
  link: "https://www.youtube.com/watch?v=3-5jh6JGSUA",
  tag: "Latest",
};

export const CSR_INITIATIVES: CsrInitiative[] = [
  {
    title: "Langar Service on the occasion of Gurupurab",
    date: "June 2022",
    excerpt:
      "On the auspicious Guruparab of Sri Guru Hargobind Singh, Gillco Group organised a Langar service — a humble offering to the community and a tribute to Sikh values.",
    image: "/assets/parkhills.jpg",
    link: "https://m.facebook.com/gillcogroupofficial/posts/1747949502216562/",
    tag: "Community",
  },
  {
    title: "Run for Health Marathon",
    date: "February 2023",
    excerpt:
      "Tricity's biggest 'Run for Health' marathon powered by Gillco Group — bringing together thousands across age groups to celebrate fitness and wellness.",
    image: "/assets/meraqui-pool.jpg",
    link: "https://www.facebook.com/gillcogroupofficial/videos/857669398637716/",
    tag: "Health",
  },
  {
    title: "Run for Health Marathon",
    date: "January 2020",
    excerpt:
      "The legacy edition of Gillco's flagship 'Run for Health' marathon — a moment that solidified Gillco's commitment to public wellness in the Tricity region.",
    image: "/assets/villas.jpg",
    link: "https://www.facebook.com/share/p/15cxxdBqwi/",
    tag: "Health",
  },
  {
    title: "Blood Donation Camp at Gillco Park Hills",
    date: "November 2021",
    excerpt:
      "Gillco Park Hills hosted a blood donation camp, mobilising residents and the wider community to contribute to a life-saving cause.",
    image: "/assets/meraqui-hero.jpg",
    link: "https://www.facebook.com/story.php?story_fbid=1604010966610417&id=192323624445832",
    tag: "Health",
  },
  {
    title: "COVID Vaccination Drive",
    date: "May 2020",
    excerpt:
      "During the pandemic's hardest months, Gillco Group organised a vaccination drive — protecting our communities and supporting frontline efforts.",
    image: "/assets/industrial-park.jpg",
    link: "https://www.facebook.com/story.php?story_fbid=1456155744729274&id=192323624445832",
    tag: "Health",
  },
];
