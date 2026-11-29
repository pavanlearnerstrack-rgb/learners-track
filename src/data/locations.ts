export interface RegionalCity {
  name: string;
  slug: string;
  state: string;
  type: string;
  address: string;
  hubs: string[];
  description: string;
}

export const regionalCities: RegionalCity[] = [
  {
    name: "Hyderabad",
    slug: "hyderabad",
    state: "Telangana",
    type: "Headquarters & Primary Campus",
    address: "Road No. 2, Banjara Hills, Hyderabad, Telangana 500034",
    hubs: ["Banjara Hills Campus", "Hitec City Tech Lab", "Dilsukhnagar Center"],
    description:
      "Our central campus and faculty headquarters in Banjara Hills hosting daily live in person batches, masterclasses, and corporate hiring drives.",
  },
  {
    name: "Secunderabad",
    slug: "secunderabad",
    state: "Telangana",
    type: "Regional Study Center",
    address: "MG Road, Secunderabad, Telangana 500003",
    hubs: ["Paradise Circle Center", "Clock Tower Study Space"],
    description:
      "Dedicated cohort study spaces and high speed technical lab connectivity for students and working professionals in the twin cities.",
  },
  {
    name: "Warangal",
    slug: "warangal",
    state: "Telangana",
    type: "Academic Outreach Hub",
    address: "Hanamkonda, Warangal, Telangana 506001",
    hubs: ["Kakatiya Academic Hub", "Hanamkonda Center"],
    description:
      "Regional outreach hub partnering with local engineering colleges for hands on vocational B.Voc degree labs and faculty led workshops.",
  },
  {
    name: "Vijayawada",
    slug: "vijayawada",
    state: "Andhra Pradesh",
    type: "Regional Training Center",
    address: "MG Road, Benz Circle, Vijayawada, Andhra Pradesh 520010",
    hubs: ["Benz Circle Hub", "Governorpet Lab"],
    description:
      "Serving Andhra Pradesh engineering graduates with live mentor led classes, placement counseling, and technical interview simulations.",
  },
  {
    name: "Visakhapatnam",
    slug: "visakhapatnam",
    state: "Andhra Pradesh",
    type: "Coastal Tech Hub",
    address: "Siripuram, Visakhapatnam, Andhra Pradesh 530003",
    hubs: ["Siripuram Junction", "Dwaraka Nagar Center"],
    description:
      "Comprehensive training support connecting students with IT, marine analytics, and corporate enterprise career pathways.",
  },
  {
    name: "Bengaluru",
    slug: "bengaluru",
    state: "Karnataka",
    type: "Corporate Placement Hub",
    address: "Indiranagar / Koramangala, Bengaluru, Karnataka 560034",
    hubs: ["Koramangala Tech Center", "Indiranagar Study Hub"],
    description:
      "Placement nerve center coordinating directly with tech enterprise hiring teams, unicorn startups, and global software engineering hubs.",
  },
  {
    name: "Chennai",
    slug: "chennai",
    state: "Tamil Nadu",
    type: "Engineering Learning Hub",
    address: "OMR IT Corridor, Chennai, Tamil Nadu 600096",
    hubs: ["OMR Corridor Lab", "Guindy Study Center"],
    description:
      "Focused on enterprise Java programming, full stack development, and embedded systems for software and automotive technology firms.",
  },
  {
    name: "Pune",
    slug: "pune",
    state: "Maharashtra",
    type: "Automotive & Software Hub",
    address: "Hinjawadi IT Park, Pune, Maharashtra 411057",
    hubs: ["Hinjawadi Hub", "Shivajinagar Learning Center"],
    description:
      "Bridging IT software architecture, IoT engineering, and mechanical CAD programs for Pune's manufacturing and software sectors.",
  },
  {
    name: "Mumbai",
    slug: "mumbai",
    state: "Maharashtra",
    type: "FinTech & Data Analytics Hub",
    address: "Bandra Kurla Complex (BKC), Mumbai, Maharashtra 400051",
    hubs: ["BKC Center", "Andheri East Study Space"],
    description:
      "Specialized cohorts in financial data science, investment banking analysis, and corporate machine learning algorithms.",
  },
];
