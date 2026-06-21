import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
};

export type ProgramIcon =
  | "users"
  | "book"
  | "package"
  | "chalkboard"
  | "laptop"
  | "sparkles";

export type Program = {
  title: string;
  icon: ProgramIcon;
  summary: string;
  details: string;
};

export type ImpactStat = {
  value: string;
  label: string;
  detail: string;
};

export type GalleryItem = {
  title: string;
  src: string;
  alt: string;
  caption: string;
};

export type IconLabel = {
  icon: LucideIcon;
  label: string;
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Mission", href: "/mission" },
  { label: "Programs", href: "/programs" },
  { label: "Impact", href: "/impact" },
  { label: "Volunteer", href: "/volunteer" },
  { label: "Donate", href: "/donate" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" }
];

export const mission =
  "To bridge the education gap by planting the seed of learning in communities where children have limited access to educational resources.";

export const vision =
  "A future where every child, regardless of background or location, can learn, grow, and dream beyond their environment.";

export const shortDescription =
  "ChalkSeed Initiative helps children in underserved communities access quality basic education, reading support, mentorship, learning materials, and safe community-based learning opportunities.";

export const programs: Program[] = [
  {
    title: "Community Learning Clubs",
    icon: "users",
    summary:
      "Safe neighborhood spaces where children can read, practice core subjects, and build confidence after school.",
    details:
      "Each club is designed around consistent routines, caring adults, and simple learning tools that make support reachable inside the community."
  },
  {
    title: "Reading & Literacy Support",
    icon: "book",
    summary:
      "Small-group reading sessions that strengthen vocabulary, comprehension, phonics, and love for books.",
    details:
      "Children receive patient support at their level, with storybooks, read-aloud time, and literacy activities that make reading less intimidating."
  },
  {
    title: "School Materials Drive",
    icon: "package",
    summary:
      "Exercise books, pencils, backpacks, storybooks, and learning kits for children who need them most.",
    details:
      "Materials are distributed through community partners so children can participate fully in school and home learning."
  },
  {
    title: "Volunteer Tutoring",
    icon: "chalkboard",
    summary:
      "Structured tutoring from trained volunteers who help children revisit lessons and prepare for classwork.",
    details:
      "Volunteers focus on basic literacy, numeracy, homework support, study habits, and encouragement."
  },
  {
    title: "Digital Learning Access",
    icon: "laptop",
    summary:
      "Guided access to tablets, digital lessons, and basic technology exposure in a supervised setting.",
    details:
      "The goal is practical digital confidence, not screen time for its own sake, with children learning through safe, purposeful activities."
  },
  {
    title: "Mentorship for Children",
    icon: "sparkles",
    summary:
      "Mentorship circles that help children develop self-belief, character, curiosity, and bigger dreams.",
    details:
      "Mentors model possibility, listen with patience, and help children connect learning to the future they can imagine."
  }
];

export const impactStats: ImpactStat[] = [
  {
    value: "500+",
    label: "Children Reached",
    detail: "Learners supported through clubs, tutoring, literacy sessions, and mentoring."
  },
  {
    value: "30+",
    label: "Volunteers",
    detail: "Community-minded adults and young professionals giving time and skill."
  },
  {
    value: "15+",
    label: "Communities",
    detail: "Local communities connected to safe, consistent learning support."
  },
  {
    value: "1,000+",
    label: "Learning Materials Distributed",
    detail: "Books, writing tools, backpacks, and basic supplies placed in children's hands."
  }
];

export const testimonials = [
  {
    quote:
      "The reading club gives children a place to practice without fear. They are beginning to ask better questions and enjoy books.",
    name: "Community Teacher",
    role: "Program partner"
  },
  {
    quote:
      "Volunteering here reminds me that small, consistent help can change how a child sees school.",
    name: "ChalkSeed Volunteer",
    role: "Tutoring team"
  },
  {
    quote:
      "The school materials support helped our children return to class with confidence.",
    name: "Parent Representative",
    role: "Community partner"
  }
];

export const gallery: GalleryItem[] = [
  {
    title: "Reading Club",
    src: "/images/reading-club.png",
    alt: "Children reading storybooks with a volunteer mentor",
    caption: "Children build fluency and confidence through guided reading circles."
  },
  {
    title: "Materials Drive",
    src: "/images/materials-drive.png",
    alt: "Volunteers distributing notebooks, pencils, and backpacks to children",
    caption: "Learning kits help children show up prepared for school."
  },
  {
    title: "Digital Learning",
    src: "/images/digital-learning.png",
    alt: "Children using a tablet with a mentor during a learning session",
    caption: "Supervised digital access opens new ways to practice and explore."
  },
  {
    title: "Community Learning",
    src: "/images/chalkseed-hero.png",
    alt: "Children learning with a mentor in an open community classroom",
    caption: "Safe community spaces keep learning close to where children live."
  }
];

export const founderProfile = {
  name: "Catherine Olusola",
  title: "Founder, ChalkSeed Initiative",
  location: "Ekiti State, Nigeria",
  image: "/images/catherine-olusola-founder.png",
  summary:
    "Catherine Olusola is a retired senior education professional and instructional leader with over 25 years of progressive experience in teaching, mentorship, classroom leadership, and school administration.",
  highlights: [
    "Former Assistant Headmistress at Community Primary School I, Ipao Ekiti.",
    "Has supported strong academic outcomes, learner discipline, staff mentoring, and school-community engagement.",
    "Career impact includes 1,700+ pupils reached through classroom teaching, mentoring, and school leadership.",
    "Brings practical insight from public primary education into ChalkSeed's community-based learning model."
  ]
};
