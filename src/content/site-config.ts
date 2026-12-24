import type { MarketingImageKey } from "@/lib/images";

export type SiteNavItem =
  | { label: string; href: string }
  | { label: string; children: { label: string; href: string }[] };

export type SiteMetric = {
  label: string;
  value: string;
  note?: string;
};

export type SiteTestimonial = {
  type: "Farmer story" | "Provider story" | "Partner quote";
  name: string;
  role: string;
  quote: string;
  image: MarketingImageKey;
  isPlaceholder?: boolean;
};

export type SiteFaqItem = {
  question: string;
  answer: string;
};

export const siteConfig = {
  name: "MechAfrica",
  tagline: "Farm services. Produce markets. Equipment access.",
  description:
    "MechAfrica connects farmers to agricultural services and introduces Markets for produce sales and equipment sourcing, with sales agent support. Built in Ghana for the realities of farming.",
  url: "https://mechafrica.com",

  ussd: {
    code: "*928*123#",
    telHref: "tel:*928*123%23",
  },

  appLinks: {
    farmer: {
      playStore: "https://example.com/farmers-play-store",
      appStore: "https://example.com/farmers-app-store",
    },
    provider: {
      playStore: "https://example.com/providers-play-store",
      appStore: "https://example.com/providers-app-store",
    },
    agents: {
      contact: "mailto:hello@mechafrica.com?subject=MechAfrica%20agent%20access",
    },
  },

  contact: {
    email: "hello@mechafrica.com",
    phone: "+233 552 778 748",
    address: "Kumasi, Ghana",
  },

  social: {
    x: "https://twitter.com",
    linkedin: "https://linkedin.com",
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
  },

  partnershipLine:
    "Built through the partnership of leading organizations in agricultural innovation and support.",
} as const;

export const navItems: SiteNavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Solutions",
    children: [
      { label: "For Farmers", href: "/solutions/farmers" },
      { label: "For Service Providers", href: "/solutions/service-providers" },
      { label: "For Agents", href: "/solutions/agents" },
    ],
  },
  { label: "Markets", href: "/markets" },
  { label: "Partners", href: "/partners" },
  { label: "Contact", href: "/contact" },
];

export const founder = {
  name: "MechLink Limited",
  note: "Founder & developer",
  image: "/images/marketing/mechlink.png",
  url: "https://mechlink.org",
} as const;

export const partners = [
  {
    name: "AGRA",
    note: "Partner",
    image: "/images/marketing/Agra.png",
  },
  {
    name: "Agrinvest Limited",
    note: "Partner",
    image: "/images/marketing/agrinvest.png",
  },
  {
    name: "AgriSource Global",
    note: "Partner",
    image: "/images/marketing/agrisourceglobal.jpg",
  },
  {
    name: "Utrack Africa",
    note: "Partner",
    image: "/images/marketing/utrackafrica.svg",
  }
] as const;

export const platformHighlights = [
  {
    title: "Service request management",
    description:
      "Capture demand, route it to providers, and track each job from request to completion.",
  },
  {
    title: "Multi-farm support",
    description:
      "Manage multiple farms or communities while keeping requests and updates clear.",
  },
  {
    title: "Asset and provider management",
    description:
      "Coordinate jobs, teams, and equipment to improve utilization and delivery reliability.",
  },
  {
    title: "Notifications and updates",
    description:
      "Keep farmers and providers aligned with clear status updates and reminders.",
  },
  {
    title: "Offline-first sync",
    description:
      "Keep work moving in low-connectivity areas and sync when a connection returns.",
  },
  {
    title: "Voice notes and rich context",
    description:
      "Share voice notes and context when typing isn’t practical in the field.",
  },
  {
    title: "Location-aware operations",
    description:
      "Support routing and coordination when service delivery spans districts and communities.",
  },
  {
    title: "USSD access for reach",
    description:
      "USSD lets farmers request services without a smartphone.",
  },
] as const;

export const impactMetrics: SiteMetric[] = [
  { label: "Farmers reached", value: "21,759+" },
  { label: "Service providers", value: "3,554+" },
  { label: "Service requests recorded", value: "6,273" },
  { label: "Regions covered", value: "9" },
  { label: "Districts reached", value: "16" },
];

// Verified reach from the SAMA project (Strengthened Access to Mechanization for
// Agribusiness), led by Agrinvest with funding from AGRA. Public-facing figures only.
export const programNote = {
  name: "SAMA",
  full: "Strengthened Access to Mechanization for Agribusiness",
  summary:
    "MechAfrica scaled through SAMA — Strengthened Access to Mechanization for Agribusiness — led by Agrinvest with funding from AGRA.",
} as const;

export const coverage = {
  regionCount: 9,
  districtCount: 16,
  areas: [
    { region: "Ashanti", districts: ["Ejura Sekyeredumase", "Ejisu Municipal"] },
    { region: "Bono", districts: ["Sunyani Municipal"] },
    { region: "Bono East", districts: ["Kintampo North", "Techiman Municipal"] },
    { region: "Central", districts: ["Cape Coast Metropolitan"] },
    { region: "North East", districts: ["Nalerigu Municipal"] },
    { region: "Northern", districts: ["Yendi Municipal", "Tamale Metropolitan"] },
    { region: "Savannah", districts: ["Bole District"] },
    { region: "Upper East", districts: ["Navrongo Municipal", "Bolgatanga Municipal"] },
    {
      region: "Upper West",
      districts: ["Sissala East", "Sissala West", "Wa Municipal", "Wa East Municipal"],
    },
  ],
} as const;

export const womenParticipation = {
  farmers: "65.3%",
  providers: "10.8%",
  providerCount: 71,
} as const;

export const mostRequestedServices = {
  leading: { name: "Ploughing", requests: 2321 },
  others: [
    "Threshing",
    "Planting",
    "Harvesting",
    "Spraying",
    "Fertilizer application",
    "Transportation",
  ],
  topCrops: ["Maize", "Soy", "Rice"],
} as const;

export const testimonials: SiteTestimonial[] = [
  {
    type: "Farmer story",
    name: "Soy farmer",
    role: "Kpugi, Northern Ghana",
    quote:
      "I used to thresh my soy by hand with sticks — it broke the beans and mixed in stones, so buyers paid me less. Now I dial the USSD code to request a thresher. The machine keeps my soy clean, I lose less, and my harvest sells for more.",
    image: "farmers",
  },
  {
    type: "Provider story",
    name: "Kojo A.",
    role: "Agricultural service provider",
    quote:
      "Demand is easier to manage when jobs are organized in one place. I can accept requests, coordinate my team, and keep farmers updated.",
    image: "providers",
    isPlaceholder: true,
  },
  {
    type: "Partner quote",
    name: "Partner representative",
    role: "Partner perspective",
    quote:
      "MechAfrica strengthens service delivery by connecting people, tools, and workflows — including users who rely on USSD and offline access.",
    image: "stories",
    isPlaceholder: true,
  },
];

export const globalFaq: SiteFaqItem[] = [
  {
    question: "What is MechAfrica?",
    answer:
      "MechAfrica connects farmers to farm services in Ghana. Markets adds agent-supported produce sales and equipment sourcing, rolling out in phases.",
  },
  {
    question: "Who can use it?",
    answer:
      "Farmers request services and can sell produce through Markets as access rolls out. Service providers deliver jobs and source equipment. Field agents coordinate services; MechAfrica-appointed sales agents support Market requests.",
  },
  {
    question: "Is it only for Ghana?",
    answer:
      "MechAfrica is currently focused on Ghana. Expansion to additional markets is planned over time.",
  },
  {
    question: "How do farmers request services?",
    answer:
      "Farmers can request services through the Farmers App, or by dialing USSD. They choose the service category, share key farm details, and receive updates through the same channel.",
  },
  {
    question: "Do I need internet to use MechAfrica?",
    answer:
      "USSD works without internet. The apps are built for low-connectivity environments and can sync when a connection returns.",
  },
  {
    question: "Can I use USSD?",
    answer:
      `Yes. Farmers can dial ${siteConfig.ussd.code} to request services on a basic phone — no smartphone required.`,
  },
  {
    question: "Is the provider app different?",
    answer:
      "Yes. Service providers use a dedicated app for requests, scheduling, teams/equipment, and completion tracking.",
  },
  {
    question: "How do sales agents get access?",
    answer:
      "MechAfrica appoints and onboards sales agents. They use the Agents App to verify produce requests, coordinate buyer offers and support equipment sourcing. Contact the team about agent access.",
  },
  {
    question: "What can I do with Markets?",
    answer: "Farmers can submit produce for sale; service providers can request tractors and agricultural drones. A sales agent coordinates verification, offers and quotes. Availability is being rolled out in phases. Markets access through USSD has not yet been announced.",
  },
  {
    question: "How do I partner with MechAfrica?",
    answer:
      "Use the contact form and select “Partnership inquiry”. We’ll route your message to the right team.",
  },
  {
    question: "How do I get support?",
    answer:
      "Use the contact form and select “Support inquiry”, or reach out via the contact details on the Contact page.",
  },
];

export const farmerServices = [
  "Land preparation (ploughing, harrowing, ripping)",
  "Planting",
  "Spraying",
  "Fertilization",
  "Harvesting",
  "Threshing",
  "Bagging",
  "Drone services (where available)",
  "Transportation and logistics",
  "Technicians and operators",
  "Markets: sell produce (phased rollout)",
] as const;

export type ServiceCategoryKey =
  | "land-prep"
  | "planting"
  | "spraying"
  | "fertilization"
  | "harvesting"
  | "threshing"
  | "bagging"
  | "drone"
  | "logistics"
  | "technical"
  | "markets";

export type ServiceCategory = {
  key: ServiceCategoryKey;
  title: string;
  services: string[];
};

export const serviceCategories: ServiceCategory[] = [
  { key: "markets", title: "Markets", services: ["Sell produce", "Source equipment (phased rollout)"] },
  { key: "land-prep", title: "Land preparation", services: ["Ploughing", "Harrowing", "Ripping"] },
  { key: "planting", title: "Planting", services: ["Planting", "Seeding"] },
  { key: "spraying", title: "Spraying", services: ["Spraying", "Input application"] },
  { key: "fertilization", title: "Fertilization", services: ["Fertilizer application", "Soil nutrition"] },
  { key: "harvesting", title: "Harvesting", services: ["Harvesting", "Collection"] },
  { key: "threshing", title: "Threshing", services: ["Threshing", "Post-harvest support"] },
  { key: "bagging", title: "Bagging", services: ["Bagging", "Post-harvest handling"] },
  { key: "drone", title: "Drone services", services: ["Drone spraying", "Mapping (where available)"] },
  { key: "logistics", title: "Transportation", services: ["Transport", "Logistics"] },
  { key: "technical", title: "Technical services", services: ["Technicians", "Operators"] },
] as const;

export type FocusCrop = {
  name: string;
  image: string;
};

export const focusCrops: FocusCrop[] = [
  { name: "Maize", image: "/images/marketing/crops/maize.png" },
  { name: "Soya", image: "/images/marketing/crops/soya.png" },
  { name: "Rice", image: "/images/marketing/crops/rice.png" },
  { name: "Cowpea", image: "/images/marketing/crops/cowpea.png" },
  { name: "Sorghum", image: "/images/marketing/crops/sorghum.png" },
  { name: "Groundnut", image: "/images/marketing/crops/groundnut.png" },
  { name: "Cassava", image: "/images/marketing/crops/cassava.png" },
  { name: "Tomato", image: "/images/marketing/crops/tomato.png" },
  { name: "Chillies", image: "/images/marketing/crops/chillies.png" },
  { name: "Green pepper", image: "/images/marketing/crops/green-pepper.png" },
  { name: "Carrot", image: "/images/marketing/crops/carrot.png" },
  { name: "Onions", image: "/images/marketing/crops/onions.png" },
] as const;

export type AppScreenshot = {
  audience: "Farmers App" | "Provider App" | "Agents App";
  title: string;
  description: string;
  imageSrc: string;
};

export const downloadScreenshots: AppScreenshot[] = [
  {
    audience: "Farmers App",
    title: "Request services in minutes",
    description:
      "Capture demand clearly (service type, farm details, timing) and receive updates as providers respond.",
    imageSrc: "/images/marketing/apps/farmers-phone.webp",
  },
  {
    audience: "Provider App",
    title: "Manage jobs and assets",
    description:
      "Accept requests, schedule work, assign equipment and operators, and track active delivery across locations.",
    imageSrc: "/images/marketing/apps/providers-phone.webp",
  },
  {
    audience: "Agents App",
    title: "Field support and Market coordination",
    description:
      "Field agents support services. Appointed sales agents coordinate produce sales and equipment quotes. Access is managed by MechAfrica.",
    imageSrc: "/images/marketing/apps/agents-phone.webp",
  },
];
