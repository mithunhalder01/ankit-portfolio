export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  tags: string[];
  link: string;
}

export interface TestimonialItem {
  id: string;
  text: string;
  name: string;
  position: string;
  company: string;
  avatar: string;
  rating: number;
}

export const STATS_DATA: StatItem[] = [
  { id: "projects", value: 400, suffix: "+", label: "Projects Completed" },
  { id: "partners", value: 22, suffix: "+", label: "Partnerships Worldwide" },
  { id: "satisfaction", value: 99, suffix: "%", label: "Client Satisfaction" },
];

export const SERVICES_DATA: ServiceCard[] = [
  {
    id: "uiux",
    title: "UI/UX Design",
    description: "Designing seamless, high-fidelity mobile app interfaces and interactive prototypes centered on natural user habits.",
    image: "/src/assets/images/uiux_mockup_1781608416080.jpg",
    tags: ["Mobile Apps", "User Journeys", "Wireframing", "Figma Prototyping"],
  },
  {
    id: "web",
    title: "Web Design",
    description: "Building bleeding-edge responsive websites and complex SaaS dashboards with bespoke visual systems and premium micro-interactions.",
    image: "/src/assets/images/web_design_mockup_1781608433007.jpg",
    tags: ["SaaS Dashboards", "Awwwards Layouts", "Next.JS Ready", "WebGL Interaction"],
  },
  {
    id: "illustration",
    title: "Illustration & Art",
    description: "Injecting distinct storyboards and hand-crafted graphic resources to establish an immediate elite and premium visual identity.",
    image: "/src/assets/images/creative_illustration_1781608450987.jpg",
    tags: ["Bespoke Artwork", "3D Geometric Ribbons", "Custom Icons", "Brand Collateral"],
  },
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "runatours",
    title: "RunaTours",
    subtitle: "Luxury Travel Booking Ecosystem",
    description: "An elegant booking canvas boasting fluid horizontal swipes, responsive grid maps, and biometric checkout mechanics. Winner of CSS Design Awards.",
    image: "/src/assets/images/uiux_mockup_1781608416080.jpg",
    tags: ["UI/UX", "App Design", "Travel Tech"],
    link: "#",
  },
  {
    id: "zenith",
    title: "Zenith SaaS",
    subtitle: "Next-gen FinTech Analytics",
    description: "An advanced data visualization terminal designed for high-frequency trading. Built with custom charts, soft glassmorphism, and instant feedback loops.",
    image: "/src/assets/images/web_design_mockup_1781608433007.jpg",
    tags: ["SaaS Dashboard", "Data Viz", "Web Development"],
    link: "#",
  },
  {
    id: "quantum",
    title: "Quantum Brand Identity",
    subtitle: "Futuristic Digital Art Concepts",
    description: "A comprehensive design language centering around custom abstract geometry, fluid physical mockups, and micro-animations for an AI venture-capital firm.",
    image: "/src/assets/images/creative_illustration_1781608450987.jpg",
    tags: ["Illustration", "3D Brand Identity", "Creative Direction"],
    link: "#",
  },
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "t1",
    text: "Working with this designer was a game-changer for our product launch. The level of craftsmanship, polish, and fluid UI layout immediately impressed all our investors.",
    name: "Sarah Jenkins",
    position: "VP of Product",
    company: "ScribeAI",
    avatar: "https://picsum.photos/seed/sarah/150/150",
    rating: 5,
  },
  {
    id: "t2",
    text: "They possess an incredibly rare mix of technical depth, strategy, and empathy. The dashboard layouts they created elevated our daily user engagement by over forty-five percent.",
    name: "Alex Thorne",
    position: "Founder & CEO",
    company: "Veridian Labs",
    avatar: "https://picsum.photos/seed/alex/150/150",
    rating: 5,
  },
  {
    id: "t3",
    text: "The web design has given us an unmatched premium presence on the market. Every animation feels incredibly organic, buttery smooth, and meticulously balanced.",
    name: "Elena Rostova",
    position: "Head of Marketing",
    company: "Novus Digital",
    avatar: "https://picsum.photos/seed/elena/150/150",
    rating: 5,
  },
];

export const ABOUT_TAGS = [
  "Web Design",
  "App Design",
  "UI/UX Design",
  "SaaS Dashboards",
  "Brand Systems",
  "Interactive Animation",
  "Framer Motion",
  "WebGL Assets",
  "Typography Masterweight",
  "Creative Direction"
];
