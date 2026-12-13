export interface RegionalCity {
  name: string;
  slug: string;
  state: string;
  type: "India Corporate Office" | "USA Office" | "Live Online & University Hub" | "Live Online Cohort City";
  address: string;
  phone: string;
  hubs: string[];
  description: string;
}

export const regionalCities: RegionalCity[] = [
  {
    name: "Hyderabad",
    slug: "hyderabad",
    state: "Telangana",
    type: "India Corporate Office",
    address: "Flat No. 202, 2nd Floor, Lumbini Amrutha Chambers, 8-2-248/B, Rd Number 3, VST Colony, Banjara Hills, Hyderabad, Telangana 500082",
    phone: "+91 9646362327",
    hubs: ["Banjara Hills Corporate Office", "Live Online Cohorts", "Hyderabad Hybrid Support"],
    description:
      "Learners Track India headquarters in Banjara Hills, Hyderabad, coordinating live mentor led classes, academic counselling, college MOUs, and placement support across all 47 programs.",
  },
  {
    name: "New Jersey",
    slug: "new-jersey",
    state: "New Jersey, USA",
    type: "USA Office",
    address: "231 Hackensack Plank Road, Weehawken, New Jersey 07086",
    phone: "+1 518-416-4622",
    hubs: ["Weehawken Office", "Global Outreach"],
    description:
      "Learners Track US office in Weehawken, New Jersey supporting international learners, employer coordination, and remote curriculum delivery.",
  },
  {
    name: "Secunderabad",
    slug: "secunderabad",
    state: "Telangana",
    type: "Live Online Cohort City",
    address: "Live online classes · Supported from Banjara Hills, Hyderabad HQ",
    phone: "+91 9646362327",
    hubs: ["Live Interactive Cohorts", "1 Year LMS Access", "Hyderabad Campus Counselling"],
    description:
      "Live online mentor led batches for learners in Secunderabad with full 1 year LMS access, capstone guidance, and access to our Banjara Hills counselling office.",
  },
  {
    name: "Warangal",
    slug: "warangal",
    state: "Telangana",
    type: "Live Online Cohort City",
    address: "Live online classes · Supported from Banjara Hills, Hyderabad HQ",
    phone: "+91 9646362327",
    hubs: ["Live Interactive Cohorts", "1 Year LMS Access", "Academic Counselling"],
    description:
      "Accessible live online cohorts, MIU B.Voc degree counselling, and placement preparation for students and graduates in Warangal.",
  },
  {
    name: "Vijayawada",
    slug: "vijayawada",
    state: "Andhra Pradesh",
    type: "Live Online Cohort City",
    address: "Live online classes · Supported from Banjara Hills, Hyderabad HQ",
    phone: "+91 9646362327",
    hubs: ["Live Interactive Cohorts", "Mock Interviews", "Career Placement Cell"],
    description:
      "Serving Vijayawada learners with live instructor led classes across software development, data science, AI, engineering, and business tracks.",
  },
  {
    name: "Visakhapatnam",
    slug: "visakhapatnam",
    state: "Andhra Pradesh",
    type: "Live Online Cohort City",
    address: "Live online classes · Supported from Banjara Hills, Hyderabad HQ",
    phone: "+91 9646362327",
    hubs: ["Live Interactive Cohorts", "Capstone Reviews", "Placement Support"],
    description:
      "Live online career training and UGC recognised B.Voc and Advanced Diploma admissions guidance for students in Visakhapatnam.",
  },
  {
    name: "Bengaluru",
    slug: "bengaluru",
    state: "Karnataka",
    type: "Live Online Cohort City",
    address: "Live online classes · Supported from Banjara Hills, Hyderabad HQ",
    phone: "+91 9646362327",
    hubs: ["Live Online Software & AI Track", "ATS Resume Prep", "200+ Hiring Network"],
    description:
      "Weekend and weekday evening live online batches tailored for Bengaluru students, fresh graduates, and working technology professionals.",
  },
  {
    name: "Chennai",
    slug: "chennai",
    state: "Tamil Nadu",
    type: "Live Online Cohort City",
    address: "Live online classes · Supported from Banjara Hills, Hyderabad HQ",
    phone: "+91 9646362327",
    hubs: ["Live Interactive Cohorts", "Engineering & Software Tracks", "Career Support"],
    description:
      "Practical live mentor led cohorts in Java, Full Stack Web Development, Embedded Systems, VLSI, and Data Science accessible online in Chennai.",
  },
  {
    name: "Pune",
    slug: "pune",
    state: "Maharashtra",
    type: "Live Online Cohort City",
    address: "Live online classes · Supported from Banjara Hills, Hyderabad HQ",
    phone: "+91 9646362327",
    hubs: ["Live Interactive Cohorts", "Project Portfolios", "Interview Preparation"],
    description:
      "Live online courses and 6 to 12 month Advanced Diplomas for engineering graduates and working professionals across Pune.",
  },
  {
    name: "Mumbai",
    slug: "mumbai",
    state: "Maharashtra",
    type: "Live Online Cohort City",
    address: "Live online classes · Supported from Banjara Hills, Hyderabad HQ",
    phone: "+91 9646362327",
    hubs: ["Live Interactive Cohorts", "Data, Finance & AI Tracks", "200+ Hiring Network"],
    description:
      "Evening and weekend live online cohorts in Power BI, Data Analytics, Finance, BFSI, and Full Stack Development for Mumbai learners.",
  },
  {
    name: "Delhi NCR",
    slug: "delhi-ncr",
    state: "Delhi",
    type: "Live Online Cohort City",
    address: "Live online classes · Supported from Banjara Hills, Hyderabad HQ",
    phone: "+91 9646362327",
    hubs: ["Live Interactive Cohorts", "1 Year LMS Access", "Career Placement Support"],
    description:
      "Live online technical certification, Advanced Diploma, and MIU B.Voc degree counselling for learners across Delhi, Gurugram, and Noida.",
  },
  {
    name: "Kolkata",
    slug: "kolkata",
    state: "West Bengal",
    type: "Live Online Cohort City",
    address: "Live online classes · Supported from Banjara Hills, Hyderabad HQ",
    phone: "+91 9646362327",
    hubs: ["Live Interactive Cohorts", "Code & Lab Mentoring", "Placement Cell"],
    description:
      "Instructor led online cohorts with 1 year LMS access, 3 verified certificates per short program, and guided interview prep in Kolkata.",
  },
  {
    name: "Imphal",
    slug: "imphal",
    state: "Manipur",
    type: "Live Online & University Hub",
    address: "Manipur International University region · Live online delivery via Learners Track",
    phone: "+91 9646362327",
    hubs: ["MIU Academic Partnership", "B.Voc & Advanced Diplomas", "NSQF Level 4 to 7"],
    description:
      "Home state of Manipur International University (Manipur Act No. 8 of 2018), awarding our UGC recognised 3 year B.Voc degrees and 6 to 12 month Advanced Diplomas.",
  },
];
