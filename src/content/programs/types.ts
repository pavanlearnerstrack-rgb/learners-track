export interface CourseModule {
  title: string;
  topics: string[];
  tools: string[];
  miniOutcome: string;
}

export interface ToolDetail {
  name: string;
  purpose: string;
}

export interface CourseProject {
  title: string;
  brief: string;
  techStack: string[];
}

export interface CareerPath {
  role: string;
  description: string;
}

export interface CourseFAQ {
  question: string;
  answer: string;
}

export interface CourseDetailContent {
  slug: string;
  name: string;
  track: "Development" | "Data & AI" | "Engineering" | "Security" | "Business" | "Science";
  oneSentenceOutcome: string;
  whoIsThisFor: string[];
  prerequisites: string;
  outcomes: string[];
  curriculum: CourseModule[];
  toolsDetailed: ToolDetail[];
  projects: CourseProject[];
  careerPaths: CareerPath[];
  faq: CourseFAQ[];
  reviewed: boolean;
}
