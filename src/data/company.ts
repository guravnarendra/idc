// ─── Company Data ────────────────────────────────────────────────
// All data sourced from IDécorCo_Company_Report.json
// This is the single source of truth for the entire landing page.

export const company = {
  legalName: "International Decor Co. LLC",
  tradingName: "IDécorCo",
  abbreviation: "IDC",
  website: "https://idecorco.com",
  founded: 1983,
  headquarters: "Abu Dhabi, UAE",
  industry: "Interior Construction & Fit-Out",
  experienceYears: "40+",
  tagline: "Total Interior Construction Solutions",
  description:
    "International Decor Co. LLC (IDC) is a long-established UAE-based interior construction specialist with over four decades of proven experience. Founded in 1983 in Abu Dhabi, the company has grown from an interior decoration products distributor into a full-service interior construction contractor, recognized across the UAE and the wider Middle East region.",
};

export const homepage = {
  heroHeadline: "Total Interior Construction Solutions",
  heroSubtext:
    "Building on over 40 years of experience, here at IDC we are driven by innovation, built on trust, and committed to quality & efficiency",
  featuredProjects: [
    "Ferrari World E-Sports Arena, Yas Island, Abu Dhabi",
    "KSA Pavilion, Expo City, Dubai",
    "Sky Venture (New Entrance Marquee at CLYMB, Yas Island, Abu Dhabi)",
    "One Za'abeel, Dubai",
  ],
  whyIdc: [
    {
      title: "Experience and Expertise",
      description:
        "With over 40 years of experience, IDC has successfully completed projects in a wide range of specialized areas, including theme parks and amusement, museums, hospitals, schools, hotels, and residential buildings. Their broad expertise ensures they understand the unique challenges of each sector and can deliver tailored solutions.",
    },
    {
      title: "Quality & Efficiency",
      description:
        "IDC prioritizes excellence in every phase of construction. They are dedicated to delivering high-quality results while adhering to strict timelines and requirements, ensuring that projects are completed on time without compromising on craftsmanship.",
    },
    {
      title: "Trust and Innovation",
      description:
        "For four decades, IDC has built a reputation for reliability, trust and innovation. They use cutting-edge construction techniques and maintain strong, long-lasting relationships with clients. Visions are brought to life with professionalism and integrity.",
    },
  ],
  serviceOverview: [
    {
      name: "Interior Construction & Fit Outs",
      summary:
        "As a professional contractor and trader, IDC interior division offers a range of services from interior products to turnkey projects.",
    },
    {
      name: "Dry Lining, Partitioning & Acoustic Treatment",
      summary:
        "IDC is a recommended installer of Drywall Gypsum application, following up quality suspended ceiling works.",
    },
    {
      name: "Suspended Ceilings",
      summary:
        "International Decor offers installation services for all kinds of Suspended Ceiling applications and systems including Gyproc & Knauf.",
    },
  ],
};

export const about = {
  history:
    "Since its foundation in 1983 in Abu Dhabi, International Decor Co. LLC has acquired full experience in Interior Decoration, Furnishing, Gypsum works, Suspended Ceiling, and Drywall Partitioning. In the early 1980s, the company began by offering interior decoration products and solutions through the emirate of Abu Dhabi, acting as a lead distributor of international brands in wall coverings and fabrics. Throughout its history, IDC expanded its offerings and progressed hand in hand with the evolving market, entering the field of interior construction. With a strong technical team, resource planning, and customer and supplier relationships, IDC established itself a strong name in its field.",
  vision:
    "Commitment to bring knowledge, experience, efficiency and resource utilization together ethically to provide quality service and solutions to our clients' demands and become a regional leader in our field.",
  mission:
    "To ensure achieving the highest quality service through internal coordination, pleasant working environment and a productive workforce. IDC treats employees, clients, and suppliers with respect and aims to build strong long-term relationships that benefit all parties involved. The company is devoted to executing projects on time with quality assurance and maintaining a safe working environment through implementing the highest international safety standards.",
  missionPoints: [
    "Treating employees, clients, and suppliers with respect",
    "Building strong, long-term relationships that benefit all parties",
    "Maintaining ethical business policies across all operations",
    "Executing projects on time with quality assurance",
    "Ensuring a safe working environment using the highest international safety standards",
    "Supporting Sustainable Development principles in all business decisions",
  ],
  competitiveAdvantages: [
    {
      title: "Experience and Expertise",
      description:
        "40+ years of hands-on experience across highly specialised sectors including theme parks, museums, hospitals, schools, hotels, and residential buildings.",
    },
    {
      title: "Quality & Efficiency",
      description:
        "Excellence at every phase of construction with strict timeline adherence and no compromise on craftsmanship.",
    },
    {
      title: "Trust and Innovation",
      description:
        "Four decades of reliability, innovation, and cutting-edge construction techniques with strong long-lasting client relationships.",
    },
    {
      title: "Certified Experience",
      description:
        "Appreciations and certificates acquired across years in Interior Decoration, Furnishing, Gypsum Works, Suspended Ceilings, and Drywall Partitioning.",
    },
    {
      title: "Competitive Pricing",
      description:
        "IDC offers quality service at reasonable budgets, tailored to meet client demands.",
    },
  ],
  sectorsServed: [
    "Residential Buildings",
    "Commercial Buildings",
    "Airports",
    "Theme Parks",
    "Offices",
    "Hotels",
    "Hospitals",
    "Villas",
  ],
};

export const services = [
  {
    id: "interior-design-construction-works",
    name: "Interior Design & Construction Works",
    description:
      "As a professional contractor and trader, IDC's interior division offers a range of services from interior products to turnkey projects.",
    subServices: [
      "Interior Design",
      "Fit-out Works",
      "Wall Protection (hospitals, hotels & car parks)",
      "Wall Covering & Carpets",
      "Raised Floor Systems",
    ],
  },
  {
    id: "drylining-partitioning",
    name: "Drylining & Partitioning",
    description:
      "IDC is a recommended installer of Drywall Gypsum application, with experience that extends across a comprehensive range of drylining and partitioning systems.",
    subServices: [
      "Drylining & Partitioning",
      "Exterior Cement Board Cladding",
      "High Performance Acoustic Walls & Wooden Wall Panels",
      "High Partitions, Shaftwalls & Security Walls",
      "Cycloramic Walls",
      "Folding & Glass Partitions",
    ],
  },
  {
    id: "suspended-ceilings",
    name: "Suspended Ceilings",
    description:
      "International Decor offers installation services for all kinds of Suspended Ceiling applications and systems including Gyproc & Knauf.",
    subServices: [
      "Acoustic Ceiling Systems",
      "Acoustic Plaster Ceiling",
      "Wooden Ceiling Panels",
      "Fire Rated Ceiling Systems",
      "External Ceiling & Thermal Insulated Soffit Cement Board Ceiling",
    ],
  },
  {
    id: "fit-outs",
    name: "Fit Outs",
    description:
      "All works required to make the interior space ready for use — from concept to completion, delivered with precision and quality.",
    subServices: [
      "Commercial Fit-Outs",
      "Retail Fit-Outs",
      "Hospitality Fit-Outs",
      "Residential Fit-Outs",
    ],
  },
];

export interface Project {
  id: string;
  name: string;
  location: string;
  category: string;
  description: string;
  scope: string[];
  notableFacts?: string[];
  areaSqm?: number;
  certification?: string;
}

export const projectCategories = [
  "All",
  "Theme Parks and Amusement",
  "Exhibitions",
  "Healthcare and Education",
  "Hotels and Residential",
  "Museums",
  "Special Projects",
  "Airports",
];

export const projects: Project[] = [
  {
    id: "yas-waterworld-phase-1",
    name: "YAS Waterworld Abu Dhabi – Phase 1",
    location: "Yas Island, Abu Dhabi",
    category: "Theme Parks and Amusement",
    description:
      "Contributed to the expansion of Yas Water World, a premier water park in Abu Dhabi, featuring new slides, lagoons, rides, and themed structures.",
    scope: ["Demolition", "Masonry", "Waterproofing", "Cladding", "Finishes", "Woodworks", "FF&E Installation"],
  },
  {
    id: "ferrari-world-esports-arena",
    name: "Ferrari World E-Sports Arena",
    location: "Yas Island, Abu Dhabi",
    category: "Theme Parks and Amusement",
    description:
      "Led the transformation of Ferrari World's Scuderia Challenge into a cutting-edge E-Sports Arena, overseeing design development, coordination, and full construction execution.",
    scope: ["Architecture", "Interiors", "MEP", "AV Systems", "Simulators", "Specialist Lighting", "Turnkey Delivery"],
  },
  {
    id: "sky-venture-clymb-marquee",
    name: "Sky Venture – CLYMB Entrance Marquee",
    location: "Yas Island, Abu Dhabi",
    category: "Theme Parks and Amusement",
    description:
      "Executed the detailed design, engineering, manufacture, supply, and installation of the Entrance Marquee works for CLYMB Abu Dhabi, a premier indoor adventure destination.",
    scope: ["Detailed Design", "Engineering", "Manufacture", "Supply", "Installation"],
    notableFacts: ["World's largest indoor skydiving chamber", "Region's tallest indoor climbing wall"],
  },
  {
    id: "seaworld-yas-island",
    name: "SeaWorld, Yas Island",
    location: "Yas Island, Abu Dhabi",
    category: "Theme Parks and Amusement",
    description:
      "SeaWorld Abu Dhabi is the UAE's first marine life theme park, featuring six themed zones, over 100 animal experiences, and 35 interactive attractions.",
    scope: ["Specialty Ceilings", "Partitions", "Acoustic Wall Linings", "Insulation", "Painting Works"],
  },
  {
    id: "warner-bros-world",
    name: "Warner Bros. World Theme Park",
    location: "Yas Island, Abu Dhabi",
    category: "Theme Parks and Amusement",
    description:
      "Warner Bros. World Abu Dhabi features six immersive lands including Metropolis and Gotham City, inspired by the universe of DC Super Heroes and Super Villains.",
    scope: ["Interior Construction Works"],
  },
  {
    id: "dubai-parks-motiongate",
    name: "Dubai Parks & Resorts – Motiongate",
    location: "Dubai",
    category: "Theme Parks and Amusement",
    description:
      "Motiongate Dubai is a 1.9 million square foot park, part of Dubai Parks & Resorts — the Middle East's largest theme park.",
    scope: ["Interior Works"],
  },
  {
    id: "ksa-pavilion-expo-2020",
    name: "KSA Pavilion, Expo City",
    location: "Dubai Expo City",
    category: "Exhibitions",
    description:
      "Delivered engineering, coordination, and installation of gypsum false ceilings and partitions for the 13,059 sqm Saudi Pavilion at Expo 2020 Dubai.",
    scope: ["Engineering", "Coordination", "Gypsum False Ceilings", "Partitions Installation"],
    areaSqm: 13059,
    certification: "LEED Platinum",
  },
  {
    id: "mobility-pavilion-expo-2020",
    name: "Mobility Pavilion, Expo 2020",
    location: "Dubai",
    category: "Exhibitions",
    description:
      "IDC executed the Ceilings, Partitions, and Painting package for the Mobility Pavilion at Expo 2020.",
    scope: ["Ceilings", "Partitions", "Painting", "Bulkheads", "Insulation"],
  },
  {
    id: "coex-campus-expo-2020",
    name: "Conference & Exhibition Center, Expo 2020",
    location: "Dubai",
    category: "Exhibitions",
    description:
      "IDC was responsible for the complete supply and installation of gypsum and metal ceilings, partitions, and associated works at the 45,000 m² CoEx Campus.",
    scope: ["Gypsum Ceilings", "Metal Ceilings", "Partitions", "Fire & Acoustic Systems"],
    areaSqm: 45000,
  },
  {
    id: "one-zaabeel",
    name: "One Za'abeel",
    location: "Dubai",
    category: "Hotels and Residential",
    description:
      "Delivered specialized ceiling and partition works for One Za'abeel, a landmark mixed-use development featuring residential, commercial, and hospitality spaces in central Dubai.",
    scope: ["Gypsum Ceilings", "Metal Ceilings", "Acoustic Ceilings", "Decorative Ceilings", "Partitions"],
  },
  {
    id: "jumeirah-gate-address-hotel",
    name: "Jumeirah Gate – The Address Hotel & Residences",
    location: "Jumeirah Beach, Dubai",
    category: "Hotels and Residential",
    description:
      "The Address Jumeirah Gate is a twin 77-story tower in JBR, featuring a five-star hotel, serviced apartments, and residences, with the world's tallest infinity rooftop pool.",
    scope: ["False Ceilings", "Partitions", "Paint Finishes", "Thermal & Acoustic Insulation"],
    notableFacts: ["World's tallest infinity rooftop pool"],
  },
  {
    id: "teamlab-phenomena",
    name: "TeamLab Phenomena Abu Dhabi",
    location: "Saadiyat Island, Abu Dhabi",
    category: "Museums",
    description:
      "Delivered the full fit-out works for the Centre of Curiosity on Saadiyat Island, a cutting-edge digital exhibit space blending art, nature, and immersive technology.",
    scope: ["Design", "Engineering", "BIM Coordination", "Structural Steel", "Finishes", "Theming"],
  },
  {
    id: "healthpoint-hospital",
    name: "Healthpoint Hospital",
    location: "Abu Dhabi",
    category: "Healthcare and Education",
    description:
      "Healthpoint Hospital is a multi-specialty healthcare facility in Abu Dhabi, housing advanced medical centers and diagnostic services.",
    scope: ["Drywall Partitions", "Lead Lining", "Acoustic Ceilings", "Fire-Rated Ceilings", "External Ceilings"],
    certification: "LEED Silver",
  },
  {
    id: "sheikh-shakhbout-medical-city",
    name: "Sheikh Shakhbout Medical City",
    location: "Al Mafraq, Abu Dhabi",
    category: "Healthcare and Education",
    description:
      "The new Sheikh Shakhbout Medical City is a $600M project in Al Mafraq, Abu Dhabi.",
    scope: ["Interior Construction Works"],
  },
  {
    id: "adnoc-services-hub",
    name: "ADNOC Group Services Hub",
    location: "Al Dhafrah, Abu Dhabi",
    category: "Special Projects",
    description:
      "Executed interior works for a 55,000+ m² Industrial Services Hub featuring warehouses, a lab, and sample library.",
    scope: ["FR Suspended Ceilings", "Non-FR Suspended Ceilings", "Gypsum Wall Partitions"],
    areaSqm: 55000,
  },
  {
    id: "dubai-mall-zabeel",
    name: "Dubai Mall Zabeel Extension – Link Bridge",
    location: "Dubai",
    category: "Special Projects",
    description:
      "The Dubai Mall Zabeel Expansion increases the footprint of the mall by 40%.",
    scope: ["Interior Works"],
  },
  {
    id: "midfield-terminal",
    name: "Midfield Terminal – Abu Dhabi Airport",
    location: "Abu Dhabi",
    category: "Airports",
    description:
      "MTB is a major airport terminal project constructed by a joint venture between CCC, TAV, and Arabtec.",
    scope: ["Interior Construction Works"],
  },
];

export const awards = [
  {
    award: "Saint-Gobain International Trophy",
    edition: "11th",
    achievement: "Top honors winner — excellence in interior construction",
    year: 2018,
    location: "Lisbon, Portugal",
  },
  {
    award: "Gyproc Middle East Trophy",
    edition: null,
    achievement: "Award for two projects at the Gyproc Middle East regional competition",
    year: null,
    location: "Middle East Region",
  },
];

export const contact = {
  email: "idecorco@eim.ae",
  telephone: "+971 2 626 9860",
  fax: "+971 2 626 9890",
  workingHours: {
    days: "Saturday – Thursday",
    hours: "08:00 – 17:30",
  },
  offices: [
    {
      city: "Abu Dhabi",
      type: "Headquarters",
      addressLine1: "Majed Al Tanaf Building, Building No. 13",
      addressLine2: "Mezzanine Floor, MO1/MO2",
      street: "Muroor Street",
      cityCountry: "Abu Dhabi, UAE",
      poBox: "2292",
    },
    {
      city: "Dubai",
      type: "Regional Office",
      addressLine1: "Al Manara Tower",
      addressLine2: "Office 1605",
      street: "Business Bay",
      cityCountry: "Dubai, UAE",
      poBox: "117219",
    },
  ],
};

export const meta = {
  ogTitle: "IDécorCo — International Decor Co. LLC (Since 1983)",
  ogDescription:
    "Commitment to bringing knowledge, experience, efficiency and resource utilization together ethically to provide quality service and solutions.",
  ogLocale: "en_US",
  ogType: "website",
  canonicalUrl: "https://idecorco.com/",
  twitterCard: "summary_large_image" as const,
};

// Statistics derived from data
export const statistics = [
  { label: "Years of Experience", value: 40, suffix: "+" },
  { label: "Projects Completed", value: 20, suffix: "+" },
  { label: "Sectors Served", value: 8, suffix: "" },
  { label: "Office Locations", value: 2, suffix: "" },
];
