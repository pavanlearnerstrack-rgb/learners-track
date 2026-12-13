export interface BlogBlock {
  type: "h2" | "h3" | "p" | "list";
  text?: string;
  items?: string[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  summary: string;
  category: string;
  track: string;
  readTime: string;
  date: string;
  blocks: BlogBlock[];
}

export const blogArticles: BlogArticle[] = [
  {
    "slug": "what-is-a-bvoc-degree",
    "title": "What is a B.Voc degree? Duration, eligibility, exits and fees explained",
    "summary": "B.Voc (Bachelor of Vocation) explained: 3 years, 6 semesters, 60% skills training, exits after each year, eligibility after 12th and the fee for MIU B.Voc…",
    "category": "Degrees and diplomas",
    "track": "B.Voc & MIU",
    "date": "26 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "B.Voc stands for Bachelor of Vocation. It is a three year undergraduate degree, split into six semesters, that puts practical job skills at the centre of the course instead of treating them as an extra. If you want a recognised degree but learn best by doing, it is worth understanding properly."
      },
      {
        "type": "h2",
        "text": "How a B.Voc is different from a regular degree"
      },
      {
        "type": "p",
        "text": "In the B.Voc programs offered by Manipur International University (MIU) through Learners Track, about 60% of the course is skills training and 40% is general education. You still study the theory behind your field, but a large part of your time goes into hands on work, internships and industry projects."
      },
      {
        "type": "p",
        "text": "The programs are aligned to the National Skills Qualifications Framework (NSQF), levels 4 to 7, so each year of study maps to a defined skill level."
      },
      {
        "type": "h2",
        "text": "Duration and exits: diploma, advanced diploma, degree"
      },
      {
        "type": "p",
        "text": "A B.Voc runs for 3 years (6 semesters), but you are not locked in for all three:"
      },
      {
        "type": "list",
        "items": [
          "After year 1 you can leave with a Diploma.",
          "After year 2 you can leave with an Advanced Diploma.",
          "After year 3 you receive the B.Voc degree."
        ]
      },
      {
        "type": "p",
        "text": "This matters if your plans change. Time spent studying still counts for something. We explain the exit points in more detail in B.Voc multiple entry and exit."
      },
      {
        "type": "list",
        "items": [
          "You have passed class 12 (10+2) from a recognised board, usually with 50% marks or more.",
          "Students who passed class 10 and hold a relevant diploma can also apply, and for some programs can join directly in the second year.",
          "Paramedical specialisations such as Medical Imaging Technology ask for Physics, Chemistry and Biology in class 12."
        ]
      },
      {
        "type": "p",
        "text": "Each program page lists the exact eligibility."
      },
      {
        "type": "h2",
        "text": "Which B.Voc specialisations are available"
      },
      {
        "type": "p",
        "text": "Through Learners Track you can choose from 12 MIU B.Voc programs in two groups:"
      },
      {
        "type": "list",
        "items": [
          "Information technology: Data Analytics , Web Technologies , IoT Programming and Big Data , Robotics and Artificial Intelligence , Machine Learning and AI , Information Technology , IT/ITES Software Development and Computer Sciences and ITES.",
          "Paramedical: Medical Imaging Technology , Critical Care Technology , Dialysis Technology and Pharmaceutical Chemistry."
        ]
      },
      {
        "type": "h2",
        "text": "What a B.Voc costs"
      },
      {
        "type": "p",
        "text": "The program fee for the MIU B.Voc programs offered through Learners Track is listed at ₹1,80,000. Ask the admissions team to confirm the payment schedule for your intake."
      },
      {
        "type": "h2",
        "text": "Is a B.Voc right for you?"
      },
      {
        "type": "p",
        "text": "A B.Voc suits you if you already know the field you want to work in and would rather build a portfolio of practical work during your degree. If you are still exploring, a shorter advanced diploma can be a lower commitment way to test a field first. We compare the two in Advanced diploma or B.Voc degree."
      },
      {
        "type": "p",
        "text": "The quickest way to decide is a short call: book a free counselling session and we will go through eligibility, fees and the specialisation that fits your goals."
      },
      {
        "type": "p",
        "text": "3 years (6 semesters) · from ₹1,80,000 · free demo class"
      }
    ]
  },
  {
    "slug": "is-miu-bvoc-degree-valid",
    "title": "Is a B.Voc from Manipur International University valid? How to check",
    "summary": "How to check whether a Manipur International University B.Voc is valid: what MIU states about UGC recognition, and how to verify it yourself on the UGC…",
    "category": "Degrees and diplomas",
    "track": "B.Voc & MIU",
    "date": "26 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "It is the right question to ask before paying for any degree. Here is what you need to know about the B.Voc programs from Manipur International University (MIU), and how to check it yourself rather than taking anyone's word for it, including ours."
      },
      {
        "type": "h2",
        "text": "Who awards the degree"
      },
      {
        "type": "p",
        "text": "The B.Voc degrees offered through Learners Track are awarded by Manipur International University, a university in Imphal, Manipur. Learners Track is MIU's partner for admissions, counselling and student support. The degree certificate comes from the university."
      },
      {
        "type": "h2",
        "text": "What MIU states about recognition"
      },
      {
        "type": "p",
        "text": "On its vocational website, MIU states that its B.Voc programs are acknowledged by bodies including the UGC, AICTE, AIU and the Ministry of Education. B.Voc itself is a recognised undergraduate degree in India, designed around the National Skills Qualifications Framework (NSQF)."
      },
      {
        "type": "h2",
        "text": "Questions to ask before you enrol"
      },
      {
        "type": "list",
        "items": [
          "Is the program a regular degree, and what is the mode of study?",
          "What are the exact eligibility rules for my specialisation?",
          "What is the total fee, and how is it paid?",
          "What happens if I need to leave after one or two years? (A B.Voc has exit points with a diploma or an advanced diploma; see B.Voc multiple entry and exit.)"
        ]
      },
      {
        "type": "p",
        "text": "Our counsellors answer all of these on a free call, and you can see the full list of MIU B.Voc programs, each with its eligibility, careers and salary range. Book a free counselling session."
      },
      {
        "type": "p",
        "text": "3 years (6 semesters) · from ₹1,80,000 · free demo class"
      }
    ]
  },
  {
    "slug": "bvoc-medical-imaging-technology-career-salary",
    "title": "B.Voc in Medical Imaging Technology: eligibility, jobs and salary",
    "summary": "B.Voc in Medical Imaging Technology with MIU: PCB eligibility, roles such as MRI, CT and ultrasound technologist, and the ₹3 18 LPA salary range MIU…",
    "category": "Degrees and diplomas",
    "track": "B.Voc & MIU",
    "date": "26 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Every hospital and diagnostic centre depends on people who can run X ray, CT, MRI and ultrasound equipment safely and produce clear images for doctors. The B.Voc in Medical Imaging Technology with Manipur International University (MIU) is a three year degree that trains you for that work."
      },
      {
        "type": "h2",
        "text": "Who can apply"
      },
      {
        "type": "p",
        "text": "According to MIU:"
      },
      {
        "type": "list",
        "items": [
          "You should have completed class 12 (Intermediate) with Physics, Chemistry and Biology , ideally with 50% or more.",
          "Students who passed class 10 and hold a two year diploma can be eligible for direct admission into the second year (third semester).",
          "Because this is a medical profession, students are expected to meet minimum health standards."
        ]
      },
      {
        "type": "h2",
        "text": "Roles you can work in"
      },
      {
        "type": "p",
        "text": "MIU lists these career options for graduates:"
      },
      {
        "type": "list",
        "items": [
          "Radiologic Technologist or Radiographer",
          "MRI Technologist",
          "CT Technologist",
          "Ultrasound Technologist",
          "Nuclear Medicine Technologist",
          "Mammography Technologist",
          "Cardiovascular Technologist",
          "Radiation Therapist",
          "PACS Administrator (managing the systems that store and share medical images)",
          "Clinical Instructor or Educator",
          "Researcher in Medical Imaging",
          "Healthcare Administration"
        ]
      },
      {
        "type": "p",
        "text": "Most graduates begin as radiographers or CT/MRI technologists in hospitals and diagnostic chains, then specialise in one modality."
      },
      {
        "type": "h2",
        "text": "How it compares with other paramedical B.Voc programs"
      },
      {
        "type": "p",
        "text": "Medical Imaging has the widest salary range of the four paramedical B.Voc programs offered through Learners Track. See Paramedical B.Voc courses compared for the side by-side view with Critical Care, Dialysis and Pharmaceutical Chemistry."
      },
      {
        "type": "h2",
        "text": "Fee and next steps"
      },
      {
        "type": "p",
        "text": "The program fee through Learners Track is listed at ₹1,80,000. Book a free counselling call to check your eligibility and the next intake."
      },
      {
        "type": "p",
        "text": "3 years (6 semesters) · from ₹1,80,000 · free demo class"
      }
    ]
  },
  {
    "slug": "best-job-oriented-courses-after-12th-india",
    "title": "Best job oriented courses after 12th in India (2026)",
    "summary": "A practical guide to job oriented courses after class 12 in India: UGC recognised B.Voc degrees, short advanced diplomas and online skill courses, with…",
    "category": "After 12th",
    "track": "Career Guides",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "If you have just finished class 12, the most useful question is not \"which stream\" but \"which course gets me job ready fastest.\" Here are the realistic, job oriented options in India in 2026 and how to choose between them."
      },
      {
        "type": "h2",
        "text": "1. A skills first degree: B.Voc"
      },
      {
        "type": "p",
        "text": "A Bachelor of Vocation (B.Voc) is a three year undergraduate degree where about 60% of the course is practical skills training. Through Learners Track you can take 12 B.Voc specialisations with Manipur International University (UGC recognised), in two groups:"
      },
      {
        "type": "list",
        "items": [
          "Information technology: data analytics, web technologies, IoT and big data, robotics and AI, machine learning and AI, software development and more.",
          "Paramedical: medical imaging, critical care, dialysis technology and pharmaceutical chemistry."
        ]
      },
      {
        "type": "p",
        "text": "A B.Voc also has exit options : a diploma after year one, an advanced diploma after year two, the degree after year three. Program fee is ₹1,80,000. Read What is a B.Voc degree? for the full picture."
      },
      {
        "type": "h2",
        "text": "2. A faster route: advanced diploma"
      },
      {
        "type": "p",
        "text": "If you want job skills in months rather than years, the advanced diploma programs with Manipur International University run 6 to 12 months and cost ₹47,000 to ₹80,000. Popular choices include MERN Stack Development, Cloud Computing and DevOps and the 6 month Master in Generative AI and Machine Learning."
      },
      {
        "type": "h2",
        "text": "How to choose"
      },
      {
        "type": "p",
        "text": "Still unsure? Our counsellors map your marks, interests and budget to the right course on a free call. Book a free counselling session or try the AI career advisor for an instant suggestion."
      },
      {
        "type": "p",
        "text": "3 years (6 semesters) · from ₹1,80,000 · free demo class"
      }
    ]
  },
  {
    "slug": "bvoc-it-specialisations-compared",
    "title": "8 IT B.Voc specialisations compared: data, AI, IoT, web and software",
    "summary": "Compare 8 MIU B.Voc programs in IT: Data Analytics, IoT and Big Data, Robotics and AI, Machine Learning, Web Technologies, Software Development and more…",
    "category": "Degrees and diplomas",
    "track": "B.Voc & MIU",
    "date": "26 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Choosing between eight IT specialisations is hard when the names overlap. This guide puts the B.Voc programs Learners Track offers with Manipur International University (MIU) side by side, using the salary ranges and roles MIU publishes."
      },
      {
        "type": "h2",
        "text": "The eight programs at a glance"
      },
      {
        "type": "p",
        "text": "Ranges are as published by MIU; your actual salary depends on the role, the city and your project work."
      },
      {
        "type": "h2",
        "text": "If you like building things"
      },
      {
        "type": "p",
        "text": "Choose Web Technologies or IT/ITES Software Development. You will learn to build websites and applications, and roles include web developer, front end, back end and full stack developer, software engineer and mobile app developer. The Web Technologies syllabus MIU publishes covers web programming, JavaScript, databases, ASP.NET, SEO and web security."
      },
      {
        "type": "h2",
        "text": "If you are drawn to AI"
      },
      {
        "type": "p",
        "text": "There are two routes. Machine Learning and AI focuses on models and AI software; MIU lists roles from ML engineer to NLP engineer and AI product manager. Robotics and Artificial Intelligence adds hardware and automation, and MIU lists hiring industries from manufacturing and healthcare to autonomous vehicles and aerospace."
      },
      {
        "type": "h2",
        "text": "If you want devices and data together"
      },
      {
        "type": "p",
        "text": "IoT Programming and Big Data has the highest published range of the eight. Its subjects include embedded systems, sensors and actuators, IoT networking and security, and big data technologies."
      },
      {
        "type": "h2",
        "text": "If you are not sure yet"
      },
      {
        "type": "p",
        "text": "Information Technology and Computer Sciences and ITES are the broadest programs and keep the most doors open."
      },
      {
        "type": "h2",
        "text": "Eligibility and fee"
      },
      {
        "type": "p",
        "text": "Most IT programs accept class 12 from a recognised board with 50% or more, or class 10 with a relevant diploma. Robotics and AI asks for Physics, Chemistry and Biology in class 12, and Computer Sciences and ITES expects you to know mathematics. The program fee through Learners Track is listed at ₹1,80,000. Book a free counselling call to talk it through."
      },
      {
        "type": "p",
        "text": "3 years (6 semesters) · from ₹1,80,000 · free demo class"
      }
    ]
  },
  {
    "slug": "bvoc-data-analytics-syllabus-jobs-salary",
    "title": "B.Voc in Data Analytics: syllabus, jobs and expected salary",
    "summary": "B.Voc in Data Analytics with Manipur International University: the 12 main subjects, 20 job roles, top hiring companies and the ₹4-10 LPA salary range MIU…",
    "category": "Degrees and diplomas",
    "track": "B.Voc & MIU",
    "date": "26 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Data analytics is one of the most practical fields you can enter straight after class 12. The B.Voc in Data Analytics with Manipur International University (MIU) is a three year, six semester degree that teaches you to describe data, find patterns, predict what may happen next and explain why, with internships and industry projects along the way."
      },
      {
        "type": "h2",
        "text": "Syllabus: the main subjects"
      },
      {
        "type": "p",
        "text": "MIU lists these as the important subjects of the program:"
      },
      {
        "type": "h2",
        "text": "Jobs you can apply for"
      },
      {
        "type": "p",
        "text": "MIU lists a wide set of roles for graduates, including:"
      },
      {
        "type": "list",
        "items": [
          "Data Analyst and Business Analyst",
          "Business Intelligence Analyst and Data Visualization Specialist",
          "Data Engineer, Data Scientist and Data Architect",
          "Machine Learning Engineer",
          "Specialist analyst roles: Healthcare, Marketing, Operations, Risk, Supply Chain, Fraud, Research and Education Analyst"
        ]
      },
      {
        "type": "p",
        "text": "Most graduates start as data analysts or business analysts and move into engineering or data science roles as they build experience."
      },
      {
        "type": "h2",
        "text": "Companies that hire data analysts"
      },
      {
        "type": "p",
        "text": "The companies MIU names as hiring for data analytics roles include Google, Facebook, Amazon, Microsoft, IBM, Accenture, Deloitte, LinkedIn, Netflix, Uber, Airbnb, Tesla, General Electric and Salesforce. In practice, Indian IT services firms, banks, ecommerce companies and consulting firms are the largest employers of entry level analysts."
      },
      {
        "type": "h2",
        "text": "Eligibility and fee"
      },
      {
        "type": "p",
        "text": "You can apply after class 12 from a recognised board with 50% or more. Students who completed class 10 and hold a relevant diploma are also eligible. The program fee through Learners Track is listed at ₹1,80,000."
      },
      {
        "type": "h2",
        "text": "Not ready for three years?"
      },
      {
        "type": "p",
        "text": "If you would rather start with something shorter, the 12 month Advanced Diploma in Data Analytics covers the job ready core in less time. See all the B.Voc specialisations or book a free counselling call to compare options."
      },
      {
        "type": "p",
        "text": "3 years (6 semesters) · from ₹1,80,000 · free demo class"
      }
    ]
  },
  {
    "slug": "bvoc-vs-bsc-vs-bba-after-12th",
    "title": "B.Voc vs B.Sc vs BBA: which degree after 12th?",
    "summary": "B.Voc, B.Sc or BBA after class 12? How the three undergraduate degrees differ in focus, skills training and job readiness, and how to choose the right one.",
    "category": "After 12th",
    "track": "B.Voc & MIU",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "B.Voc, B.Sc and BBA are all three year undergraduate degrees you can take after class 12, but they are built for different goals. Here is a clear comparison."
      },
      {
        "type": "h2",
        "text": "The quick comparison"
      },
      {
        "type": "h2",
        "text": "B.Voc: skills first"
      },
      {
        "type": "p",
        "text": "A Bachelor of Vocation puts hands on skills at the centre. In the B.Voc programs with Manipur International University, roughly 60% of the course is practical training, with internships and industry projects, and you can exit with a diploma or advanced diploma after year one or two. Choose it if you already know the field you want to work in, for example data analytics or medical imaging, and want to be job ready."
      },
      {
        "type": "h2",
        "text": "BBA: business and management"
      },
      {
        "type": "p",
        "text": "A BBA builds management, marketing and finance foundations and suits those aiming for business roles or an MBA later. For a vocational take on business, the BFSI advanced diploma is a shorter, more applied alternative."
      },
      {
        "type": "h2",
        "text": "A simple way to decide"
      },
      {
        "type": "list",
        "items": [
          "Want to be job ready in a specific skill? B.Voc.",
          "Love a science subject and may do research? B.Sc.",
          "Aiming for management or an MBA? BBA."
        ]
      },
      {
        "type": "p",
        "text": "If you are leaning towards skills and employability, see the 12 B.Voc specialisations or book a free counselling call to talk it through."
      },
      {
        "type": "p",
        "text": "3 years (6 semesters) · from ₹1,80,000 · free demo class"
      }
    ]
  },
  {
    "slug": "paramedical-bvoc-courses-compared",
    "title": "Paramedical B.Voc courses compared: imaging, critical care, dialysis and pharma",
    "summary": "Compare the four MIU paramedical B.Voc programs: Medical Imaging, Critical Care, Dialysis Technology and Pharmaceutical Chemistry, with roles and published…",
    "category": "Degrees and diplomas",
    "track": "B.Voc & MIU",
    "date": "26 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "If you studied Biology in class 12 and want to work in healthcare without the long route of MBBS, a paramedical B.Voc is a strong option. Learners Track offers four with Manipur International University (MIU). Here is how they compare."
      },
      {
        "type": "h2",
        "text": "Side by side"
      },
      {
        "type": "p",
        "text": "Salary ranges are as published by MIU. Actual pay depends on the employer, the city and your experience."
      },
      {
        "type": "h2",
        "text": "Medical Imaging Technology"
      },
      {
        "type": "p",
        "text": "Best if you like working with technology and want a clear specialist path. Imaging departments exist in every hospital and diagnostic chain, and specialising in MRI or CT opens senior roles. Read the full guide: B.Voc in Medical Imaging Technology."
      },
      {
        "type": "h2",
        "text": "Dialysis Technology"
      },
      {
        "type": "p",
        "text": "A focused specialisation with steady demand, because dialysis patients need treatment several times a week. MIU lists roles from dialysis technician to clinical educator, dialysis centre management and home dialysis training."
      },
      {
        "type": "h2",
        "text": "Pharmaceutical Chemistry"
      },
      {
        "type": "p",
        "text": "The choice if you enjoy chemistry more than direct patient care. Roles are in pharmaceutical companies and labs: analytical chemist, quality control and quality assurance, regulatory affairs, formulation and process development, and clinical research."
      },
      {
        "type": "h2",
        "text": "Eligibility"
      },
      {
        "type": "p",
        "text": "All four ask for class 12 with Physics, Chemistry and Biology, generally with 50% or more. Medical Imaging and Critical Care also accept class 10 students with a two year diploma directly into the second year. Pharmaceutical Chemistry sets a minimum age of 17."
      },
      {
        "type": "h2",
        "text": "How to choose"
      },
      {
        "type": "p",
        "text": "Ask yourself whether you want to work with patients (Critical Care, Dialysis), with equipment and images (Medical Imaging) or in a lab (Pharmaceutical Chemistry). If you are unsure, book a free counselling call and we will walk through each one with you."
      },
      {
        "type": "p",
        "text": "3 years (6 semesters) · from ₹1,80,000 · free demo class"
      }
    ]
  },
  {
    "slug": "bvoc-pharmaceutical-chemistry-career-salary",
    "title": "B.Voc in Pharmaceutical Chemistry: careers in pharma and labs",
    "summary": "B.Voc in Pharmaceutical Chemistry with MIU: the roles in pharma companies and labs it prepares you for, the eligibility and the salary range MIU publishes.",
    "category": "Degrees and diplomas",
    "track": "B.Voc & MIU",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "India is one of the world's largest producers of medicines, and that industry runs on chemists. The B.Voc in Pharmaceutical Chemistry with Manipur International University (MIU) is a three year degree for students who enjoy chemistry and want to work in pharma companies and laboratories rather than in direct patient care."
      },
      {
        "type": "h2",
        "text": "Roles you can apply for"
      },
      {
        "type": "p",
        "text": "MIU lists careers including Medicinal Chemist, Analytical Chemist, Quality Control and Quality Assurance Specialist, Regulatory Affairs Specialist, Research Scientist, Pharmacologist, Formulation Scientist, Process Development Chemist and Clinical Research Associate."
      },
      {
        "type": "p",
        "text": "These roles sit across the pharmaceutical pipeline, from discovering and formulating medicines to testing quality and handling the regulatory approvals that let a product reach the market."
      },
      {
        "type": "p",
        "text": "MIU publishes an expected salary range of ₹3 12 LPA for this program. Quality control and analytical roles are common starting points; regulatory affairs and formulation roles tend to pay more as you gain experience."
      },
      {
        "type": "h2",
        "text": "How it compares with other paramedical B.Voc programs"
      },
      {
        "type": "p",
        "text": "Pharmaceutical Chemistry is the lab focused choice among the four paramedical B.Voc programs. If you would rather work with patients or imaging equipment, see Paramedical B.Voc courses compared, which puts it alongside medical imaging, critical care and dialysis technology."
      },
      {
        "type": "p",
        "text": "Ready to decide? Book a free counselling call to check your eligibility and the next intake."
      },
      {
        "type": "p",
        "text": "3 years (6 semesters) · from ₹1,80,000 · free demo class"
      }
    ]
  },
  {
    "slug": "bvoc-robotics-ai-career-salary",
    "title": "B.Voc in Robotics and AI: careers, industries and salary",
    "summary": "B.Voc in Robotics and Artificial Intelligence with MIU: the engineering roles, the industries that hire and the ₹4.5 18 LPA salary range MIU publishes for…",
    "category": "Degrees and diplomas",
    "track": "B.Voc & MIU",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Robots and AI are moving from research labs into factories, hospitals and vehicles. The B.Voc in Robotics and Artificial Intelligence with Manipur International University (MIU) is a three year degree that prepares you to build and work with these systems."
      },
      {
        "type": "h2",
        "text": "Roles you can apply for"
      },
      {
        "type": "p",
        "text": "MIU lists careers including Robotics Engineer, Artificial Intelligence Engineer, Machine Learning Engineer, Computer Vision Engineer, AI Research Scientist, Data Scientist, Autonomous Vehicle Engineer and Robotics Software Engineer."
      },
      {
        "type": "h2",
        "text": "Industries that hire"
      },
      {
        "type": "p",
        "text": "Rather than a fixed list of companies, MIU lists the industries that hire robotics and AI graduates. They are unusually broad:"
      },
      {
        "type": "list",
        "items": [
          "Manufacturing and automation",
          "Healthcare",
          "Information technology",
          "Autonomous vehicles",
          "Finance and banking",
          "ecommerce and retail",
          "Aerospace and defence",
          "Energy and utilities",
          "Telecommunications",
          "Education"
        ]
      },
      {
        "type": "p",
        "text": "That breadth is a real advantage: the skills transfer across sectors, so you are not tied to one kind of employer."
      },
      {
        "type": "h2",
        "text": "Eligibility and fee"
      },
      {
        "type": "p",
        "text": "MIU asks for class 12 with Physics, Chemistry and Biology (50% or more) and a minimum age of 17. The program fee through Learners Track is ₹1,80,000."
      },
      {
        "type": "h2",
        "text": "Related options"
      },
      {
        "type": "p",
        "text": "If you are drawn to the AI side specifically, compare the B.Voc in Machine Learning and AI and the 12 month Advanced Diploma in Robotics with AI. See all IT specialisations or book a free counselling call."
      },
      {
        "type": "p",
        "text": "3 years (6 semesters) · from ₹1,80,000 · free demo class"
      }
    ]
  },
  {
    "slug": "bvoc-machine-learning-ai-career-salary",
    "title": "B.Voc in Machine Learning and AI: careers and salary",
    "summary": "B.Voc in Machine Learning and AI with MIU: the roles it leads to, the companies that hire and the salary range MIU publishes, plus how it compares with…",
    "category": "Degrees and diplomas",
    "track": "B.Voc & MIU",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Machine learning powers the recommendations, chatbots and forecasts we use every day. The B.Voc in Machine Learning and AI with Manipur International University (MIU) is a three year degree focused on building these models and the software around them."
      },
      {
        "type": "h2",
        "text": "Roles you can apply for"
      },
      {
        "type": "p",
        "text": "MIU lists careers including Machine Learning Engineer, Data Scientist, Artificial Intelligence Engineer, AI Research Scientist, Computer Vision Engineer, NLP Engineer, AI Consultant, MLOps Engineer and AI Product Manager. The list runs from hands on engineering to product and ethics roles, so there is room to find the part of AI that suits you."
      },
      {
        "type": "h2",
        "text": "Companies that hire"
      },
      {
        "type": "p",
        "text": "The companies MIU names include Google, Microsoft, Amazon, Facebook, IBM, Apple, Tesla, NVIDIA, Netflix and Adobe."
      },
      {
        "type": "h2",
        "text": "Machine Learning and AI, or Robotics and AI?"
      },
      {
        "type": "p",
        "text": "Both are AI-focused. Machine Learning and AI concentrates on models and AI software. Robotics and AI adds hardware, sensors and automation. If you prefer software, choose ML and AI; if you like building physical systems too, choose robotics."
      },
      {
        "type": "h2",
        "text": "Eligibility and fee"
      },
      {
        "type": "p",
        "text": "Apply after class 12 with 50% or more, or with a diploma after class 10. The program fee through Learners Track is ₹1,80,000."
      },
      {
        "type": "h2",
        "text": "A faster AI route"
      },
      {
        "type": "p",
        "text": "If you want AI skills in months, the 6 month Master in Generative AI and Machine Learning diploma is the quickest option. Compare all IT specialisations or book a free counselling call."
      },
      {
        "type": "p",
        "text": "3 years (6 semesters) · from ₹1,80,000 · free demo class"
      }
    ]
  },
  {
    "slug": "bvoc-web-technologies-syllabus-jobs-salary",
    "title": "B.Voc in Web Technologies: syllabus, jobs and salary",
    "summary": "B.Voc in Web Technologies with MIU: the main subjects, developer roles it leads to, the companies that hire and the salary range MIU publishes for graduates.",
    "category": "Degrees and diplomas",
    "track": "B.Voc & MIU",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Websites and web apps run on skills that are in constant demand. The B.Voc in Web Technologies with Manipur International University (MIU) is a three year, six semester degree that teaches you to build them, with internships and projects along the way."
      },
      {
        "type": "h2",
        "text": "Syllabus: the main subjects"
      },
      {
        "type": "p",
        "text": "MIU lists these as the important subjects of the program:"
      },
      {
        "type": "list",
        "items": [
          "Web Programming",
          "Analysis and Design for Web Applications",
          "JavaScript",
          "RDBMS with MS SQL Server",
          "Web Technologies using ASP.NET I",
          "Search Engine Optimization",
          "Web Site Publishing and Management",
          "System Analysis and Design",
          "Database Administration",
          "Web Security"
        ]
      },
      {
        "type": "h2",
        "text": "Jobs you can apply for"
      },
      {
        "type": "p",
        "text": "MIU lists roles including Web Developer, Front End Developer, Back End Developer, Full Stack Developer, UI/UX Designer, ecommerce Developer and Mobile App Developer. Most graduates start as front end or full stack developers and specialise as they gain experience."
      },
      {
        "type": "h2",
        "text": "Companies that hire web developers"
      },
      {
        "type": "p",
        "text": "The companies MIU names include LinkedIn, Facebook, Infosys, TCS, HCL, Wipro, Goldman Sachs, Flipkart, Amazon, Shopify, Accenture, Microsoft, Google, Apple and IBM."
      },
      {
        "type": "h2",
        "text": "Eligibility and fee"
      },
      {
        "type": "p",
        "text": "You can apply after class 12 with 50% or more, or class 10 with a relevant diploma; MIU also notes a minimum age of 17. The program fee through Learners Track is ₹1,80,000."
      },
      {
        "type": "h2",
        "text": "Prefer a shorter route?"
      },
      {
        "type": "p",
        "text": "If you want web skills faster, the 9 month Advanced Diploma in Web Technologies or the MERN Stack Development diploma cover the job ready core. Compare all eight IT B.Voc specialisations, or book a free counselling call."
      },
      {
        "type": "p",
        "text": "3 years (6 semesters) · from ₹1,80,000 · free demo class"
      }
    ]
  },
  {
    "slug": "advanced-diploma-programs-fees-duration",
    "title": "Advanced diploma programs with MIU: all 12 courses, fees and duration",
    "summary": "All 12 advanced diploma programs with Manipur International University through Learners Track: data analytics, AI, cloud and DevOps, MERN, BFSI and more…",
    "category": "Degrees and diplomas",
    "track": "B.Voc & MIU",
    "date": "26 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Learners Track offers 12 advanced diploma programs with Manipur International University (MIU). They run from 6 to 12 months and are built for students and working people who want job ready skills without a three year commitment."
      },
      {
        "type": "h2",
        "text": "All programs, durations and fees"
      },
      {
        "type": "h2",
        "text": "Which one fits you"
      },
      {
        "type": "list",
        "items": [
          "Data and AI: Data Analytics, Business Analytics, Data Science and AI, or the 6 month Generative AI and Machine Learning program if you want the fastest route into AI.",
          "Building software: MERN Stack, Web Technologies or Mobile App Development.",
          "Infrastructure: Cloud Computing and DevOps.",
          "Hardware and automation: Robotics with AI, or IoT and Big Data.",
          "Business careers: ecommerce and Digital Marketing, or BFSI for banking and insurance."
        ]
      },
      {
        "type": "p",
        "text": "Curriculum and certification details for each program are shared by the admissions team. Book a free counselling call to get them for the program you are considering."
      },
      {
        "type": "p",
        "text": "12 months · from ₹75,000 · free demo class"
      }
    ]
  },
  {
    "slug": "nsqf-levels-explained-bvoc",
    "title": "NSQF levels explained: what Level 4 to 7 mean for your B.Voc",
    "summary": "What NSQF levels 4 to 7 mean in a B.Voc degree: how each level maps to a year of study and the diploma, advanced diploma and degree you earn along the way.",
    "category": "Degrees and diplomas",
    "track": "B.Voc & MIU",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "When you read about a B.Voc, you will see it described as \"NSQF levels 4 to 7.\" It sounds technical, but the idea is simple and useful to understand before you enrol."
      },
      {
        "type": "h2",
        "text": "What the NSQF is"
      },
      {
        "type": "p",
        "text": "The National Skills Qualifications Framework (NSQF) is India's system for organising qualifications by the level of skill and responsibility they represent. Levels run from 1 (basic) upward. Each level describes what you should be able to do, not just what you have studied."
      },
      {
        "type": "h2",
        "text": "How the levels map to a B.Voc"
      },
      {
        "type": "p",
        "text": "The B.Voc programs with Manipur International University are aligned to NSQF levels 4 to 7, and each year of study maps to a level and a qualification you can exit with:"
      },
      {
        "type": "p",
        "text": "This is why a B.Voc has multiple entry and exit points : the framework recognises each stage as a real qualification."
      },
      {
        "type": "p",
        "text": "3 years (6 semesters) · from ₹1,80,000 · free demo class"
      }
    ]
  },
  {
    "slug": "advanced-diploma-vs-bvoc-degree",
    "title": "Advanced diploma or B.Voc degree: which one should you choose?",
    "summary": "Short advanced diploma (6 12 months, ₹47,000-₹80,000) or three year B.Voc degree (₹1,80,000)? How to choose based on your stage, goals and time.",
    "category": "Degrees and diplomas",
    "track": "B.Voc & MIU",
    "date": "26 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Learners Track offers two routes with Manipur International University (MIU): three year B.Voc degrees and shorter advanced diplomas. They suit different people. Here is how to choose."
      },
      {
        "type": "h2",
        "text": "The two routes side by side"
      },
      {
        "type": "h2",
        "text": "Choose a B.Voc if"
      },
      {
        "type": "list",
        "items": [
          "You have just finished class 12 and do not have a degree yet.",
          "You want a full undergraduate degree that is skills first.",
          "You are sure about the field: data, AI, IoT, web, software or paramedical."
        ]
      },
      {
        "type": "p",
        "text": "Start with What is a B.Voc degree? and the 12 specialisations."
      },
      {
        "type": "h2",
        "text": "A simple rule"
      },
      {
        "type": "p",
        "text": "No degree yet: look at the B.Voc. Degree already, or working: look at an advanced diploma. Still unsure? Book a free counselling call and we will map your background to the right option."
      },
      {
        "type": "p",
        "text": "9 months · from ₹72,000 · free demo class"
      }
    ]
  },
  {
    "slug": "bvoc-salary-in-india-by-specialisation",
    "title": "B.Voc salary in India: expected pay by specialisation",
    "summary": "Expected salary ranges for 12 MIU B.Voc specialisations, from data and IoT to paramedical, as published by Manipur International University, with what moves…",
    "category": "Careers and salary",
    "track": "B.Voc & MIU",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "\"What will I earn?\" is a fair question before choosing any degree. Below are the expected salary ranges Manipur International University (MIU) publishes for each B.Voc specialisation offered through Learners Track. Treat them as guidance, not a guarantee: your actual pay depends on the role, the city, the employer and your project portfolio."
      },
      {
        "type": "h2",
        "text": "Information technology specialisations"
      },
      {
        "type": "h2",
        "text": "Paramedical specialisations"
      },
      {
        "type": "p",
        "text": "3 years (6 semesters) · from ₹1,80,000 · free demo class"
      }
    ]
  },
  {
    "slug": "bvoc-multiple-entry-and-exit",
    "title": "B.Voc multiple entry and exit: diploma, advanced diploma or degree",
    "summary": "How the B.Voc exit points work: a diploma after year 1, an advanced diploma after year 2 and the B.Voc degree after year 3, plus direct second year entry…",
    "category": "Degrees and diplomas",
    "track": "B.Voc & MIU",
    "date": "26 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Most degrees give you nothing if you leave halfway. A B.Voc is built differently: each year can end with a qualification, so the time you put in is never wasted."
      },
      {
        "type": "h2",
        "text": "The three exit points"
      },
      {
        "type": "p",
        "text": "The B.Voc programs offered through Learners Track with Manipur International University (MIU) are aligned to NSQF levels 4 to 7."
      },
      {
        "type": "h2",
        "text": "Why this helps"
      },
      {
        "type": "list",
        "items": [
          "Life changes. If you need to start working after the first or second year, you leave with a recognised qualification rather than an incomplete degree.",
          "You can test a field. A year of study tells you whether you enjoy the work before you commit to all three.",
          "Skills first. About 60% of the course is skills training, so even the diploma stage is job focused."
        ]
      },
      {
        "type": "h2",
        "text": "Exits are not the same as the stand alone advanced diplomas"
      },
      {
        "type": "p",
        "text": "Learners Track also offers separate advanced diploma programs of 6 to 12 months, such as MERN Stack Development or Cloud Computing and DevOps. Those are short, stand alone programs. The \"Advanced Diploma\" exit above is the qualification you earn after two years of a B.Voc. We compare the two routes in Advanced diploma or B.Voc degree."
      },
      {
        "type": "p",
        "text": "See the 12 B.Voc specialisations or book a free counselling call."
      },
      {
        "type": "p",
        "text": "3 years (6 semesters) · from ₹1,80,000 · free demo class"
      }
    ]
  },
  {
    "slug": "full-stack-web-development-course-roadmap",
    "title": "Full stack web development course: roadmap from zero to job ready",
    "summary": "Full stack web development course roadmap: a 6 month live program from HTML and JavaScript to React, Node.js and databases, with projects and fees.",
    "category": "Courses and skills",
    "track": "Development",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Full stack developers build both what you see in the browser and the server and database behind it. That breadth is exactly why the role is in demand, and also why beginners often feel lost about where to start. This roadmap shows how the Learners Track Full Stack Web Development course takes you from zero to job ready, one stage at a time."
      },
      {
        "type": "h2",
        "text": "The roadmap, stage by stage"
      },
      {
        "type": "p",
        "text": "The course follows the order you would actually build a web application:"
      },
      {
        "type": "h2",
        "text": "Course details at a glance"
      },
      {
        "type": "p",
        "text": "Classes are live and online with LMS access for a year, and EMI is available on request."
      },
      {
        "type": "list",
        "items": [
          "Front End Web Development (3 months) covers HTML, CSS, responsive design, JavaScript, React and Vue, plus version control and portfolio projects.",
          "Back End Web Development (3 months) covers Node.js and Python back ends, SQL and NoSQL databases, REST API design, authentication and deployment basics."
        ]
      },
      {
        "type": "p",
        "text": "Many learners start with one half and add the other later. The full stack course simply puts both together in a single, structured path."
      },
      {
        "type": "h2",
        "text": "What you can do at the end"
      },
      {
        "type": "p",
        "text": "By the end you should be able to plan, build and deploy a complete web application and explain the decisions behind it. Typical entry roles include junior web developer, front end developer, back end developer and full stack developer at product companies, agencies and IT services firms. Employers hiring junior developers look closely at portfolios, so the four capstone projects are the part of the course to take most seriously. Placement support helps you present them well in your resume and interviews."
      },
      {
        "type": "h2",
        "text": "Tips for beginners"
      },
      {
        "type": "list",
        "items": [
          "Code a little every day. Thirty focused minutes beats a five hour weekend session.",
          "Rebuild small features from sites you use. It is the fastest way to understand how things fit together.",
          "Put every project on GitHub as you go, with a short note on what you built and why."
        ]
      },
      {
        "type": "p",
        "text": "Prefer a longer, university backed route into web development? Compare the B.Voc IT specialisations or the 9 month MERN Stack Development diploma."
      },
      {
        "type": "h2",
        "text": "Questions people ask"
      },
      {
        "type": "p",
        "text": "Can I learn full stack development with no coding background? Yes. The course starts with how the web works and with HTML and CSS before any programming, so complete beginners can follow it if they practise regularly."
      },
      {
        "type": "p",
        "text": "Why both PostgreSQL and MongoDB? Real projects use both kinds of database. PostgreSQL is a relational (SQL) database and MongoDB is a document (NoSQL) database; knowing when to use each is a skill employers look for."
      },
      {
        "type": "p",
        "text": "How much time should I set aside? Beyond the live classes, plan for regular practice each week. Building small features yourself is what turns lessons into skill, and the projects will need focused time too."
      },
      {
        "type": "p",
        "text": "6 Months · from ₹7,999 · free demo class"
      }
    ]
  },
  {
    "slug": "cyber-security-course-for-beginners",
    "title": "Cyber security course for beginners: what you learn and where it leads",
    "summary": "Cyber security course for beginners: a 3 month live ethical hacking program covering networks, web attacks, cryptography and Kali Linux, with fees and roles.",
    "category": "Courses and skills",
    "track": "Security",
    "date": "28 November 2026",
    "readTime": "4 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Every company that stores customer data, runs a website or uses the cloud needs people who understand how attacks happen and how to stop them. That makes cyber security one of the most practical skills you can learn, and you do not need years of experience to start. Here is what the Learners Track Cyber Security and Ethical Hacking course covers and where it can take you."
      },
      {
        "type": "h2",
        "text": "What ethical hacking means"
      },
      {
        "type": "p",
        "text": "Ethical hackers use the same techniques as attackers, but with permission, to find weaknesses before criminals do. Learning to think like an attacker is the fastest way to understand defence, which is why the course teaches both sides."
      },
      {
        "type": "h2",
        "text": "What you learn"
      },
      {
        "type": "p",
        "text": "The course starts with how networks and systems work, then moves through the main areas of attack and defence:"
      },
      {
        "type": "p",
        "text": "Across these modules you build skills in network security, penetration testing, vulnerability assessment, malware analysis and incident response."
      },
      {
        "type": "h2",
        "text": "Is it right for a beginner?"
      },
      {
        "type": "p",
        "text": "Yes, if you are curious about how systems work and patient enough to practise. The course begins with networks and operating systems, so you are not expected to arrive knowing them. It helps if you are comfortable with computers and willing to spend time in a lab environment between classes. People coming from IT support, networking or general graduate backgrounds often find it a natural next step."
      },
      {
        "type": "h2",
        "text": "Where it can lead"
      },
      {
        "type": "p",
        "text": "Common entry roles include security analyst, SOC (security operations centre) analyst, vulnerability assessment analyst and junior penetration tester. Many people start in monitoring and incident response, watching for threats and responding to alerts, then specialise in testing, cloud security or forensics. Your hands on lab work and capstone projects are what you will talk about in interviews, and placement support helps you prepare for them."
      },
      {
        "type": "h2",
        "text": "Pairing it with other skills"
      },
      {
        "type": "p",
        "text": "Security sits on top of other technology, so a second skill makes you stronger:"
      },
      {
        "type": "list",
        "items": [
          "AWS adds cloud knowledge, increasingly where security work happens.",
          "Back End Web Development helps you understand the applications you are protecting."
        ]
      },
      {
        "type": "p",
        "text": "For a longer, university backed path, the B.Voc in Information Technology and other IT specialisations include cyber security roles among their career options."
      },
      {
        "type": "h2",
        "text": "How the projects work"
      },
      {
        "type": "p",
        "text": "The 2 group and 2 individual projects let you apply the modules in a structured way, for example assessing a test application for weaknesses and writing up what you found and how to fix it. Writing clear findings is a big part of real security work, so the projects practise reporting as well as the technical steps."
      },
      {
        "type": "h2",
        "text": "Questions people ask"
      },
      {
        "type": "p",
        "text": "Is ethical hacking legal? Yes, when you have permission. The course teaches techniques in a controlled lab environment, along with the responsibility that comes with them. Testing systems you do not own or have no permission to test is not ethical hacking."
      },
      {
        "type": "p",
        "text": "Do I need to know programming? It helps but it is not required to start. The course begins with networks and operating systems, and you pick up the scripting and commands you need along the way."
      },
      {
        "type": "p",
        "text": "What should I practise between classes? Repeat lab exercises, read about common vulnerabilities and get comfortable on the Linux command line. Consistent practice is what turns the modules into real skill."
      },
      {
        "type": "p",
        "text": "Not sure yet? A free demo class lets you meet a mentor and see the lab setup first. When you are ready, here is how admissions work."
      },
      {
        "type": "p",
        "text": "3 Months · from ₹5,999 · free demo class"
      }
    ]
  },
  {
    "slug": "generative-ai-course-what-you-build",
    "title": "Generative AI course: what you will build and who it is for",
    "summary": "Generative AI course from Learners Track: a 4 month live program from Python and machine learning to deep learning and gen AI tools, with fees and next steps.",
    "category": "Courses and skills",
    "track": "Data & AI",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Generative AI tools can write, summarise, design and answer questions, and companies want people who understand how they work, not just how to type a prompt. A serious generative AI course builds the foundations underneath the tools. Here is what the Learners Track Generative AI course covers, what you will build and who it suits."
      },
      {
        "type": "h2",
        "text": "Why the course starts with the basics"
      },
      {
        "type": "p",
        "text": "It is tempting to jump straight to chatbots. But the people who get hired to build with AI understand the machine learning underneath. That is why the course moves in a deliberate order, from Python to machine learning to deep learning, and only then into generative AI itself."
      },
      {
        "type": "h2",
        "text": "What you learn, step by step"
      },
      {
        "type": "p",
        "text": "Along the way you work with ChatGPT, Stable Diffusion, Hugging Face and prompt engineering."
      },
      {
        "type": "h2",
        "text": "Course details"
      },
      {
        "type": "p",
        "text": "EMI is available on request."
      },
      {
        "type": "h2",
        "text": "Who it is for"
      },
      {
        "type": "list",
        "items": [
          "Students and graduates who want to work with AI and are ready to learn some Python.",
          "Developers and analysts who want to add AI to the skills they already have.",
          "Working professionals who keep hearing about AI at work and want to understand it properly, not just follow the headlines."
        ]
      },
      {
        "type": "p",
        "text": "You do not need prior AI experience. Comfort with logic and a willingness to practise code between classes will take you a long way."
      },
      {
        "type": "h2",
        "text": "Where it can lead"
      },
      {
        "type": "p",
        "text": "Entry roles where these skills are used include junior AI developer, machine learning associate, data analyst with an AI focus and AI application developer. Many people also bring generative AI skills into their existing role in software, marketing or operations. Placement support helps you turn your projects into a strong resume."
      },
      {
        "type": "h2",
        "text": "Want to go further?"
      },
      {
        "type": "p",
        "text": "If you would like a longer program with a university backed credential, the 6 month Master in Generative AI and Machine Learning with Manipur International University goes deeper. For a three year degree, see the B.Voc in Machine Learning and AI. You can compare every option on the programs page."
      },
      {
        "type": "h2",
        "text": "Questions people ask"
      },
      {
        "type": "p",
        "text": "Is this just about writing prompts? No. Prompt engineering is part of it, but the course builds the Python, machine learning and deep learning foundations underneath, so you understand what the tools are doing and can build with them."
      },
      {
        "type": "p",
        "text": "Do I need a strong maths background? You need comfort with logic and basic numbers. The machine learning modules introduce the concepts you need as you go, with projects to make them concrete."
      },
      {
        "type": "p",
        "text": "Will the skills stay relevant as AI changes? Specific tools change quickly, but the foundations taught here, Python, machine learning and how models learn, are what let you pick up new tools as they arrive."
      },
      {
        "type": "p",
        "text": "The best first step is a free demo class with a mentor. When you are ready to enrol, here is how admissions work."
      },
      {
        "type": "p",
        "text": "4 Months · from ₹6,999 · free demo class"
      }
    ]
  },
  {
    "slug": "bvoc-iot-big-data-syllabus-jobs-salary",
    "title": "B.Voc in IoT and Big Data: syllabus, jobs and salary",
    "summary": "B.Voc in IoT Programming and Big Data with MIU: the main subjects, engineering roles, hiring companies and the ₹4.5 20 LPA salary range MIU publishes.",
    "category": "Degrees and diplomas",
    "track": "B.Voc & MIU",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "The B.Voc in IoT Programming and Big Data with Manipur International University (MIU) has the highest published salary range of the eight IT specialisations. It is a three year degree covering connected devices, sensors and large scale data."
      },
      {
        "type": "h2",
        "text": "Syllabus: the main subjects"
      },
      {
        "type": "p",
        "text": "MIU lists these subjects:"
      },
      {
        "type": "list",
        "items": [
          "Introduction to IoT",
          "Introduction to Big Data",
          "Embedded Systems",
          "Communication Protocols",
          "Sensors and Actuators",
          "Networking for IoT",
          "IoT Security",
          "Big Data Technologies",
          "Data Warehousing and Data Mining",
          "Data Processing and Analysis",
          "Machine Learning for Big Data"
        ]
      },
      {
        "type": "h2",
        "text": "Jobs you can apply for"
      },
      {
        "type": "p",
        "text": "MIU lists roles including IoT Developer/Engineer, Big Data Engineer, Data Scientist, IoT Solutions Architect, Big Data Analyst, Cloud Solutions Engineer, IoT Security Analyst and IoT Product Manager."
      },
      {
        "type": "h2",
        "text": "Companies that hire"
      },
      {
        "type": "p",
        "text": "The companies MIU names include Google, Amazon (AWS), Microsoft, IBM, Cisco, Intel, Accenture, Siemens, SAP and General Electric."
      },
      {
        "type": "h2",
        "text": "Eligibility and fee"
      },
      {
        "type": "p",
        "text": "Apply after class 12 with 50% or more, or class 10 with a relevant diploma (minimum age 17). The program fee through Learners Track is ₹1,80,000."
      },
      {
        "type": "h2",
        "text": "Shorter options"
      },
      {
        "type": "p",
        "text": "Professionals who already work can consider the 12 month Advanced Diploma in IoT and Big Data. Compare the full IT B.Voc line up, or book a free counselling call."
      },
      {
        "type": "p",
        "text": "3 years (6 semesters) · from ₹1,80,000 · free demo class"
      }
    ]
  },
  {
    "slug": "digital-marketing-course-skills-tools-careers",
    "title": "Digital marketing course: skills, tools and career options",
    "summary": "Digital marketing course from Learners Track: 3 months of live training in SEO, social media, Google Ads, email and analytics, with tools and careers.",
    "category": "Courses and skills",
    "track": "Business",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Businesses of every size now find customers online, and they need people who can get them found, clicked and remembered. A good digital marketing course teaches you to do that with real tools and measurable results. Here is what the Learners Track Digital Marketing course covers and where it can lead."
      },
      {
        "type": "h2",
        "text": "The skills you build"
      },
      {
        "type": "p",
        "text": "The course covers each major channel and, just as importantly, how to measure whether it is working:"
      },
      {
        "type": "h2",
        "text": "The tools you work with"
      },
      {
        "type": "p",
        "text": "These are tools you will see in job descriptions, so working with them during the course gives you something concrete to mention in interviews."
      },
      {
        "type": "h2",
        "text": "Career options"
      },
      {
        "type": "p",
        "text": "Typical entry roles include digital marketing executive, SEO executive, social media executive, performance (paid ads) marketing executive, content marketer and email marketing specialist. Many people start as generalists and then specialise in one channel. Freelancing and running campaigns for small businesses is also a common path once you have a portfolio. Your capstone campaigns become that portfolio, and placement support helps you present them."
      },
      {
        "type": "h2",
        "text": "Going further"
      },
      {
        "type": "list",
        "items": [
          "Want a longer, university backed credential? The 9 month Advanced Diploma in ecommerce and Digital Marketing goes deeper.",
          "Pair marketing with data: Power BI helps you build the reporting dashboards marketing teams rely on."
        ]
      },
      {
        "type": "p",
        "text": "Browse every course on the programs page, or try the AI career advisor for a quick suggestion."
      },
      {
        "type": "h2",
        "text": "How the projects work"
      },
      {
        "type": "p",
        "text": "The capstone projects are where the channels come together. Rather than learning SEO, ads and email in isolation, you plan a campaign, choose the channels, set up tracking in Google Analytics and report on what worked. The 2 group projects teach you to work the way marketing teams actually do, with shared goals and divided tasks, while the 2 individual projects give you work that is clearly your own to show employers or clients."
      },
      {
        "type": "h2",
        "text": "Questions people ask"
      },
      {
        "type": "p",
        "text": "Do I need a marketing background? No. The course starts with the basics of digital marketing and website planning. Curiosity about how people search, click and buy matters more than previous experience."
      },
      {
        "type": "p",
        "text": "Can I use this for my own business? Yes. Many learners use the SEO, social media, ads and email skills to grow their own business or a family business, and the capstone projects can be built around a real brand."
      },
      {
        "type": "p",
        "text": "Which channel should I specialise in? Start broad. The course gives you hands on time with each channel, and most people discover a natural fit, whether that is SEO, paid ads, content or analytics, as they work on projects."
      },
      {
        "type": "p",
        "text": "The easiest way to see if digital marketing clicks for you is a free demo class. When you are ready to join, here is how admissions work."
      },
      {
        "type": "p",
        "text": "3 Months · from ₹5,999 · free demo class"
      }
    ]
  },
  {
    "slug": "aws-cloud-course-for-beginners",
    "title": "AWS cloud course for beginners and the path into cloud careers",
    "summary": "AWS cloud course for beginners: a 3 month live program covering Linux, EC2, S3, VPC, Route 53 and CloudWatch, with fees, roles and the next steps into DevOps.",
    "category": "Courses and skills",
    "track": "Engineering",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Most new applications now run in the cloud, and Amazon Web Services (AWS) is one of the most widely used cloud platforms. That makes AWS a practical first step for anyone who wants to work on the infrastructure behind modern software. Here is what the Learners Track AWS course covers and how it fits into a longer path into cloud careers."
      },
      {
        "type": "h2",
        "text": "What you learn"
      },
      {
        "type": "p",
        "text": "The course starts with the operating system most cloud servers run, then works through the core AWS services:"
      },
      {
        "type": "p",
        "text": "The course also introduces Kubernetes, which is widely used to run applications in containers."
      },
      {
        "type": "h2",
        "text": "Course details"
      },
      {
        "type": "p",
        "text": "EMI is available on request."
      },
      {
        "type": "h2",
        "text": "The path into cloud careers"
      },
      {
        "type": "p",
        "text": "Think of cloud as a ladder:"
      },
      {
        "type": "p",
        "text": "Typical entry roles include cloud support associate, junior cloud engineer, AWS administrator and junior DevOps engineer. Hands on practice matters more than theory in interviews, so the capstone projects are your best evidence. Placement support helps you present them."
      },
      {
        "type": "h2",
        "text": "The next step after AWS"
      },
      {
        "type": "p",
        "text": "If you want to keep climbing, the 9 month Advanced Diploma in Cloud Computing and DevOps with Manipur International University builds on this foundation with a university backed credential. Pairing cloud with Cyber Security and Ethical Hacking is another strong combination, as more security work moves to the cloud. See all programs on the programs page, or read about online courses you can take from anywhere."
      },
      {
        "type": "h2",
        "text": "How the projects work"
      },
      {
        "type": "p",
        "text": "The 2 group and 2 individual projects are where the services connect. Instead of learning EC2, S3 and VPC as separate topics, you put them together: a server in a private network, storage for its files, a domain pointing to it and monitoring to tell you when something goes wrong. That kind of end to-end setup is close to what junior cloud engineers are asked to do, and it gives you something specific to walk through in an interview."
      },
      {
        "type": "h2",
        "text": "Questions people ask"
      },
      {
        "type": "p",
        "text": "Why does an AWS course start with Linux? Because most cloud servers run Linux. Being comfortable with processes, logs, packages and the command line is the foundation for almost every cloud job."
      },
      {
        "type": "p",
        "text": "Do I need to be a developer? No. Cloud roles include administration, support and operations as well as development. The course suits IT and networking professionals as much as programmers."
      },
      {
        "type": "p",
        "text": "How do I practise outside class? Set up small projects of your own: launch a server, host a simple website, store files and monitor them. Hands on repetition is what makes the services feel familiar."
      },
      {
        "type": "p",
        "text": "3 Months · from ₹5,999 · free demo class"
      }
    ]
  },
  {
    "slug": "data-science-course-syllabus-duration-fees-careers",
    "title": "Data science course: syllabus, duration, fees and careers",
    "summary": "Data science course from Learners Track: a 4 month live online program covering machine learning, Python and Tableau, with fees, projects and career paths.",
    "category": "Courses and skills",
    "track": "Data & AI",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Data science is one of the most searched course topics in India, and for good reason: almost every business now collects data and needs people who can turn it into decisions. If you are weighing up a data science course, this guide walks through exactly what the Learners Track program covers, how long it takes, what it costs and where it can lead."
      },
      {
        "type": "h2",
        "text": "What the course covers"
      },
      {
        "type": "p",
        "text": "The Data Science course is a live, mentor led online program built around the way real data projects run. You start with the basics and work up to models you can explain to a manager. The main modules are:"
      },
      {
        "type": "p",
        "text": "The tools you work with are Python, R, TensorFlow and Tableau, so you finish comfortable with both modelling and presenting results visually."
      },
      {
        "type": "h2",
        "text": "Duration, format and fees"
      },
      {
        "type": "p",
        "text": "EMI is available on request, and you can attend a free demo class before you decide anything."
      },
      {
        "type": "h2",
        "text": "Careers it can lead to"
      },
      {
        "type": "p",
        "text": "A data science course opens the door to entry roles such as data analyst, junior data scientist, business intelligence analyst and reporting analyst. In most companies you will start by cleaning data, building dashboards and answering business questions, then take on modelling work as you prove yourself. Your project portfolio matters more than the certificate here, which is why the course puts so much weight on the capstones. Learners Track also provides placement support to help you prepare your resume and interviews."
      },
      {
        "type": "h2",
        "text": "What to learn next"
      },
      {
        "type": "p",
        "text": "Data science is a foundation, and many learners add a second skill once they are comfortable:"
      },
      {
        "type": "list",
        "items": [
          "Machine Learning and AI goes further into decision trees, ensemble learning and model evaluation.",
          "Deep Learning covers neural networks, CNNs, RNNs and NLP with TensorFlow.",
          "Power BI sharpens the dashboard and reporting side, which is where many analysts spend most of their week."
        ]
      },
      {
        "type": "p",
        "text": "If you would rather earn a longer university backed credential, the B.Voc in Data Analytics and the advanced diploma programs are worth comparing. Browse every option on the programs page."
      },
      {
        "type": "h2",
        "text": "Questions people ask"
      },
      {
        "type": "p",
        "text": "Do I need to know coding before I start? No. The course introduces Python and R as you go. If you have never coded, spend a little time each week practising between classes and you will keep pace."
      },
      {
        "type": "p",
        "text": "Is maths a problem? You need comfort with basic statistics and probability, and the course revisits those basics as part of the syllabus. You do not need advanced mathematics to start."
      },
      {
        "type": "p",
        "text": "Smart Learning or Advance Learning? Both formats include live classes, LMS access for a year, the capstone projects and the certificates. A counsellor can explain the differences in mentoring and support on a free call, so you can choose the format that fits your budget and pace."
      },
      {
        "type": "p",
        "text": "The simplest next step is to sit in on a free demo class : meet a mentor, see the learning portal and ask what the projects look like. When you are ready, here is how admissions work."
      },
      {
        "type": "p",
        "text": "4 Months · from ₹6,999 · free demo class"
      }
    ]
  },
  {
    "slug": "power-bi-course-data-analyst-job",
    "title": "Power BI course: how it leads to a data analyst job",
    "summary": "Power BI course guide: what you learn in 4 months, from Power Query and DAX to dashboards, and how those skills lead to a data analyst or BI role.",
    "category": "Courses and skills",
    "track": "Data & AI",
    "date": "28 November 2026",
    "readTime": "4 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Almost every company now runs on reports: sales by region, stock levels, marketing results, monthly targets. Someone has to turn raw spreadsheets into dashboards a manager can read in ten seconds. That person is usually a data analyst or a business intelligence (BI) analyst, and Power BI is one of the tools they use most."
      },
      {
        "type": "h2",
        "text": "What you learn in the Power BI course"
      },
      {
        "type": "p",
        "text": "The Power BI course at Learners Track runs for 4 months with 45+ hours of live, mentor led training. It follows the order you would work in on a real job:"
      },
      {
        "type": "p",
        "text": "The tools you work with are Power BI, DAX, data modelling and report automation."
      },
      {
        "type": "h2",
        "text": "Why these skills lead to analyst roles"
      },
      {
        "type": "p",
        "text": "A data analyst's day is mostly three things: getting messy data into shape, finding what matters in it, and presenting it clearly. The course maps onto all three."
      },
      {
        "type": "list",
        "items": [
          "Power Query is the cleaning step. Most of the real work in analytics is fixing dates, merging files and removing duplicates.",
          "Data modelling and DAX are where you answer business questions, such as growth this quarter or which product has the best margin.",
          "Dashboards and the Power BI Service are how your work reaches the people who make decisions."
        ]
      },
      {
        "type": "p",
        "text": "By the end you have 2 group and 2 individual projects, which matter more in an interview than marks. You can open a dashboard you built and explain the decisions behind it."
      },
      {
        "type": "h2",
        "text": "A typical week for a data analyst"
      },
      {
        "type": "p",
        "text": "To see why the syllabus is built this way, picture the work. On Monday a sales manager asks why one region dropped last month. You pull the data from two or three sources, clean it in Power Query, and join it in a model. By Wednesday you have found the answer: a large customer paused orders. On Thursday you add a page to the regional dashboard so the manager can spot the same pattern next time without asking. On Friday you schedule the report to refresh automatically in the Power BI Service."
      },
      {
        "type": "p",
        "text": "That cycle of question, data, answer and dashboard repeats in almost every analyst job, whatever the industry. The course rehearses it through real business case studies, so the first time you do it at work is not the first time you have ever done it."
      },
      {
        "type": "h2",
        "text": "Is Power BI hard to learn?"
      },
      {
        "type": "p",
        "text": "Not if you are comfortable with Excel. The interface is visual and you can build a useful dashboard within the first few weeks. The part that takes practice is DAX, the formula language for calculations, and data modelling, which decides whether your numbers are right. That is why both get dedicated modules and mentor time, rather than a single quick lesson. You do not need any programming background to start."
      },
      {
        "type": "h2",
        "text": "Where to go next"
      },
      {
        "type": "p",
        "text": "Power BI is often the first step. If you want to go further:"
      },
      {
        "type": "list",
        "items": [
          "The Data Science course (4 months) adds Python, machine learning and predictive models.",
          "The Diploma in Business Analytics with Manipur International University runs 12 months for a deeper, university backed credential.",
          "If you are just out of class 12, a three year B.Voc in Data Analytics gives you a full degree in the same field."
        ]
      },
      {
        "type": "h2",
        "text": "Fee and what is included"
      },
      {
        "type": "p",
        "text": "The Power BI course costs from ₹6,999 (Smart Learning) or ₹8,999 (Advance Learning). Both include live classes, LMS access for a year, capstone projects, three industry verified certificates and placement support."
      },
      {
        "type": "p",
        "text": "If you would like to see how a class actually runs before deciding, book a free demo class. You meet a mentor, see the learning portal and can ask anything. When you are ready, our page on how admissions work walks you through the steps."
      },
      {
        "type": "p",
        "text": "4 Months · from ₹6,999 · free demo class"
      }
    ]
  },
  {
    "slug": "how-to-choose-the-right-course-for-your-career",
    "title": "How to choose the right course for your career: a practical checklist",
    "summary": "How to choose the right course for your career: a practical checklist covering goals, time, budget, course content, projects and support before you enrol.",
    "category": "Careers and salary",
    "track": "Career Guides",
    "date": "28 November 2026",
    "readTime": "4 min read",
    "blocks": [
      {
        "type": "p",
        "text": "There are more courses available than ever, and most of them promise the same things. The way to choose well is to ask the same questions of every option. Use this checklist before you pay for any course, including ours."
      },
      {
        "type": "h2",
        "text": "1. Start with the job, not the course"
      },
      {
        "type": "p",
        "text": "Write down the role you want in a year: data analyst, web developer, digital marketer, cloud engineer. Then work backwards. A course is only useful if its content matches what that role actually does day to day. If you cannot name a role yet, that is fine. Start with the AI career advisor or a counselling call rather than buying something at random."
      },
      {
        "type": "h2",
        "text": "2. Check what you will actually learn"
      },
      {
        "type": "p",
        "text": "Ask for the module list, not just the course title. A good course shows you the order of topics and the tools you will use. For example, the Data Science course lists everything from exploratory data analysis and regression to clustering and recommendation systems, with Python, R, TensorFlow and Tableau. If a provider cannot show you a syllabus, be careful."
      },
      {
        "type": "h2",
        "text": "4. Be honest about time"
      },
      {
        "type": "p",
        "text": "A course you can finish beats a longer one you abandon halfway."
      },
      {
        "type": "h2",
        "text": "5. Understand the full cost"
      },
      {
        "type": "p",
        "text": "Ask for the total fee, what is included and whether there are different formats. Our short courses, for example, come in Smart Learning and Advance Learning formats from ₹5,999, and each includes LMS access for a year and three industry verified certificates. Compare like with like."
      },
      {
        "type": "h2",
        "text": "6. Ask about support after the course"
      },
      {
        "type": "p",
        "text": "What happens when you finish? Ask about career support: resume help, interview preparation and placement assistance. Learners Track includes placement support with its programs, and our counsellors explain exactly what that covers for the course you choose."
      },
      {
        "type": "h2",
        "text": "7. Try before you commit"
      },
      {
        "type": "p",
        "text": "The simplest test of any course is to sit in on a class. A demo shows you how the mentor teaches, how the learning portal works and whether the pace suits you. Learners Track offers a free demo class for every program, and a counsellor answers questions about fees, format and career support with no obligation to enrol."
      },
      {
        "type": "h2",
        "text": "Red flags to watch for"
      },
      {
        "type": "list",
        "items": [
          "Guaranteed jobs or salaries. No honest provider can promise a specific job or pay.",
          "No syllabus on paper. If you cannot see the modules, you cannot judge the course.",
          "Pressure to pay today. A good course will still be there after you have thought about it.",
          "Only recorded content, sold as if it were live teaching."
        ]
      },
      {
        "type": "h2",
        "text": "The checklist in one place"
      },
      {
        "type": "list",
        "items": [
          "I know the role I am aiming for.",
          "I have seen the full module list and the tools.",
          "There is live teaching and individual project work.",
          "The length fits my real schedule.",
          "I know the total fee and what it includes.",
          "I know what career support comes afterwards."
        ]
      },
      {
        "type": "p",
        "text": "If you can tick all six, you are choosing well. For a fuller overview of options, read best job oriented courses after graduation or, if you are just out of school, courses after 12th."
      },
      {
        "type": "p",
        "text": "If you would like to see how a class actually runs before deciding, book a free demo class. You meet a mentor, see the learning portal and can ask anything. When you are ready, our page on how admissions work walks you through the steps."
      },
      {
        "type": "p",
        "text": "4 Months · from ₹6,999 · free demo class"
      }
    ]
  },
  {
    "slug": "upskilling-courses-for-working-professionals",
    "title": "Upskilling courses for working professionals: learn while you work",
    "summary": "Upskilling courses for working professionals: live online mentored classes in data, AI, cloud and development that you can take alongside a full time job.",
    "category": "work Online learning",
    "track": "Career Guides",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Most people who want to upskill already have a job, bills and limited free time. Quitting to study full time is not realistic. What works is a focused course with live teaching, a clear end date and projects you can use at work straight away."
      },
      {
        "type": "h2",
        "text": "Why live, mentored classes suit working people"
      },
      {
        "type": "p",
        "text": "Recorded video libraries are easy to buy and easy to abandon. Learners Track courses are live, online and mentor led, so there is a real person teaching, a batch moving at the same pace and someone to ask when you are stuck. You get LMS access for a full year, so if work keeps you late you can catch up on recordings and study material. Your counsellor shares the batch schedule before you enrol, so you can check it fits around your job."
      },
      {
        "type": "h2",
        "text": "Signs it is time to upskill"
      },
      {
        "type": "list",
        "items": [
          "Your team is starting to use tools, such as dashboards, cloud or AI assistants, that you do not yet understand.",
          "You keep doing the same manual task every week and suspect it could be automated.",
          "Promotions in your company are going to people with a specific skill you lack.",
          "You want to move into a different role but your current experience does not show the right skills."
        ]
      },
      {
        "type": "p",
        "text": "If two or more of these sound familiar, a focused course is usually the quickest fix."
      },
      {
        "type": "h2",
        "text": "Real examples of quick wins"
      },
      {
        "type": "list",
        "items": [
          "An accounts executive who learns Power BI replaces a weekly manual report with a dashboard that refreshes itself.",
          "A support engineer who learns AWS can take on cloud tasks that used to go to another team.",
          "A marketing coordinator who learns digital marketing analytics can show which campaigns actually bring results."
        ]
      },
      {
        "type": "p",
        "text": "None of these need a new job. They make you more useful in the one you have, which is often the first step towards a better one."
      },
      {
        "type": "h2",
        "text": "Changing careers, not just upskilling"
      },
      {
        "type": "p",
        "text": "If your goal is a new field entirely, think about depth. A single short course gets you started; a longer program builds a profile an employer will take seriously."
      },
      {
        "type": "list",
        "items": [
          "Full Stack Web Development (6 months) is a realistic route into software from another field.",
          "The advanced diploma programs with Manipur International University run 6 to 12 months and add a university backed credential. See all advanced diplomas with fees and duration."
        ]
      },
      {
        "type": "h2",
        "text": "Making it work alongside a job"
      },
      {
        "type": "h2",
        "text": "What every course includes"
      },
      {
        "type": "p",
        "text": "Live mentor led classes, LMS access for a year, 2 group and 2 individual projects, three industry verified certificates and placement support if you want to move jobs."
      },
      {
        "type": "p",
        "text": "If you would like to see how a class actually runs before deciding, book a free demo class. You meet a mentor, see the learning portal and can ask anything. When you are ready, our page on how admissions work walks you through the steps."
      },
      {
        "type": "p",
        "text": "3 Months · from ₹5,999 · free demo class"
      }
    ]
  },
  {
    "slug": "java-programming-course-developer-path",
    "title": "Java programming course: what you learn and the developer path",
    "summary": "Java programming course explained: the 3 month syllabus from basics to OOP and data structures, and the back end and full stack developer path it opens.",
    "category": "Courses and skills",
    "track": "Development",
    "date": "28 November 2026",
    "readTime": "4 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Java has been around for decades and it is still everywhere: banking systems, enterprise software, Android apps and large back end services. That is exactly why it remains a sensible first serious language. Learn it properly and you can read and write code the way large companies expect."
      },
      {
        "type": "h2",
        "text": "What the Java course covers"
      },
      {
        "type": "p",
        "text": "The Java Programming course runs for 3 months with 40+ hours of live, mentor led classes. It starts from zero and builds up in a logical order:"
      },
      {
        "type": "list",
        "items": [
          "Introduction to Java, with the maths you need",
          "Variables, data types, operators and flow control",
          "User input, output and loops",
          "Functions",
          "Arrays and strings",
          "Sorting and searching",
          "Recursion",
          "Stacks and queues",
          "Objects, classes and constructors",
          "Object oriented programming (OOP), interfaces and inheritance",
          "Wrapper classes, autoboxing and unboxing"
        ]
      },
      {
        "type": "p",
        "text": "The tools and topics include Java, OOP, data structures, multithreading and JDBC (connecting Java to databases)."
      },
      {
        "type": "h2",
        "text": "Why the order matters"
      },
      {
        "type": "p",
        "text": "Many beginners jump straight to frameworks and get stuck. This course spends real time on data structures, recursion, and sorting and searching, which are the topics that come up in technical interviews and make you a stronger problem solver. OOP is covered properly because it is how almost all professional Java code is organised."
      },
      {
        "type": "p",
        "text": "Roles that use these skills include junior Java developer, back end developer, software engineer trainee and application support engineer."
      },
      {
        "type": "h2",
        "text": "Is Java still worth learning?"
      },
      {
        "type": "p",
        "text": "Yes, for a simple reason: a huge amount of existing software is written in it, and someone has to maintain, extend and modernise that software. Banks, insurers, large retailers and many government systems run on Java, and Android development has deep Java roots. New languages arrive every year, but the jobs that need Java do not disappear."
      },
      {
        "type": "p",
        "text": "Java also teaches good habits. It is strict about types and structure, so it forces you to think clearly about how a program is organised. Developers who learn Java first usually find it easy to pick up other languages later, because the core ideas of OOP and data structures carry over almost unchanged."
      },
      {
        "type": "h2",
        "text": "What a junior Java developer does"
      },
      {
        "type": "p",
        "text": "In a first role you usually work on an existing codebase rather than building something from scratch. That means reading other people's code, fixing bugs, adding small features, writing tests and connecting the application to a database. Clear understanding of OOP and data structures is what lets you do this confidently instead of guessing."
      },
      {
        "type": "h2",
        "text": "How to get the most from the course"
      },
      {
        "type": "list",
        "items": [
          "Code every day, even briefly. Twenty minutes of practice beats a long session once a week.",
          "Redo the examples without looking. Watching a mentor solve a problem is not the same as solving it yourself.",
          "Treat the capstone projects as your portfolio. Put them on GitHub with a short explanation of what each one does.",
          "Ask questions in the live class. That is the point of having a mentor rather than a video."
        ]
      },
      {
        "type": "h2",
        "text": "Who this course suits"
      },
      {
        "type": "list",
        "items": [
          "Students in B.Sc, BCA, B.Tech or any degree who want a strong programming base.",
          "Graduates moving into IT from a non technical background.",
          "Anyone who has tried learning from videos and wants a mentor to keep them on track."
        ]
      },
      {
        "type": "p",
        "text": "Each course includes 2 group and 2 individual projects, so you finish with code you can show."
      },
      {
        "type": "h2",
        "text": "Fee and what is included"
      },
      {
        "type": "p",
        "text": "The Java course costs from ₹6,999 (Smart Learning) or ₹8,999 (Advance Learning), with LMS access for a year, three industry verified certificates and placement support."
      },
      {
        "type": "p",
        "text": "If you would like to see how a class actually runs before deciding, book a free demo class. You meet a mentor, see the learning portal and can ask anything. When you are ready, our page on how admissions work walks you through the steps."
      },
      {
        "type": "p",
        "text": "3 Months · from ₹6,999 · free demo class"
      }
    ]
  },
  {
    "slug": "best-job-oriented-courses-after-graduation",
    "title": "Best job oriented courses after graduation (B.Com, B.Sc, BA, B.Tech)",
    "summary": "Job oriented courses after graduation for B.Com, B.Sc, BA and B.Tech: the short courses and diplomas that suit your background and the roles they lead to.",
    "category": "Careers and salary",
    "track": "Career Guides",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "A degree opens doors, but employers increasingly ask one more question: what can you actually do? The good news is that a focused course of 3 to 6 months can add a practical, job ready skill on top of your graduation. Here is how to match a course to the degree you already have."
      },
      {
        "type": "h2",
        "text": "After B.Com"
      },
      {
        "type": "p",
        "text": "Commerce graduates already understand business numbers, which gives them a head start in analytics and finance."
      },
      {
        "type": "list",
        "items": [
          "Financial Management and Investment Banking : 3 months, covering corporate finance, investment analysis and financial modelling.",
          "Power BI : 4 months, turning financial and sales data into dashboards.",
          "Digital Marketing : 3 months, if you lean towards marketing.",
          "For a longer route, the BFSI advanced diploma with Manipur International University runs 12 months."
        ]
      },
      {
        "type": "h2",
        "text": "After B.Sc"
      },
      {
        "type": "p",
        "text": "Science graduates are comfortable with data and method, which suits data science, AI and specialist science tracks."
      },
      {
        "type": "list",
        "items": [
          "Data Science : 4 months, covering Python, statistics and machine learning.",
          "Machine Learning and AI : 3 months.",
          "Genetic Engineering or Nanotechnology : 3 months each, for those staying close to science."
        ]
      },
      {
        "type": "list",
        "items": [
          "Digital Marketing : SEO, content, social media and paid ads.",
          "Human Resource Management : talent acquisition, HR strategy and performance management.",
          "Python : a gentle, practical first programming language if you want to try tech."
        ]
      },
      {
        "type": "h2",
        "text": "After B.Tech or BCA"
      },
      {
        "type": "p",
        "text": "Engineering and computer graduates usually need depth in one in demand area rather than another broad degree."
      },
      {
        "type": "list",
        "items": [
          "Full Stack Web Development : 6 months.",
          "AWS : 3 months of cloud fundamentals.",
          "Cyber Security and Ethical Hacking : 3 months.",
          "VLSI or Embedded Systems for electronics graduates.",
          "For a university backed credential, see the advanced diploma programs , such as Cloud Computing and DevOps."
        ]
      },
      {
        "type": "h2",
        "text": "What employers look for after graduation"
      },
      {
        "type": "p",
        "text": "Across all four backgrounds, recruiters screening fresh graduates tend to look for the same three things:"
      },
      {
        "type": "p",
        "text": "A short course gives you all three in a few months. That is why many graduates take one in the gap between finishing their degree and starting their first job, or in their first year at work."
      },
      {
        "type": "h2",
        "text": "A note on timing"
      },
      {
        "type": "p",
        "text": "The best time to add a skill is often the months right after your final exams, before job applications pick up. You have time, the material is fresh and you can list the course and its projects on your CV from day one of your job search. Working graduates can do the same in the evenings, because all classes are live and online with a year of recordings."
      },
      {
        "type": "h2",
        "text": "Quick reference"
      },
      {
        "type": "p",
        "text": "Every short course includes live mentor led classes, LMS access for a year, 2 group and 2 individual projects, three industry verified certificates and placement support."
      },
      {
        "type": "h2",
        "text": "Still deciding?"
      },
      {
        "type": "p",
        "text": "Background is a starting point, not a rule. Plenty of B.Com graduates become developers and plenty of engineers move into marketing. Try the AI career advisor for a quick suggestion, or read how to choose the right course for your career."
      },
      {
        "type": "p",
        "text": "If you would like to see how a class actually runs before deciding, book a free demo class. You meet a mentor, see the learning portal and can ask anything. When you are ready, our page on how admissions work walks you through the steps."
      },
      {
        "type": "p",
        "text": "4 Months · from ₹6,999 · free demo class"
      }
    ]
  },
  {
    "slug": "online-technical-courses-from-anywhere",
    "title": "Online technical courses you can take from anywhere",
    "summary": "Live, mentor led online technical courses from Learners Track in data science, AI, full stack, cloud and more, 3 to 6 months, with LMS access and…",
    "category": "anywhere Online learning",
    "track": "Career Guides",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "Not everyone can move cities or pause work to learn a new skill. Learners Track runs short, live, mentor led online courses that you can take from anywhere in India, or abroad, with a certificate at the end."
      },
      {
        "type": "h2",
        "text": "How the online courses work"
      },
      {
        "type": "list",
        "items": [
          "Live classes with a mentor , not just recordings, so you can ask questions as you learn.",
          "LMS access for one year , including recordings and study material.",
          "Capstone projects you can show employers.",
          "Industry verified certificates on completion."
        ]
      },
      {
        "type": "h2",
        "text": "Popular online courses"
      },
      {
        "type": "p",
        "text": "See the full list of programs for all tracks, including front end, back end, Java, machine learning, embedded systems and more."
      },
      {
        "type": "p",
        "text": "Not sure where to start? Try the AI career advisor for an instant suggestion, or book a free demo class to meet a mentor first."
      },
      {
        "type": "p",
        "text": "4 Months · from ₹6,999 · free demo class"
      }
    ]
  },
  {
    "slug": "short-term-certificate-courses-online-list",
    "title": "Short term certificate courses online: the full list by track",
    "summary": "Short term certificate courses online from Learners Track: every 3 to 6 month course by track, with duration, live hours and fees in one list.",
    "category": "track Online learning",
    "track": "Career Guides",
    "date": "28 November 2026",
    "readTime": "3 min read",
    "blocks": [
      {
        "type": "p",
        "text": "If you want a recognised skill without committing years, a short certificate course is the most practical route. Learners Track runs 22 live, online certificate courses across six tracks, each lasting 3 to 6 months. Here is the complete list, with durations and fees, so you can compare everything in one place."
      },
      {
        "type": "p",
        "text": "Every course on this page includes the same core package:"
      },
      {
        "type": "list",
        "items": [
          "Live, mentor led online classes, so you can learn from anywhere",
          "LMS access for a full year, with recordings and study material",
          "2 group projects and 2 individual projects",
          "Three industry verified certificates",
          "Placement support and a free demo class before you enrol"
        ]
      },
      {
        "type": "p",
        "text": "Fees are shown for both formats: Smart Learning and Advance Learning."
      },
      {
        "type": "h2",
        "text": "Data and AI"
      },
      {
        "type": "p",
        "text": "For analysing data, building models and using AI tools well."
      },
      {
        "type": "h2",
        "text": "Development"
      },
      {
        "type": "p",
        "text": "For building websites, applications and software."
      },
      {
        "type": "h2",
        "text": "Engineering"
      },
      {
        "type": "p",
        "text": "For hardware, electronics, cloud infrastructure and design."
      },
      {
        "type": "h2",
        "text": "Business"
      },
      {
        "type": "p",
        "text": "For marketing, finance and people roles."
      },
      {
        "type": "h2",
        "text": "Science"
      },
      {
        "type": "p",
        "text": "For students who want to stay close to science and research."
      },
      {
        "type": "h2",
        "text": "How to pick from this list"
      },
      {
        "type": "p",
        "text": "Not sure which track suits you? Read how to choose the right course for your career or try the AI career advisor."
      },
      {
        "type": "h2",
        "text": "Want something longer?"
      },
      {
        "type": "p",
        "text": "If you want a university backed credential, the advanced diploma programs with Manipur International University run 6 to 12 months, from ₹47,000 to ₹80,000. If you have just finished class 12, the three year B.Voc degrees carry a program fee of ₹1,80,000. See advanced diploma or B.Voc degree to compare."
      },
      {
        "type": "p",
        "text": "If you would like to see how a class actually runs before deciding, book a free demo class. You meet a mentor, see the learning portal and can ask anything. When you are ready, our page on how admissions work walks you through the steps."
      },
      {
        "type": "p",
        "text": "6 Months · from ₹7,999 · free demo class"
      }
    ]
  }
];
