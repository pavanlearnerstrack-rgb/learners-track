export interface DiplomaModule {
  number: string;
  title: string;
  topics: string[];
}

export interface DiplomaProgram {
  slug: string;
  name: string;
  kind: "diploma";
  track: "Development" | "Data & AI" | "Engineering" | "Security" | "Business" | "Science";
  duration: string;
  mode: string;
  fee: string;
  feeNumber: number | null;
  image: string;
  awardedBy: string;
  eligibility: string;
  tools: string[];
  outcomes: string[];
  curriculum: DiplomaModule[];
  careerRoles: string[];
  faq: { q: string; a: string }[];
  reviewed: boolean;
}

export const advancedDiplomas: DiplomaProgram[] = [
  {
    "slug": "advanced-diploma-data-analytics",
    "name": "Advanced Diploma in Data Analytics",
    "kind": "diploma",
    "track": "Data & AI",
    "duration": "12 months",
    "mode": "Live online or hybrid",
    "fee": "₹75,000",
    "feeNumber": 75000,
    "image": "/img/diplomas/advanced-diploma-data-analytics.webp",
    "awardedBy": "Manipur International University",
    "eligibility": "Graduate in any discipline (preferably Science, Commerce, Engineering, BCA/IT) or 12th pass with relevant experience; no coding background required.",
    "tools": [
      "Excel (Power Query, Copilot)",
      "MySQL",
      "PostgreSQL",
      "Python",
      "Jupyter",
      "Git/GitHub",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Plotly",
      "scikit-learn",
      "Power BI",
      "Tableau",
      "PySpark",
      "dbt",
      "Claude",
      "ChatGPT"
    ],
    "outcomes": [
      "Collect, clean, model and validate data from multiple sources",
      "Write production quality SQL and Python for analysis and automation",
      "Apply statistics and introductory machine learning to business problems",
      "Build interactive dashboards in Power BI and Tableau",
      "Use Generative AI tools responsibly to speed up analysis, coding and reporting",
      "Work with cloud data platforms and basic data pipelines",
      "Communicate insights to non technical stakeholders and apply data ethics and privacy principles"
    ],
    "curriculum": [
      {
        "number": "01",
        "title": "Month 1: Data Literacy and Excel for Analytics",
        "topics": [
          "Data lifecycle, types of analytics (descriptive, diagnostic, predictive, prescriptive), analyst roles",
          "Excel: formulas, lookups (XLOOKUP, INDEX-MATCH), dynamic arrays, PivotTables, Power Query, charts",
          "Data cleaning and validation techniques",
          "Intro to GenAI in Excel (Copilot, formula generation, prompt basics)",
          "Lab: Clean and analyze a retail sales dataset · Assessment: Excel practical test"
        ]
      },
      {
        "number": "02",
        "title": "Month 2: SQL and Relational Databases",
        "topics": [
          "RDBMS concepts, ER modelling, normalization",
          "SELECT, filtering, joins, GROUP BY, subqueries, CTEs",
          "Window functions, ranking, running totals, date functions",
          "Query optimization, indexes, views · Platform: MySQL / PostgreSQL",
          "Lab: 50+ business query problems; ecommerce database analysis · Assessment: Timed SQL assessment"
        ]
      },
      {
        "number": "03",
        "title": "Month 3: Statistics for Data Analytics",
        "topics": [
          "Descriptive statistics, distributions, sampling",
          "Probability, conditional probability, Bayes basics",
          "Hypothesis testing, confidence intervals, t test, chi square, ANOVA",
          "Correlation, regression basics, A/B testing",
          "Lab: Statistical analysis in Excel and Python · Term 1 review: Mini project, SQL + Excel business report"
        ]
      },
      {
        "number": "04",
        "title": "Month 4: Python for Data Analysis",
        "topics": [
          "Python fundamentals: data structures, functions, file handling, OOP basics",
          "NumPy, Pandas (cleaning, merging, groupby, time series)",
          "Working with APIs, JSON, web data; connecting Python to SQL",
          "Jupyter, Git and GitHub basics",
          "Lab: End to-end data cleaning pipeline"
        ]
      },
      {
        "number": "05",
        "title": "Month 5: Data Visualization and Storytelling",
        "topics": [
          "Visual design principles, chart selection, color and accessibility",
          "Matplotlib, Seaborn, Plotly",
          "Exploratory Data Analysis (EDA) framework",
          "Data storytelling, executive summaries, presenting to stakeholders",
          "Lab: EDA report with narrative on a real public dataset"
        ]
      },
      {
        "number": "06",
        "title": "Month 6: Business Intelligence: Power BI and Tableau",
        "topics": [
          "Power BI: Power Query, data modelling (star schema), DAX, measures, row level security, Power BI Service",
          "Tableau: calculated fields, LOD expressions, parameters, dashboard actions",
          "KPI design and dashboard best practices",
          "AI features in BI (Copilot / Q&A / natural language insights)",
          "Prep for: Microsoft PL-300 (Power BI Data Analyst) · Term 2 review: Dashboard project with stakeholder presentation"
        ]
      },
      {
        "number": "07",
        "title": "Month 7: Machine Learning for Analysts",
        "topics": [
          "Supervised learning: linear/logistic regression, decision trees, random forest, gradient boosting",
          "Unsupervised learning: clustering, PCA",
          "Feature engineering, model evaluation (RMSE, precision, recall, ROC AUC), cross validation",
          "scikit-learn; basics of model explainability",
          "Lab: Churn prediction and customer segmentation"
        ]
      },
      {
        "number": "08",
        "title": "Month 8: Generative AI for Data Analytics",
        "topics": [
          "LLM fundamentals, prompt engineering, structured prompting",
          "Natural language-to SQL, AI-assisted Python and debugging",
          "AI for data cleaning, summarization, report drafting, insight generation",
          "Using LLM APIs for text analytics (classification, sentiment, extraction)",
          "Intro to RAG and AI agents for analytics workflows",
          "Responsible AI: hallucination checks, validation, bias, privacy, IP",
          "Lab: Build an AI-assisted analytics assistant over a company dataset"
        ]
      },
      {
        "number": "09",
        "title": "Month 9: Cloud, Big Data and Data Engineering Basics",
        "topics": [
          "Data warehousing concepts, ETL/ELT, dimensional modelling",
          "Cloud platforms (choose one track: Azure, AWS or GCP): storage, warehouse (BigQuery/Redshift/Synapse), basic pipelines",
          "Intro to Spark/PySpark, dbt concepts, workflow orchestration overview",
          "Data quality, governance, lineage",
          "Lab: Build a small ELT pipeline feeding a dashboard · Term 3 review: Technical viva and ML + GenAI mini project"
        ]
      },
      {
        "number": "10",
        "title": "Month 10: Domain Analytics and Specialization (choose 1 track)",
        "topics": [
          "Marketing and Customer Analytics (funnel, cohort, CLV, attribution)",
          "Finance and Risk Analytics (fraud, credit scoring, forecasting)",
          "Healthcare Analytics (patient flow, outcomes, compliance)",
          "Supply Chain and Operations Analytics (demand forecasting, inventory)",
          "HR / People Analytics (attrition, workforce planning)",
          "Common to all: time series forecasting, product and business metrics, experimentation"
        ]
      },
      {
        "number": "11",
        "title": "Month 11: Capstone Project",
        "topics": [
          "Problem definition with an industry or simulated client",
          "Data acquisition, cleaning, SQL/Python analysis, ML where relevant",
          "Dashboard + GenAI assisted insight layer",
          "Weekly mentor reviews, documentation on GitHub",
          "Optional: internship or industry partner project"
        ]
      },
      {
        "number": "12",
        "title": "Month 12: Career Readiness and Final Evaluation",
        "topics": [
          "Capstone presentation and viva before an industry panel",
          "Portfolio building (GitHub, Tableau Public, Power BI report, case studies)",
          "Resume, LinkedIn, mock technical and HR interviews, SQL and case study drills",
          "Data ethics, privacy law (DPDP Act 2023 for India, GDPR overview)",
          "Placement support, certification exam prep"
        ]
      }
    ],
    "careerRoles": [
      "Data Analyst",
      "BI Analyst",
      "Analytics Engineer (junior)",
      "AI-assisted Analyst"
    ],
    "faq": [
      {
        "q": "Who offers these advanced diplomas?",
        "a": "They are offered with Manipur International University (MIU), a UGC recognised university, through Learners Track. Each program page lists its duration and program fee."
      },
      {
        "q": "How long do the advanced diploma programs take?",
        "a": "Between 6 and 12 months, depending on the program. The exact duration is shown on each program page."
      },
      {
        "q": "How much do the advanced diplomas cost?",
        "a": "Program fees range from ₹47,000 to ₹80,000 depending on the program. The exact fee is shown on each program page."
      },
      {
        "q": "How do I enrol?",
        "a": "Book a free demo class or send an enquiry from the program page. A counsellor calls you back with eligibility, intake dates and the next steps."
      }
    ],
    "reviewed": false
  },
  {
    "slug": "advanced-diploma-web-technologies",
    "name": "Advanced Diploma in Web Technologies",
    "kind": "diploma",
    "track": "Development",
    "duration": "9 months",
    "mode": "Live online or hybrid",
    "fee": "₹72,000",
    "feeNumber": 72000,
    "image": "/img/diplomas/advanced-diploma-web-technologies.webp",
    "awardedBy": "Manipur International University",
    "eligibility": "12th pass or graduate in any discipline; no coding background required.",
    "tools": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "PostgreSQL",
      "MongoDB",
      "Prisma",
      "Jest/Vitest",
      "Playwright",
      "Git/GitHub",
      "Docker",
      "GitHub Actions",
      "Vercel"
    ],
    "outcomes": [
      "Build responsive, accessible websites using semantic HTML5, CSS3 and modern JavaScript",
      "Develop component based front ends with TypeScript, React and Next.js",
      "Design and secure REST APIs and back ends with Node.js, Express, SQL and NoSQL databases",
      "Implement authentication, authorization and follow OWASP security practices",
      "Use AI coding assistants and LLM APIs productively, and review AI-generated code critically",
      "Test, containerize, deploy and monitor applications using Git, CI/CD and cloud platforms",
      "Work in Agile teams and present a complete, deployed full stack product"
    ],
    "curriculum": [
      {
        "number": "01",
        "title": "Month 1: Web Fundamentals, HTML and CSS",
        "topics": [
          "How the web works: browsers, HTTP/HTTPS, DNS, client server model, developer tools",
          "Git and GitHub workflow, VS Code, terminal basics",
          "HTML5: semantic markup, forms, media, SEO basics, accessibility (WCAG, ARIA)",
          "CSS3: box model, Flexbox, Grid, responsive design, variables, animations; Sass and Tailwind CSS intro",
          "Lab: Responsive multi page business website · Assessment: HTML/CSS practical"
        ]
      },
      {
        "number": "02",
        "title": "Month 2: JavaScript",
        "topics": [
          "ES6+ syntax, functions, arrays and objects, closures, modules",
          "DOM manipulation, events, forms and validation",
          "Asynchronous JavaScript: callbacks, promises, async/await, Fetch API, JSON",
          "Tooling: npm, Vite, ESLint, Prettier, browser storage",
          "Lab: Interactive apps (to do, weather, quiz) using public APIs · Assessment: JavaScript practical test"
        ]
      },
      {
        "number": "03",
        "title": "Month 3: TypeScript, UI Design and Web Performance",
        "topics": [
          "TypeScript: types, interfaces, generics, type safe API handling",
          "UI/UX basics, Figma to-code, design systems, component libraries (shadcn/ui or similar)",
          "Web performance: Core Web Vitals, image optimization, lazy loading",
          "Accessibility testing and cross browser compatibility",
          "Term 1 project: Personal portfolio and a TypeScript front end application"
        ]
      },
      {
        "number": "04",
        "title": "Month 4: React",
        "topics": [
          "Components, props, JSX, hooks (useState, useEffect, useContext, custom hooks)",
          "State management (Context, Redux Toolkit or Zustand), data fetching (React Query)",
          "Routing, forms, error handling, component patterns",
          "Introduction to unit testing of components",
          "Lab: Single page application with routing and global state"
        ]
      },
      {
        "number": "05",
        "title": "Month 5: Next.js and Full Stack Rendering",
        "topics": [
          "Next.js App Router, layouts, dynamic routes, server and client components",
          "SSR, SSG, ISR and caching strategies; server actions and route handlers",
          "SEO, metadata, image and font optimization",
          "Tailwind CSS at scale; authentication UI",
          "Lab: Production style Next.js application with TypeScript"
        ]
      },
      {
        "number": "06",
        "title": "Month 6: Back End, Databases and Security",
        "topics": [
          "Node.js and Express: routing, middleware, REST API design, validation",
          "SQL with PostgreSQL (schema design, joins, indexes) and MongoDB; ORM (Prisma or similar)",
          "Authentication and authorization: sessions, JWT, OAuth, role based access",
          "Security: OWASP Top 10, CORS, rate limiting, secrets management",
          "File uploads, email, payments integration overview; API documentation (OpenAPI)",
          "Term 2 project: Full stack ecommerce or booking application"
        ]
      },
      {
        "number": "07",
        "title": "Month 7: AI-Assisted Development and AI Integration",
        "topics": [
          "Working with AI coding assistants: prompting, refactoring, debugging, generating tests",
          "Reviewing, auditing and securing AI-generated code; licensing and IP considerations",
          "Integrating LLM APIs: streaming chat interfaces, structured outputs, function/tool calling",
          "Introduction to RAG with a vector store; AI features in web apps (search, summarization, assistants)",
          "Responsible AI: privacy, prompt injection, cost and rate management",
          "Lab: AI-powered feature added to the Term 2 application"
        ]
      },
      {
        "number": "08",
        "title": "Month 8: Testing, DevOps and Deployment",
        "topics": [
          "Testing: Jest/Vitest, React Testing Library, API testing, end to-end with Playwright",
          "Docker basics, environment management, CI/CD with GitHub Actions",
          "Deployment: Vercel and a cloud platform (AWS, Azure or GCP basics), domains, SSL, CDN",
          "Monitoring, logging, error tracking; SEO and analytics",
          "Agile and Scrum, code review practices, team collaboration on GitHub",
          "Lab: Fully tested app with automated pipeline and live deployment"
        ]
      },
      {
        "number": "09",
        "title": "Month 9: Capstone Project and Career Readiness",
        "topics": [
          "Team capstone: plan, design, build, test and deploy a full stack product (AI feature encouraged)",
          "Weekly sprint reviews and mentor code reviews; documentation and README standards",
          "Portfolio, GitHub profile, resume and LinkedIn; mock technical and HR interviews; DSA and JavaScript interview practice",
          "Final demo and viva before an industry panel; placement support",
          "Optional: freelancing basics and entrepreneurship for web projects"
        ]
      }
    ],
    "careerRoles": [
      "Full Stack Web Developer (junior)",
      "Front-End Web Developer (junior)",
      "Back-End Web Developer (junior)"
    ],
    "faq": [
      {
        "q": "Who offers these advanced diplomas?",
        "a": "They are offered with Manipur International University (MIU), a UGC recognised university, through Learners Track. Each program page lists its duration and program fee."
      },
      {
        "q": "How long do the advanced diploma programs take?",
        "a": "Between 6 and 12 months, depending on the program. The exact duration is shown on each program page."
      },
      {
        "q": "How much do the advanced diplomas cost?",
        "a": "Program fees range from ₹47,000 to ₹80,000 depending on the program. The exact fee is shown on each program page."
      },
      {
        "q": "How do I enrol?",
        "a": "Book a free demo class or send an enquiry from the program page. A counsellor calls you back with eligibility, intake dates and the next steps."
      }
    ],
    "reviewed": false
  },
  {
    "slug": "banking-financial-services-insurance-bfsi",
    "name": "Banking, Financial Services and Insurance (BFSI)",
    "kind": "diploma",
    "track": "Business",
    "duration": "12 months",
    "mode": "Live online or hybrid",
    "fee": "₹65,000",
    "feeNumber": 65000,
    "image": "/img/diplomas/banking-financial-services-insurance-bfsi.webp",
    "awardedBy": "Manipur International University",
    "eligibility": "12th pass (Commerce preferred) or graduate in any discipline; no prior finance background required.",
    "tools": [
      "Core Banking Solutions (CBS) simulator",
      "Policy-administration simulator",
      "Loan origination system",
      "Excel",
      "SQL",
      "Power BI",
      "UPI and payment gateways",
      "Credit bureau reports",
      "KYC/AML case work",
      "Generative AI assistants"
    ],
    "outcomes": [
      "Explain the structure of the Indian financial system and the roles of RBI, SEBI, IRDAI, PFRDA and other regulators",
      "Perform core retail banking, deposit, payment and loan processing operations",
      "Appraise retail and MSME credit and understand NPA management and recovery",
      "Explain, sell and service life, health and general insurance products, including underwriting and claims",
      "Analyze mutual funds, capital market products and basic wealth management plans",
      "Apply KYC, AML, fraud prevention, cyber security and data privacy requirements",
      "Use digital banking, payments, fintech platforms, analytics and AI tools in BFSI workflows",
      "Communicate professionally with customers and demonstrate ethical, compliant selling"
    ],
    "curriculum": [
      {
        "number": "01",
        "title": "Month 1: Indian Financial System and Business Foundations",
        "topics": [
          "Structure of the Indian financial system: money, capital and forex markets; banks, NBFCs, insurers, intermediaries",
          "Regulators: RBI, SEBI, IRDAI, PFRDA; overview of the Banking Regulation Act 1949",
          "Basic accounting, financial statements, time value of money, interest calculations",
          "Excel for finance and business communication essentials",
          "Assessment: Foundation test and Excel practical"
        ]
      },
      {
        "number": "02",
        "title": "Month 2: Retail Banking Operations",
        "topics": [
          "Deposit products: savings, current, fixed and recurring deposits; account opening and customer onboarding",
          "KYC process, nomination, account servicing, cheques, clearing and settlement",
          "Payment systems: NEFT, RTGS, IMPS, UPI, cards, ATMs, mobile and internet banking",
          "Core Banking Solutions (CBS) hands on simulation; branch operations, cash and customer service",
          "Lab: CBS simulation: account opening to transaction processing"
        ]
      },
      {
        "number": "03",
        "title": "Month 3: Lending and Credit Management",
        "topics": [
          "Retail loans: home, auto, personal, education; credit cards; gold and loan against property",
          "MSME and corporate lending basics; working capital; priority sector lending",
          "Credit appraisal, credit bureaus and scores, documentation, security and collateral",
          "NPAs, asset classification, recovery mechanisms, SARFAESI, IBC overview; microfinance",
          "Term 1 project: Loan appraisal case study on a retail and an MSME borrower"
        ]
      },
      {
        "number": "04",
        "title": "Month 4: Life Insurance",
        "topics": [
          "Principles of insurance; risk and uncertainty; insurer and intermediary roles",
          "Life products: term, endowment, whole life, ULIPs, annuities and pensions; riders",
          "Underwriting, premium computation, policy servicing, claims and settlement",
          "Regulatory framework (IRDAI), policyholder protection and grievance redressal",
          "Lab: Needs analysis and product recommendation for customer personas"
        ]
      },
      {
        "number": "05",
        "title": "Month 5: General and Health Insurance",
        "topics": [
          "Motor, fire, marine, property, liability and travel insurance",
          "Health insurance: indemnity and benefit plans, TPAs, cashless process, claims",
          "Underwriting, reinsurance basics, claims investigation and fraud",
          "Bancassurance, insurance distribution channels, digital and embedded insurance, insurtech",
          "Term assessment: Insurance case study exam; preparation for insurance agent/intermediary certification"
        ]
      },
      {
        "number": "06",
        "title": "Month 6: Capital Markets, Mutual Funds and Wealth Management",
        "topics": [
          "Equity and debt markets, stock exchanges, depositories, trading and settlement",
          "Mutual funds: types, NAV, expense ratio, SIP/SWP/STP, risk return and scheme comparison",
          "Financial planning: goal based investing, retirement, tax planning basics, asset allocation",
          "Alternative investments overview; investor protection and ethical selling, suitability",
          "Term 2 project: Build a financial plan and mutual fund portfolio for a client persona; prepare for NISM / AMFI mutual fund distributor certification"
        ]
      },
      {
        "number": "07",
        "title": "Month 7: Digital Banking and Fintech",
        "topics": [
          "Digital banking ecosystem, UPI and India Stack, open banking and account aggregators",
          "Digital lending models and regulatory expectations, buy now-pay later, neo banks, embedded finance",
          "Digital payments infrastructure, card networks, payment gateways and payment aggregators",
          "Blockchain, tokenization and central bank digital currency (e rupee): concepts and use cases",
          "Lab: Map the customer journey of a digital lending or payments product"
        ]
      },
      {
        "number": "08",
        "title": "Month 8: Risk Management, KYC/AML and Compliance",
        "topics": [
          "Credit, market, liquidity and operational risk; introduction to Basel norms",
          "KYC and AML framework: customer due diligence, suspicious transaction reporting, red flag identification",
          "Fraud types in banking and insurance; cyber security, phishing and social engineering",
          "Data protection and privacy (DPDP Act 2023), grievance redressal, ombudsman schemes, RegTech",
          "Role of the compliance officer; internal audit and regulatory reporting",
          "Lab: Investigate transactions for AML red flags and prepare a compliance report"
        ]
      },
      {
        "number": "09",
        "title": "Month 9: Data Analytics and AI in BFSI",
        "topics": [
          "Excel, SQL and Power BI for BFSI dashboards and reporting",
          "Credit scoring, customer segmentation, churn and fraud detection (concepts and case studies)",
          "Generative AI in BFSI: customer service, document processing, claims automation, compliance support",
          "Explainable AI, model risk, bias and responsible use of AI; RPA and no code workflow tools",
          "Term 3 project: BFSI KPI dashboard plus an AI-use-case proposal"
        ]
      },
      {
        "number": "10",
        "title": "Month 10: Specialization (choose 1 track)",
        "topics": [
          "Banking Operations and Credit: advanced credit analysis, trade finance, treasury basics, recovery",
          "Insurance: underwriting, claims management, actuarial basics, health insurance operations",
          "Wealth and Capital Markets: portfolio management, derivatives basics, financial planning tools",
          "Fintech and Compliance: payment operations, KYC/AML operations, product operations, RegTech",
          "Each track includes a case based workshop with industry practitioners"
        ]
      },
      {
        "number": "11",
        "title": "Month 11: Internship and Capstone Project",
        "topics": [
          "4 6 week internship or live project with a bank, NBFC, insurer, brokerage or fintech (or an industry mentored simulation)",
          "Capstone: process improvement, credit/insurance product study, compliance audit or fintech product proposal",
          "Weekly mentor reviews; written report and presentation"
        ]
      },
      {
        "number": "12",
        "title": "Month 12: Career Readiness and Final Evaluation",
        "topics": [
          "Sales and relationship skills, communication, grooming and customer handling role plays",
          "Resume, LinkedIn, group discussion and mock interviews; aptitude and banking exam practice",
          "Certification preparation and exams (see section 6)",
          "Capstone viva and final evaluation; placement support"
        ]
      }
    ],
    "careerRoles": [
      "Retail banking operations",
      "NBFC and lending operations",
      "Insurance sales and servicing",
      "Wealth and mutual fund distribution",
      "KYC/AML and fintech operations"
    ],
    "faq": [
      {
        "q": "Who offers these advanced diplomas?",
        "a": "They are offered with Manipur International University (MIU), a UGC recognised university, through Learners Track. Each program page lists its duration and program fee."
      },
      {
        "q": "How long do the advanced diploma programs take?",
        "a": "Between 6 and 12 months, depending on the program. The exact duration is shown on each program page."
      },
      {
        "q": "How much do the advanced diplomas cost?",
        "a": "Program fees range from ₹47,000 to ₹80,000 depending on the program. The exact fee is shown on each program page."
      },
      {
        "q": "How do I enrol?",
        "a": "Book a free demo class or send an enquiry from the program page. A counsellor calls you back with eligibility, intake dates and the next steps."
      }
    ],
    "reviewed": false
  },
  {
    "slug": "advanced-diploma-iot-programming-big-data",
    "name": "Advanced Diploma in IoT Programming and Big Data for Professionals",
    "kind": "diploma",
    "track": "Engineering",
    "duration": "12 months",
    "mode": "Live online on weekends and evenings, or hybrid",
    "fee": "₹79,000",
    "feeNumber": 79000,
    "image": "/img/diplomas/advanced-diploma-iot-programming-big-data.webp",
    "awardedBy": "Manipur International University",
    "eligibility": "Working professionals with a bachelor's degree (engineering, IT, science, BCA/MCA) or diploma with 2+ years of experience; basic programming exposure helpful, bridge module provided in Month 1.",
    "tools": [
      "ESP32 / Arduino-class boards",
      "Raspberry Pi",
      "C/C++",
      "MicroPython",
      "Python",
      "SQL",
      "MQTT",
      "LoRaWAN",
      "Node-RED",
      "AWS IoT Core or Azure IoT Hub",
      "ThingsBoard",
      "Spark/PySpark",
      "Kafka",
      "Airflow",
      "MongoDB",
      "InfluxDB or TimescaleDB",
      "TensorFlow Lite or Edge Impulse",
      "Grafana"
    ],
    "outcomes": [
      "Program microcontrollers and single board computers and interface sensors and actuators (C/C++, MicroPython, Python)",
      "Select and implement IoT connectivity and protocols (MQTT, CoAP, HTTP, BLE, LoRaWAN, NB IoT, 5G) and edge gateways",
      "Connect, manage and update devices on cloud IoT platforms (AWS IoT, Azure IoT or open source options)",
      "Design data lakes, time series stores and batch pipelines using Spark and modern data engineering tools",
      "Build real time streaming pipelines with Kafka and Spark Structured Streaming or Flink",
      "Apply machine learning, anomaly detection and Edge AI to sensor data; visualize results on dashboards",
      "Implement device, network and data security, and address privacy and governance requirements",
      "Deploy and operate IoT and data solutions using containers, CI/CD, OTA updates and monitoring"
    ],
    "curriculum": [
      {
        "number": "01",
        "title": "Month 1: IoT Foundations, Electronics and Programming Bridge",
        "topics": [
          "IoT architecture (three layer and five layer models), use cases, ecosystem and market trends",
          "Electronics essentials: sensors, actuators, power, voltage and current, breadboarding, reading datasheets",
          "Programming bridge: Python and C/C++ basics for embedded work; Linux command line; Git",
          "Hardware kit: ESP32 / Arduino class board with sensors",
          "Lab: Read sensors and control actuators; serial output"
        ]
      },
      {
        "number": "02",
        "title": "Month 2: Embedded Programming and Single Board Computers",
        "topics": [
          "Microcontroller programming (C/C++ and MicroPython): GPIO, ADC, PWM, timers, interrupts",
          "Communication buses: UART, I2C, SPI",
          "RTOS concepts with FreeRTOS; power management and low power design",
          "Raspberry Pi (or equivalent): Linux, Python, GPIO, camera and sensor interfacing",
          "Assessment: Embedded programming practical"
        ]
      },
      {
        "number": "03",
        "title": "Month 3: Connectivity, Protocols and Gateways",
        "topics": [
          "Wi Fi, Bluetooth Low Energy, Zigbee; LPWAN: LoRaWAN, NB IoT; role of 5G in IoT",
          "Messaging protocols: MQTT (QoS, retained messages, TLS), CoAP, HTTP/REST",
          "Edge gateways, Node RED flows, local dashboards and protocol translation",
          "Term 1 project: Sensor node to gateway to MQTT broker with a local dashboard"
        ]
      },
      {
        "number": "04",
        "title": "Month 4: Cloud IoT Platforms",
        "topics": [
          "AWS IoT Core / Azure IoT Hub (choose one primary track) and ThingsBoard as an open source option",
          "Device identity, certificates and provisioning, device twins/shadows, rules and routing",
          "Telemetry ingestion to storage and databases; OTA firmware updates; device fleet management",
          "Digital twin concepts; REST APIs and real time dashboards",
          "Lab: Connect a device to the cloud, store telemetry and build a live dashboard"
        ]
      },
      {
        "number": "05",
        "title": "Month 5: Big Data Foundations and Data Storage",
        "topics": [
          "Big data concepts (volume, velocity, variety), data engineering lifecycle",
          "SQL and NoSQL (MongoDB, Cassandra overview); time series databases (InfluxDB, TimescaleDB)",
          "Distributed storage: HDFS and cloud object storage; data lake and lakehouse architectures (Delta Lake / Apache Iceberg concepts)",
          "Data modelling for IoT telemetry; Python with Pandas for data preparation",
          "Lab: Design a storage layer for multi device telemetry"
        ]
      },
      {
        "number": "06",
        "title": "Month 6: Batch Processing with Spark",
        "topics": [
          "Hadoop ecosystem overview; Apache Spark architecture, RDDs and DataFrames, PySpark and Spark SQL",
          "ETL/ELT pipelines, data quality and partitioning; file formats (Parquet, Avro)",
          "Workflow orchestration with Apache Airflow",
          "Cloud data platform options (managed Spark, warehouse services)",
          "Term 2 project: Batch pipeline from IoT telemetry in a data lake to an analytics dashboard"
        ]
      },
      {
        "number": "07",
        "title": "Month 7: Streaming Data Pipelines",
        "topics": [
          "Apache Kafka: topics, partitions, producers, consumers, Kafka Connect, schema registry",
          "Spark Structured Streaming and Apache Flink: windowing, watermarks, stateful processing, exactly once concepts",
          "Real time alerts and complex event processing; choosing latency and throughput trade offs",
          "Lab: Kafka based streaming pipeline with real time aggregation and alerts"
        ]
      },
      {
        "number": "08",
        "title": "Month 8: Analytics, Machine Learning and Edge AI",
        "topics": [
          "Time series analysis and forecasting; anomaly detection; predictive maintenance",
          "Machine learning with scikit-learn and introduction to deep learning for sensor data",
          "Edge AI and TinyML: model optimization and quantization, deploying inference on microcontrollers and edge devices",
          "Generative AI for IoT analytics: natural language querying of telemetry, report generation, AI-assisted coding",
          "Visualization: Grafana, Power BI",
          "Lab: Predictive maintenance model with edge inference and cloud monitoring"
        ]
      },
      {
        "number": "09",
        "title": "Month 9: IoT Security, Governance and Operations",
        "topics": [
          "Threats and attack surface: device, network, cloud; secure boot, firmware signing, PKI and certificates",
          "Secure communication (TLS, mutual authentication), access control, secrets management; overview of IEC 62443 and related standards",
          "Privacy and data governance, including the DPDP Act 2023; data retention, lineage and consent",
          "Containers (Docker), Kubernetes overview, CI/CD, observability and monitoring, cost optimization",
          "Term 3 project: Secure, monitored end to-end IoT streaming and analytics solution"
        ]
      },
      {
        "number": "10",
        "title": "Month 10: Industry Specialization (choose 1 track)",
        "topics": [
          "Industrial IoT and Industry 4.0: PLC and SCADA integration, OPC UA, predictive maintenance",
          "Smart Cities and Energy: smart metering, utilities, EV charging, building management",
          "Healthcare and Wearables: biomedical sensing, data privacy, regulatory considerations",
          "Agriculture, Logistics and Supply Chain: asset tracking, cold chain, precision agriculture",
          "Each track includes a case based workshop with industry practitioners"
        ]
      },
      {
        "number": "11",
        "title": "Month 11: Capstone Project",
        "topics": [
          "Problem definition with an industry partner or from the learner's own workplace",
          "Build a complete system: devices, connectivity, cloud, data pipeline, analytics and dashboard",
          "Weekly mentor reviews; documentation, test plan and cost estimate"
        ]
      },
      {
        "number": "12",
        "title": "Month 12: Solution Architecture and Career Readiness",
        "topics": [
          "Reference architectures, build vs-buy, vendor selection, total cost of ownership, scalability and reliability",
          "Capstone presentation and viva before an industry panel",
          "Portfolio and GitHub, resume and LinkedIn, interview preparation; role transition planning for working professionals",
          "Certification preparation (see section 6); placement and internal promotion support"
        ]
      }
    ],
    "careerRoles": [
      "IoT Developer",
      "IoT Solutions Engineer",
      "Data Engineer (IoT/streaming)",
      "Industrial IoT Analyst"
    ],
    "faq": [
      {
        "q": "Who offers these advanced diplomas?",
        "a": "They are offered with Manipur International University (MIU), a UGC recognised university, through Learners Track. Each program page lists its duration and program fee."
      },
      {
        "q": "How long do the advanced diploma programs take?",
        "a": "Between 6 and 12 months, depending on the program. The exact duration is shown on each program page."
      },
      {
        "q": "How much do the advanced diplomas cost?",
        "a": "Program fees range from ₹47,000 to ₹80,000 depending on the program. The exact fee is shown on each program page."
      },
      {
        "q": "How do I enrol?",
        "a": "Book a free demo class or send an enquiry from the program page. A counsellor calls you back with eligibility, intake dates and the next steps."
      }
    ],
    "reviewed": false
  },
  {
    "slug": "advanced-diploma-ecommerce-digital-marketing",
    "name": "Advanced Diploma in E-commerce and Digital Marketing",
    "kind": "diploma",
    "track": "Business",
    "duration": "9 months",
    "mode": "Live online",
    "fee": "₹55,000",
    "feeNumber": 55000,
    "image": "/img/diplomas/advanced-diploma-ecommerce-digital-marketing.webp",
    "awardedBy": "Manipur International University",
    "eligibility": "12th pass or graduate in any discipline; entrepreneurs, small business owners and working professionals welcome; no technical background required.",
    "tools": [
      "WordPress",
      "Shopify or WooCommerce",
      "Canva",
      "CapCut",
      "Google Search Console",
      "Semrush or Ahrefs",
      "Google Ads",
      "Meta Ads Manager",
      "LinkedIn Campaign Manager",
      "GA4",
      "Google Tag Manager",
      "Looker Studio",
      "HubSpot",
      "WhatsApp Business",
      "Zapier or n8n",
      "Amazon, Flipkart and Meesho seller accounts"
    ],
    "outcomes": [
      "Plan integrated digital marketing strategies from customer research, personas and funnels",
      "Build and optimize websites and online stores for search, usability and conversion",
      "Execute SEO, GEO, content and social media programs with AI-assisted workflows",
      "Plan, launch and optimize paid campaigns on Google, Meta and LinkedIn, including retail media",
      "Set up and run an online business: catalog, pricing, payments, logistics, returns and marketplace operations",
      "Measure performance with GA4 and Tag Manager and optimize CAC, ROAS, LTV and conversion rates",
      "Build retention and automation with email, WhatsApp and CRM tools, and deploy AI agents responsibly",
      "Apply advertising ethics, consumer protection rules and data privacy requirements, including the DPDP Rules"
    ],
    "curriculum": [
      {
        "number": "01",
        "title": "Month 1: Digital Marketing and ecommerce Fundamentals",
        "topics": [
          "Digital and ecommerce ecosystem; business models (D2C, marketplace, B2B, social commerce)",
          "Customer journey and funnels; personas, positioning, market and competitor research",
          "AI prompting and tool basics; responsible AI use",
          "Deliverable: Business and competitor audit with a funnel map"
        ]
      },
      {
        "number": "02",
        "title": "Month 2: Websites, Content, SEO and GEO",
        "topics": [
          "No code site building (WordPress or Shopify); UX and conversion basics",
          "On page, technical, local and off page SEO; keyword research",
          "Content strategy and AI-assisted copywriting",
          "Generative Engine Optimization for AI answers (AI Overviews, ChatGPT, Perplexity)",
          "Deliverable: Optimized site or blog and an SEO and GEO audit"
        ]
      },
      {
        "number": "03",
        "title": "Month 3: Social Media, Creators and Content Marketing",
        "topics": [
          "Instagram, YouTube, LinkedIn, Facebook; short form video",
          "Creator and influencer marketing; community building",
          "Canva and video editing tools; content calendars; AI content workflows and brand voice",
          "Deliverable: 30 day content calendar and channel growth plan"
        ]
      },
      {
        "number": "04",
        "title": "Month 4: Paid Media",
        "topics": [
          "Google Ads (Search, Display, YouTube, Performance Max)",
          "Meta Ads and LinkedIn Ads; budgeting, smart bidding, audiences and retargeting",
          "Creative testing with AI; ad policies and ethics",
          "Deliverable: Live or simulated multi channel campaign with a results report"
        ]
      },
      {
        "number": "05",
        "title": "Month 5: ecommerce Store Building and Operations",
        "topics": [
          "Shopify or WooCommerce setup; catalog, pricing and offers",
          "Payment gateways, UPI and COD; shipping, fulfilment, returns and RTO control; inventory; GST basics",
          "Consumer protection rules, dark patterns and checkout compliance; privacy and consent basics",
          "Deliverable: Launched demo online store with policy pages"
        ]
      },
      {
        "number": "06",
        "title": "Month 6: Marketplaces, Quick Commerce and Retail Media",
        "topics": [
          "Amazon, Flipkart and Meesho listing optimization; marketplace SEO and sponsored ads",
          "Reviews, ratings and account health; quick commerce dynamics",
          "Retail media planning; ONDC overview",
          "Deliverable: Marketplace listing, ad plan and Term 2 assessment"
        ]
      },
      {
        "number": "07",
        "title": "Month 7: Analytics and Conversion Optimization",
        "topics": [
          "GA4, Google Tag Manager, Looker Studio",
          "Attribution, funnels, cohorts; CAC, ROAS, LTV and unit economics",
          "A/B testing, heatmaps and landing page optimization",
          "Deliverable: Live GA4 dashboard and a CRO test plan"
        ]
      },
      {
        "number": "08",
        "title": "Month 8: Retention, Automation and AI Marketing",
        "topics": [
          "Email, SMS and WhatsApp Business marketing; abandoned cart and lifecycle flows",
          "CRM and automation (HubSpot, Zapier or n8n); chatbots and AI agents; personalization",
          "DPDP consent, data retention and ethical use of customer data",
          "Deliverable: Automated lifecycle funnel for the demo store"
        ]
      },
      {
        "number": "09",
        "title": "Month 9: Capstone and Career Readiness",
        "topics": [
          "End to-end go to-market for an online brand: store, SEO and GEO, paid, social, email, analytics and report",
          "Business pitch; portfolio, freelancing and agency basics; resumes and mock interviews; certification preparation",
          "Deliverable: Capstone presentation and viva before an industry panel (online) Cross cutting threads (every month)",
          "AI-first practice: AI-assisted tasks in each module, with disclosure and human review",
          "Analytics habit: every project reports a metric before and after",
          "Compliance: advertising claims, consent and checkout design checked against current rules",
          "Portfolio: each deliverable published in a personal portfolio site"
        ]
      }
    ],
    "careerRoles": [
      "Digital Marketing Executive",
      "SEO and GEO Specialist",
      "Performance Marketing Associate",
      "Social Media and Content Manager",
      "E-commerce Executive",
      "Marketplace Account Manager",
      "CRM and Automation Executive",
      "D2C founder"
    ],
    "faq": [
      {
        "q": "Who offers these advanced diplomas?",
        "a": "They are offered with Manipur International University (MIU), a UGC recognised university, through Learners Track. Each program page lists its duration and program fee."
      },
      {
        "q": "How long do the advanced diploma programs take?",
        "a": "Between 6 and 12 months, depending on the program. The exact duration is shown on each program page."
      },
      {
        "q": "How much do the advanced diplomas cost?",
        "a": "Program fees range from ₹47,000 to ₹80,000 depending on the program. The exact fee is shown on each program page."
      },
      {
        "q": "How do I enrol?",
        "a": "Book a free demo class or send an enquiry from the program page. A counsellor calls you back with eligibility, intake dates and the next steps."
      }
    ],
    "reviewed": false
  },
  {
    "slug": "advanced-diploma-robotics-artificial-intelligence",
    "name": "Advanced Diploma in Robotics with Artificial Intelligence",
    "kind": "diploma",
    "track": "Engineering",
    "duration": "12 months",
    "mode": "Live online, with a robotics kit sent to you",
    "fee": "₹75,000",
    "feeNumber": 75000,
    "image": "/img/diplomas/advanced-diploma-robotics-artificial-intelligence.webp",
    "awardedBy": "Manipur International University",
    "eligibility": "Diploma, BE/BTech, BSc or BCA/MCA (engineering, physics, electronics, computer science) or working professionals with relevant experience; basic programming helpful, bridge module provided in Month 1.",
    "tools": [
      "Python",
      "C/C++",
      "MicroPython",
      "Linux",
      "Docker",
      "ESP32 or Arduino-class boards",
      "Raspberry Pi",
      "NVIDIA Jetson",
      "ROS 2",
      "Nav2",
      "MoveIt 2",
      "micro-ROS",
      "Gazebo",
      "PyBullet",
      "NVIDIA Isaac Sim",
      "PyTorch",
      "OpenCV",
      "ONNX"
    ],
    "outcomes": [
      "Program microcontrollers and interface sensors, motors and actuators in robotic systems",
      "Apply kinematics, dynamics and control theory to design and tune robot motion",
      "Build, simulate and deploy robot software with ROS 2, Gazebo and NVIDIA Isaac tools",
      "Develop deep learning models for perception and deploy them on edge hardware",
      "Implement SLAM, localization and autonomous navigation for mobile robots",
      "Plan and execute manipulation tasks and train learning based policies with simulation and sim to-real transfer",
      "Integrate large language, vision language and VLA models into robots responsibly",
      "Apply safety, security and ethics practices and deliver a complete robotics system as a capstone"
    ],
    "curriculum": [
      {
        "number": "01",
        "title": "Month 1: Robotics Foundations, Python and Math",
        "topics": [
          "Robotics landscape: industrial, mobile, aerial, legged and humanoid robots; Physical AI and embodied intelligence",
          "Python for robotics, Linux command line, Git; NumPy and visualization",
          "Math for robotics: linear algebra, rotations and transformations, probability, calculus essentials",
          "Robotics kit setup and safe lab practices",
          "Lab: Simulate a simple robot in Python; Assessment: Foundations test"
        ]
      },
      {
        "number": "02",
        "title": "Month 2: Electronics, Embedded Systems and Actuation",
        "topics": [
          "Circuit basics, power systems and batteries; reading datasheets",
          "Microcontrollers (ESP32 or Arduino class) with C/C++ and MicroPython: GPIO, ADC, PWM, interrupts; UART, I2C, SPI, CAN",
          "Sensors: encoders, IMU, ultrasonic, LiDAR, cameras; motors (DC, servo, stepper, BLDC) and drivers",
          "Lab: Build and drive a differential drive base with sensor feedback"
        ]
      },
      {
        "number": "03",
        "title": "Month 3: Kinematics, Dynamics and Control",
        "topics": [
          "Forward and inverse kinematics, Jacobians, workspace analysis for arms and mobile bases",
          "Dynamics basics, trajectory generation, PID control and tuning, state space and optimal control overview, model predictive control intro",
          "Simulation with PyBullet or similar",
          "Term 1 project: Closed loop controlled robot arm or mobile base in simulation and on the kit"
        ]
      },
      {
        "number": "04",
        "title": "Month 4: ROS 2 and Robot Simulation",
        "topics": [
          "ROS 2 architecture: nodes, topics, services, actions, parameters, launch files, QoS and DDS",
          "Robot description with URDF and xacro; TF2; RViz; Gazebo simulation; ros2_control; micro ROS on microcontrollers",
          "Testing, debugging, packaging and Docker for ROS 2 (use a current ROS 2 LTS release)",
          "Lab: Full ROS 2 package that drives a simulated and a physical robot"
        ]
      },
      {
        "number": "05",
        "title": "Month 5: Machine Learning and Deep Learning for Robotics",
        "topics": [
          "ML fundamentals; PyTorch; neural networks, CNNs and transformers; training pipelines, data handling and evaluation",
          "Model optimization and deployment: ONNX, TensorRT, quantization; edge platforms such as NVIDIA Jetson",
          "Synthetic data generation and data centric practices",
          "Lab: Train and deploy an object detection model on an edge device or remote GPU lab"
        ]
      },
      {
        "number": "06",
        "title": "Month 6: Computer Vision and 3D Perception",
        "topics": [
          "OpenCV, camera models and calibration; object detection, segmentation and tracking",
          "Depth sensing, point clouds (Open3D or PCL), 3D object pose estimation",
          "Sensor fusion basics; GPU accelerated perception with Isaac ROS",
          "Term 2 project: ROS 2 perception pipeline that detects and localizes objects for a robot"
        ]
      },
      {
        "number": "07",
        "title": "Month 7: Navigation, SLAM and Mobile Robotics",
        "topics": [
          "Localization and filtering (Kalman, EKF, particle filters); LiDAR and visual SLAM",
          "Path planning (A*, RRT) and obstacle avoidance; Nav2 stack; behavior trees",
          "Autonomous mobile robots (AMRs) and fleet basics",
          "Lab: Autonomous map and-navigate mission in simulation and on the mobile kit"
        ]
      },
      {
        "number": "08",
        "title": "Month 8: Manipulation, Reinforcement and Imitation Learning",
        "topics": [
          "Motion planning and manipulation with MoveIt 2; grasp planning and gripper control",
          "Reinforcement learning for robotics, imitation learning and teleoperation data collection",
          "Isaac Sim and Isaac Lab workflows: domain randomization, policy training and sim to-real transfer",
          "Lab: Pick and-place task with learned and classical components"
        ]
      },
      {
        "number": "09",
        "title": "Month 9: Physical AI: LLMs, VLMs and VLA Models",
        "topics": [
          "Large language models for task planning, voice to-action and natural language robot interfaces",
          "Vision language models and Vision Language-Action (VLA) models; fine tuning workflows and evaluation",
          "Safety guardrails, hallucination handling and human in-the loop control; edge versus cloud deployment; MLOps for robots",
          "Term 3 project: Voice- and vision driven robot that executes multi step tasks in simulation, with a physical demo where the kit allows"
        ]
      },
      {
        "number": "10",
        "title": "Month 10: Industry Specialization (choose 1 track)",
        "topics": [
          "Industrial Automation and Cobots: PLC and industrial protocols overview, collaborative robot applications, Industry 4.0, digital twins",
          "Humanoid and Legged Robotics: locomotion, balance, whole body control, human robot interaction",
          "Drones and Autonomous Vehicles: UAV control, flight stacks, autonomy",
          "Healthcare, Agriculture and Warehouse Robotics: domain use cases and constraints",
          "Case based workshop with industry practitioners"
        ]
      },
      {
        "number": "11",
        "title": "Month 11: Capstone Project",
        "topics": [
          "Define, design, build, test and demonstrate a complete robotic system with perception, planning, control and an AI component",
          "Simulation first development with documented sim to-real or hardware validation",
          "Weekly mentor reviews; technical report, GitHub repository and demo video"
        ]
      },
      {
        "number": "12",
        "title": "Month 12: Safety, Systems Engineering and Career Readiness",
        "topics": [
          "Functional safety and standards overview (for example ISO 10218 for industrial robots and standards for mobile robots); risk assessment",
          "Robot cybersecurity, data privacy and ethics of autonomous systems; systems engineering and reliability",
          "Portfolio, resume and LinkedIn; technical interviews; certification preparation; capstone viva before an industry panel (online)"
        ]
      }
    ],
    "careerRoles": [
      "Robotics Software Engineer",
      "Embodied AI / Physical AI Engineer",
      "Simulation Engineer",
      "Perception Engineer",
      "Automation and Cobot Application Engineer",
      "Autonomous Systems Technician"
    ],
    "faq": [
      {
        "q": "Who offers these advanced diplomas?",
        "a": "They are offered with Manipur International University (MIU), a UGC recognised university, through Learners Track. Each program page lists its duration and program fee."
      },
      {
        "q": "How long do the advanced diploma programs take?",
        "a": "Between 6 and 12 months, depending on the program. The exact duration is shown on each program page."
      },
      {
        "q": "How much do the advanced diplomas cost?",
        "a": "Program fees range from ₹47,000 to ₹80,000 depending on the program. The exact fee is shown on each program page."
      },
      {
        "q": "How do I enrol?",
        "a": "Book a free demo class or send an enquiry from the program page. A counsellor calls you back with eligibility, intake dates and the next steps."
      }
    ],
    "reviewed": false
  },
  {
    "slug": "diploma-business-analytics",
    "name": "Diploma in Business Analytics",
    "kind": "diploma",
    "track": "Data & AI",
    "duration": "12 months",
    "mode": "Live online",
    "fee": "₹80,000",
    "feeNumber": 80000,
    "image": "/img/diplomas/diploma-business-analytics.webp",
    "awardedBy": "Manipur International University",
    "eligibility": "Graduate in any discipline (Commerce, Management, Engineering, Science, Economics preferred) or working professionals; no coding background required.",
    "tools": [
      "Excel (Power Query, Solver, Copilot)",
      "MySQL",
      "PostgreSQL",
      "Python",
      "Jupyter",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "Git/GitHub",
      "Power BI",
      "Tableau",
      "Matplotlib",
      "Seaborn",
      "Plotly",
      "Claude",
      "ChatGPT",
      "Gemini",
      "LLM APIs"
    ],
    "outcomes": [
      "Frame business problems, define KPIs and structure analyses that support decisions",
      "Clean, query and model business data using Excel, SQL and Python",
      "Apply statistics, forecasting and machine learning to marketing, finance, operations and customer problems",
      "Build interactive dashboards and communicate insights through clear data storytelling",
      "Use optimization, simulation and experimentation for prescriptive decisions",
      "Use Generative AI tools responsibly to accelerate analysis, reporting and automation",
      "Apply data governance, privacy and ethics principles, including the DPDP Act and Rules",
      "Deliver a complete business analytics project and present it to stakeholders"
    ],
    "curriculum": [
      {
        "number": "01",
        "title": "Month 1: Business Foundations and Analytical Thinking",
        "topics": [
          "Business functions, value chains and business models; role of analytics in decision making",
          "Problem structuring, issue trees, hypothesis driven analysis; KPIs, metric trees and OKRs",
          "Types of analytics: descriptive, diagnostic, predictive, prescriptive; analytics lifecycle",
          "Excel essentials for business: formulas, lookups, PivotTables, charts",
          "Deliverable: Problem statement and KPI framework for a case company"
        ]
      },
      {
        "number": "02",
        "title": "Month 2: Data Handling: Advanced Excel, Power Query and SQL",
        "topics": [
          "Data cleaning and validation; Power Query; dynamic arrays; what if analysis, Goal Seek and Solver",
          "SQL for business: SELECT, joins, GROUP BY, subqueries, CTEs, window functions",
          "Relational data models and business databases",
          "Lab: Sales and customer data analysis; Assessment: Timed SQL and Excel test"
        ]
      },
      {
        "number": "03",
        "title": "Month 3: Statistics for Business",
        "topics": [
          "Descriptive statistics, distributions, sampling and probability",
          "Hypothesis testing, confidence intervals, A/B testing, ANOVA",
          "Correlation, simple and multiple regression for business questions",
          "Term 1 project: Business performance report using Excel, SQL and statistics"
        ]
      },
      {
        "number": "04",
        "title": "Month 4: Python for Business Analytics",
        "topics": [
          "Python basics, Pandas, NumPy; data wrangling and merging; working with APIs and files",
          "Exploratory data analysis; Jupyter notebooks; Git basics",
          "Automating recurring reports",
          "Lab: Automated analysis pipeline on a retail or banking dataset"
        ]
      },
      {
        "number": "05",
        "title": "Month 5: Visualization, BI and Data Storytelling",
        "topics": [
          "Chart selection, dashboard design principles, accessibility",
          "Power BI: data modelling, DAX measures, row level security; Tableau fundamentals",
          "KPI scorecards, executive dashboards; storytelling and presenting to leadership",
          "Term 2 deliverable: Executive dashboard with a stakeholder presentation"
        ]
      },
      {
        "number": "06",
        "title": "Month 6: Predictive Analytics and Machine Learning",
        "topics": [
          "Regression and classification; decision trees, random forest, gradient boosting",
          "Customer segmentation and clustering; churn and propensity models",
          "Time series forecasting for demand and revenue",
          "Model evaluation, interpretation and communicating model results to business users",
          "Lab: Churn prediction and demand forecast with a business recommendation"
        ]
      },
      {
        "number": "07",
        "title": "Month 7: Marketing, Sales and Customer Analytics",
        "topics": [
          "Customer journey, funnel, cohort and retention analysis; RFM, customer lifetime value",
          "Campaign measurement, attribution and marketing mix basics; pricing and promotion analytics",
          "Sales forecasting and pipeline analytics; web and product analytics concepts",
          "Lab: Campaign performance and customer segmentation case"
        ]
      },
      {
        "number": "08",
        "title": "Month 8: Finance, Operations, Supply Chain and HR Analytics",
        "topics": [
          "Financial statement analysis, budgeting and variance analysis, profitability and unit economics",
          "Operations and supply chain analytics: demand planning, inventory, logistics KPIs",
          "Optimization and simulation: linear programming, scenario and what if analysis",
          "People analytics: attrition, workforce planning, productivity",
          "Lab: Inventory and cost optimization case"
        ]
      },
      {
        "number": "09",
        "title": "Month 9: Generative AI, Decision Intelligence and Governance",
        "topics": [
          "Prompt engineering for analysis; natural language-to SQL; AI-assisted coding, dashboards and report drafting",
          "LLM APIs for text analytics (sentiment, classification, summarization); introduction to RAG and AI agents for analytics workflows",
          "Decision intelligence and automation of recurring insights",
          "Responsible AI: validation of AI output, bias, privacy and IP; data governance and quality; DPDP Act and Rules",
          "Term 3 project: AI-assisted analytics assistant over a business dataset"
        ]
      },
      {
        "number": "10",
        "title": "Month 10: Advanced Topics and Specialization (choose 1 track)",
        "topics": [
          "Common: cloud data warehouse basics, ETL/ELT concepts, experimentation and causal thinking",
          "Marketing and Customer Analytics: advanced segmentation, attribution, personalization",
          "Finance and Risk Analytics: credit and fraud analytics, forecasting and scenario modelling",
          "Operations and Supply Chain Analytics: network and inventory optimization",
          "Product and Growth Analytics: funnels, retention, experimentation at scale"
        ]
      },
      {
        "number": "11",
        "title": "Month 11: Capstone Project",
        "topics": [
          "Work on a real or industry simulated business problem: scoping, data acquisition, analysis, modelling and recommendation",
          "Dashboard, executive summary and implementation roadmap; weekly mentor reviews",
          "Documentation and GitHub or portfolio repository"
        ]
      },
      {
        "number": "12",
        "title": "Month 12: Consulting Skills and Career Readiness",
        "topics": [
          "Stakeholder management, requirement gathering, business cases and ROI; Agile for analytics teams",
          "Portfolio, resume and LinkedIn; case interviews, SQL and analytics interview practice; certification preparation",
          "Capstone presentation and viva before an industry panel (online); placement support"
        ]
      }
    ],
    "careerRoles": [
      "Business Analyst",
      "Data and BI Analyst",
      "Marketing Analyst",
      "Operations and Supply Chain Analyst",
      "Financial Analyst",
      "Product Analyst",
      "Decision-Support Analyst"
    ],
    "faq": [
      {
        "q": "Who offers these advanced diplomas?",
        "a": "They are offered with Manipur International University (MIU), a UGC recognised university, through Learners Track. Each program page lists its duration and program fee."
      },
      {
        "q": "How long do the advanced diploma programs take?",
        "a": "Between 6 and 12 months, depending on the program. The exact duration is shown on each program page."
      },
      {
        "q": "How much do the advanced diplomas cost?",
        "a": "Program fees range from ₹47,000 to ₹80,000 depending on the program. The exact fee is shown on each program page."
      },
      {
        "q": "How do I enrol?",
        "a": "Book a free demo class or send an enquiry from the program page. A counsellor calls you back with eligibility, intake dates and the next steps."
      }
    ],
    "reviewed": false
  },
  {
    "slug": "mobile-app-development",
    "name": "Mobile App Development (Kotlin, Swift, Dart, JavaScript)",
    "kind": "diploma",
    "track": "Development",
    "duration": "12 months",
    "mode": "Live online",
    "fee": "₹68,000",
    "feeNumber": 68000,
    "image": "/img/diplomas/mobile-app-development.webp",
    "awardedBy": "Manipur International University",
    "eligibility": "12th pass or graduate in any discipline; no coding background required (programming bridge in Month 1).",
    "tools": [
      "Kotlin",
      "Android Studio",
      "Jetpack Compose",
      "Swift",
      "Xcode",
      "SwiftUI",
      "Dart",
      "Flutter SDK",
      "Riverpod",
      "React Native",
      "Expo",
      "TypeScript",
      "Node.js",
      "Firebase or Supabase",
      "Fastlane",
      "Figma",
      "Git/GitHub",
      "GitHub Actions"
    ],
    "outcomes": [
      "Design clean, accessible mobile interfaces following Material Design and Apple Human Interface Guidelines",
      "Build native Android apps with Kotlin and Jetpack Compose using modern architecture",
      "Build native iOS apps with Swift and SwiftUI using modern concurrency and data persistence",
      "Build cross platform apps with Flutter (Dart) and React Native (JavaScript/TypeScript) and choose between native and cross platform approaches",
      "Connect apps to REST and cloud back ends, authentication, push notifications and device features",
      "Add AI features using on device models and LLM APIs responsibly",
      "Test, secure, release and monitor apps through Google Play and the App Store using CI/CD",
      "Deliver a complete, published quality mobile product as a capstone"
    ],
    "curriculum": [
      {
        "number": "01",
        "title": "Month 1: Programming, Mobile and UI Foundations",
        "topics": [
          "Mobile ecosystem, app lifecycle and architecture overview; native versus cross platform trade offs",
          "Programming fundamentals: variables, control flow, functions, OOP, data structures; Git and GitHub",
          "JavaScript and TypeScript essentials; JSON and REST concepts",
          "UI/UX fundamentals, Figma basics, Material Design and iOS design principles, accessibility",
          "Deliverable: App design prototype in Figma"
        ]
      },
      {
        "number": "02",
        "title": "Month 2: Kotlin and Android Fundamentals",
        "topics": [
          "Kotlin language: null safety, classes, lambdas, collections, extension functions, coroutines intro",
          "Android Studio, project structure, Gradle, emulator and device debugging",
          "Jetpack Compose: composables, layouts, state, theming with Material 3, lists and navigation",
          "Activity and app lifecycle, permissions, resources",
          "Lab: Multi screen Android app; Assessment: Kotlin practical test"
        ]
      },
      {
        "number": "03",
        "title": "Month 3: Android Architecture and Data",
        "topics": [
          "MVVM and clean architecture; ViewModel, StateFlow and Flow; dependency injection with Hilt",
          "Local storage: Room and DataStore; networking with Retrofit and coroutines; image loading",
          "Background work with WorkManager; notifications; testing with JUnit, Compose tests",
          "Term 1 project: Data driven Android app with local and remote data"
        ]
      },
      {
        "number": "04",
        "title": "Month 4: Swift and iOS Fundamentals",
        "topics": [
          "Swift language: optionals, structs and classes, protocols, enums, closures, generics, error handling",
          "Xcode, simulators, project structure; app lifecycle",
          "SwiftUI: views, layout, state and binding, lists, navigation, animations",
          "Lab: Multi screen iOS app; Assessment: Swift practical test"
        ]
      },
      {
        "number": "05",
        "title": "Month 5: iOS Architecture, Concurrency and Data",
        "topics": [
          "Swift concurrency (async/await, actors); networking with URLSession and Codable",
          "Persistence with SwiftData or Core Data; Keychain and secure storage",
          "MVVM in SwiftUI; dependency management; unit and UI testing with XCTest",
          "Notifications, permissions, device features such as camera, location and sensors",
          "Term 2 project: Data driven iOS app with offline support"
        ]
      },
      {
        "number": "06",
        "title": "Month 6: Back Ends, APIs and Cloud Services for Mobile",
        "topics": [
          "REST API design and consumption; JSON; GraphQL introduction; build a small API with Node.js and Express (JavaScript)",
          "Firebase or Supabase: authentication, databases, storage, cloud functions, remote config",
          "Push notifications (FCM and APNs), deep links, real time data, analytics and crash reporting",
          "Mobile app security basics: secure communication, token handling, OWASP Mobile Top 10 overview",
          "Lab: Connect the Android and iOS apps to a shared back end"
        ]
      },
      {
        "number": "07",
        "title": "Month 7: Dart and Flutter",
        "topics": [
          "Dart language: null safety, async programming, isolates, classes and mixins",
          "Flutter widgets, layouts, theming, navigation and responsive design",
          "State management (Provider, Riverpod or Bloc); networking, local storage and platform channels",
          "Lab: Cross platform app with authentication and a back end"
        ]
      },
      {
        "number": "08",
        "title": "Month 8: JavaScript/TypeScript and React Native",
        "topics": [
          "React fundamentals and TypeScript for mobile; React Native with Expo",
          "Core components, styling, navigation (React Navigation or Expo Router), state management",
          "Native modules and device APIs; data fetching and caching; testing",
          "Lab: The same product built in React Native; comparison report with the Flutter and native versions"
        ]
      },
      {
        "number": "09",
        "title": "Month 9: Advanced App Capabilities and AI",
        "topics": [
          "Offline first design and synchronization; performance profiling and optimization; accessibility and localization",
          "Maps and location, camera and media, biometrics, payments (UPI and in app purchases), subscriptions",
          "AI in apps: on device models, LLM APIs for chat and summarization, speech and vision features; privacy and safe use",
          "Kotlin Multiplatform overview and shared code strategies",
          "Term 3 project: Feature rich cross platform app with an AI feature"
        ]
      },
      {
        "number": "10",
        "title": "Month 10: Quality, DevOps and Store Publishing",
        "topics": [
          "Testing strategy: unit, integration and UI tests; device farms; code reviews and linting",
          "CI/CD with GitHub Actions, Fastlane and Gradle; signing, versioning and release channels",
          "Google Play and App Store publishing: store policies, privacy labels and data safety forms, app store optimization",
          "Monitoring and analytics; monetization models; user privacy and consent (DPDP Act and Rules)",
          "Deliverable: Release pipeline and store listing for a project app"
        ]
      },
      {
        "number": "11",
        "title": "Month 11: Capstone Project (choose a primary stack)",
        "topics": [
          "Select native Android, native iOS, Flutter or React Native as the primary stack",
          "Build a complete product with authentication, back end, AI or advanced feature, tests and a release pipeline",
          "Weekly sprint reviews and mentor code reviews; documentation, demo video and GitHub repository"
        ]
      },
      {
        "number": "12",
        "title": "Month 12: Career Readiness and Final Evaluation",
        "topics": [
          "Agile and Scrum practices; working with designers, product managers and back end teams",
          "Portfolio and GitHub profile; resume and LinkedIn; DSA and mobile interview preparation; freelancing basics",
          "Capstone demo and viva before an industry panel (online); placement support"
        ]
      }
    ],
    "careerRoles": [
      "Android Developer",
      "iOS Developer",
      "Flutter Developer",
      "React Native Developer",
      "Cross-Platform Mobile Engineer",
      "Mobile QA Engineer (junior)"
    ],
    "faq": [
      {
        "q": "Who offers these advanced diplomas?",
        "a": "They are offered with Manipur International University (MIU), a UGC recognised university, through Learners Track. Each program page lists its duration and program fee."
      },
      {
        "q": "How long do the advanced diploma programs take?",
        "a": "Between 6 and 12 months, depending on the program. The exact duration is shown on each program page."
      },
      {
        "q": "How much do the advanced diplomas cost?",
        "a": "Program fees range from ₹47,000 to ₹80,000 depending on the program. The exact fee is shown on each program page."
      },
      {
        "q": "How do I enrol?",
        "a": "Book a free demo class or send an enquiry from the program page. A counsellor calls you back with eligibility, intake dates and the next steps."
      }
    ],
    "reviewed": false
  },
  {
    "slug": "mern-stack-development",
    "name": "MERN Stack Development",
    "kind": "diploma",
    "track": "Development",
    "duration": "9 months",
    "mode": "Live online",
    "fee": "₹72,000",
    "feeNumber": 72000,
    "image": "/img/diplomas/mern-stack-development.webp",
    "awardedBy": "Manipur International University",
    "eligibility": "12th pass or graduate in any discipline; no coding background required.",
    "tools": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6+)",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "Socket.IO",
      "Jest or Vitest",
      "Playwright",
      "Postman",
      "Git/GitHub",
      "Docker",
      "GitHub Actions"
    ],
    "outcomes": [
      "Build responsive, accessible interfaces with HTML5, CSS3 and modern JavaScript and TypeScript",
      "Develop REST APIs with Node.js and Express, including validation, error handling and documentation",
      "Model and query data in MongoDB with Mongoose and design efficient schemas",
      "Build component based front ends with React, hooks, routing and state management",
      "Implement authentication, authorization and secure coding practices (OWASP)",
      "Integrate real time features, file handling, payments and third party APIs",
      "Test, containerize, deploy and monitor applications with Git, Docker and CI/CD",
      "Use AI coding assistants and LLM APIs productively and deliver a complete deployed full stack product"
    ],
    "curriculum": [
      {
        "number": "01",
        "title": "Month 1: Web Fundamentals, HTML and CSS",
        "topics": [
          "How the web works: browsers, HTTP/HTTPS, DNS, client server model, developer tools",
          "Git and GitHub workflow; VS Code and terminal basics",
          "HTML5: semantic markup, forms, media, SEO basics, accessibility (WCAG, ARIA)",
          "CSS3: box model, Flexbox, Grid, responsive design, variables, animations; Tailwind CSS intro",
          "Deliverable: Responsive multi page website; Assessment: HTML/CSS practical"
        ]
      },
      {
        "number": "02",
        "title": "Month 2: JavaScript and TypeScript",
        "topics": [
          "ES6+: variables, functions, closures, arrays and objects, modules, destructuring, classes",
          "DOM manipulation and events; asynchronous JavaScript: promises, async/await, Fetch API",
          "TypeScript fundamentals: types, interfaces, generics; tooling with npm, Vite, ESLint and Prettier",
          "Deliverable: Interactive apps using public APIs; Assessment: JavaScript practical"
        ]
      },
      {
        "number": "03",
        "title": "Month 3: Node.js, Express and REST APIs",
        "topics": [
          "Node.js runtime, event loop, modules, file system, streams, environment configuration",
          "Express: routing, middleware, error handling, validation (Zod or Joi), logging",
          "REST API design, status codes, pagination, filtering, versioning; API documentation with OpenAPI or Swagger; Postman",
          "Term 1 project: REST API with in memory or file storage, fully documented"
        ]
      },
      {
        "number": "04",
        "title": "Month 4: MongoDB, Mongoose, Authentication and Security",
        "topics": [
          "NoSQL concepts; MongoDB CRUD, indexing, aggregation pipeline; Mongo Atlas",
          "Mongoose: schemas, models, validation, relationships (embedding versus referencing), data modelling patterns",
          "Authentication and authorization: password hashing, JWT, refresh tokens, cookies and sessions, OAuth, role based access",
          "Security: OWASP Top 10, CORS, rate limiting, input sanitization, secrets management, Helmet",
          "Lab: Secure API with users, roles and a MongoDB database"
        ]
      },
      {
        "number": "05",
        "title": "Month 5: React",
        "topics": [
          "Components, props, JSX, hooks (useState, useEffect, useRef, useContext, custom hooks)",
          "Routing (React Router), forms and validation (React Hook Form), error boundaries, component patterns",
          "State management with Context, Redux Toolkit or Zustand; data fetching and caching with TanStack Query",
          "Styling with Tailwind CSS and a component library; React with TypeScript",
          "Lab: Single page application consuming the Month 4 API"
        ]
      },
      {
        "number": "06",
        "title": "Month 6: Full Stack Integration and Testing",
        "topics": [
          "Connecting React to Express and MongoDB; environment management; file uploads and cloud storage",
          "Third party integrations: payments, email, maps; real time features with WebSockets or Socket.IO",
          "Testing: Jest and Vitest, Supertest for APIs, React Testing Library; end to-end testing with Playwright",
          "Agile practices, code reviews and collaborative Git workflows",
          "Term 2 project: Full MERN application (ecommerce, booking or social app)"
        ]
      },
      {
        "number": "07",
        "title": "Month 7: Advanced MERN and Next.js",
        "topics": [
          "Next.js with App Router: server and client components, SSR, SSG, ISR, route handlers and server actions",
          "Performance: caching with Redis, database indexing and query optimization, code splitting, Core Web Vitals",
          "GraphQL introduction; background jobs and queues; API rate limiting and scaling basics",
          "Design patterns, clean architecture and system design basics",
          "Lab: Rebuild part of the Term 2 app with Next.js and caching"
        ]
      },
      {
        "number": "08",
        "title": "Month 8: DevOps, Cloud and AI Integration",
        "topics": [
          "Docker and Docker Compose; environment configuration; CI/CD with GitHub Actions",
          "Deployment: Vercel, Render or similar, and one cloud platform (AWS, Azure or GCP basics); Nginx, domains, SSL, CDN",
          "Monitoring, logging and error tracking; SEO and analytics",
          "AI-assisted development: coding assistants, reviewing and securing AI-generated code; LLM API integration, streaming chat, RAG basics; prompt injection and cost control",
          "Lab: Tested application with automated pipeline, live deployment and an AI feature"
        ]
      },
      {
        "number": "09",
        "title": "Month 9: Capstone Project and Career Readiness",
        "topics": [
          "Team capstone: plan, design, build, test and deploy a full MERN product with documentation",
          "Weekly sprint reviews and mentor code reviews; README, API docs and architecture diagram",
          "Portfolio, GitHub profile, resume and LinkedIn; mock technical and HR interviews; DSA and JavaScript interview practice; freelancing basics",
          "Final demo and viva before an industry panel (online); placement support"
        ]
      }
    ],
    "careerRoles": [
      "MERN Stack Developer",
      "Full Stack JavaScript Developer",
      "Front-End (React) Developer",
      "Node.js Back-End Developer (junior)"
    ],
    "faq": [
      {
        "q": "Who offers these advanced diplomas?",
        "a": "They are offered with Manipur International University (MIU), a UGC recognised university, through Learners Track. Each program page lists its duration and program fee."
      },
      {
        "q": "How long do the advanced diploma programs take?",
        "a": "Between 6 and 12 months, depending on the program. The exact duration is shown on each program page."
      },
      {
        "q": "How much do the advanced diplomas cost?",
        "a": "Program fees range from ₹47,000 to ₹80,000 depending on the program. The exact fee is shown on each program page."
      },
      {
        "q": "How do I enrol?",
        "a": "Book a free demo class or send an enquiry from the program page. A counsellor calls you back with eligibility, intake dates and the next steps."
      }
    ],
    "reviewed": false
  },
  {
    "slug": "advanced-diploma-data-science-artificial-intelligence",
    "name": "Advanced Diploma in Data Science and Artificial Intelligence",
    "kind": "diploma",
    "track": "Data & AI",
    "duration": "9 months",
    "mode": "Live online",
    "fee": "₹60,000",
    "feeNumber": 60000,
    "image": "/img/diplomas/advanced-diploma-data-science-artificial-intelligence.webp",
    "awardedBy": "Manipur International University",
    "eligibility": "Graduate in any discipline, preferably with mathematics or statistics at school or college level (Engineering, Science, Commerce, BCA/IT); working professionals welcome; Python bridge provided in Month 1.",
    "tools": [
      "Python",
      "SQL",
      "Jupyter",
      "Git/GitHub",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "XGBoost or LightGBM",
      "statsmodels",
      "PyTorch",
      "Hugging Face",
      "LangChain or LlamaIndex",
      "FastAPI",
      "Docker",
      "MLflow",
      "Spark/PySpark",
      "Power BI or Tableau",
      "AWS/Azure/GCP"
    ],
    "outcomes": [
      "Collect, clean, explore and visualize data using Python, SQL and standard libraries",
      "Apply statistics and mathematics to model, test and interpret data",
      "Build, evaluate and tune machine learning models for prediction, classification, clustering and forecasting",
      "Design and train deep learning models for vision, text and tabular problems with PyTorch",
      "Build applications with large language models: prompting, retrieval augmented generation, fine tuning and agents",
      "Deploy, monitor and maintain models using MLOps practices and cloud services",
      "Apply responsible AI, explainability, privacy and governance principles, including the DPDP Act and Rules",
      "Deliver a complete data science or AI project from problem definition to deployment"
    ],
    "curriculum": [
      {
        "number": "01",
        "title": "Month 1: Python, SQL and Data Foundations",
        "topics": [
          "Data science lifecycle and roles; Linux basics, Git and GitHub, Jupyter",
          "Python: data structures, functions, OOP basics, file handling; NumPy and Pandas",
          "SQL: joins, aggregation, subqueries, CTEs, window functions",
          "Lab: Data wrangling on a real dataset; Assessment: Python and SQL practical"
        ]
      },
      {
        "number": "02",
        "title": "Month 2: Mathematics, Statistics and Exploratory Analysis",
        "topics": [
          "Linear algebra, calculus and optimization essentials for machine learning",
          "Probability, distributions, sampling; hypothesis testing, confidence intervals, A/B testing",
          "Exploratory data analysis and visualization with Matplotlib, Seaborn and Plotly; feature scaling and encoding",
          "Lab: EDA report with statistical findings on a business dataset"
        ]
      },
      {
        "number": "03",
        "title": "Month 3: Machine Learning",
        "topics": [
          "Supervised learning: linear and logistic regression, decision trees, random forest, gradient boosting (XGBoost or LightGBM)",
          "Unsupervised learning: clustering, PCA; anomaly detection; recommender system basics",
          "Feature engineering, pipelines, cross validation, hyperparameter tuning, handling imbalance; metrics (RMSE, precision, recall, F1, ROC AUC)",
          "Time series forecasting basics",
          "Term 1 project: End to-end predictive modelling project (for example churn or demand forecasting)"
        ]
      },
      {
        "number": "04",
        "title": "Month 4: Deep Learning and Computer Vision",
        "topics": [
          "Neural networks, backpropagation, optimizers, regularization, batch normalization, learning rate schedules",
          "PyTorch: tensors, datasets and dataloaders, training loops, GPU use",
          "Convolutional networks, transfer learning, image classification, object detection and segmentation concepts",
          "Experiment tracking and reproducibility; training on cloud GPUs",
          "Lab: Image classification or detection model with transfer learning"
        ]
      },
      {
        "number": "05",
        "title": "Month 5: NLP, Transformers and Large Language Models",
        "topics": [
          "Text preprocessing, embeddings, sequence models; attention and the transformer architecture",
          "Hugging Face ecosystem: tokenizers, pretrained models, fine tuning for classification and extraction",
          "LLM fundamentals: prompting techniques, structured outputs, parameter efficient fine tuning (LoRA and QLoRA concepts), evaluation of language models",
          "Lab: Fine tune a transformer for text classification; build a prompt based extraction pipeline"
        ]
      },
      {
        "number": "06",
        "title": "Month 6: Generative AI Applications: RAG and Agents",
        "topics": [
          "Retrieval augmented generation: chunking, embeddings, vector databases, hybrid search, re ranking",
          "Tool calling, function calling and AI agents; orchestration frameworks; multimodal models",
          "Evaluation of LLM applications, guardrails, prompt injection defenses, cost and latency management",
          "Building APIs and user interfaces for AI apps (FastAPI, Streamlit or Gradio)",
          "Term 2 project: RAG assistant or agent over a business knowledge base with evaluation report"
        ]
      },
      {
        "number": "07",
        "title": "Month 7: MLOps, Data Engineering and Cloud",
        "topics": [
          "Data pipelines and ETL/ELT concepts; introduction to Spark and PySpark; feature stores overview",
          "Model packaging and serving: FastAPI, Docker, REST and batch inference; ONNX and optimization basics",
          "MLflow for experiments and registry; CI/CD with GitHub Actions; monitoring, drift detection and retraining",
          "Cloud ML services on one provider (AWS, Azure or GCP); LLMOps basics",
          "Lab: Deploy a model and an LLM service with monitoring"
        ]
      },
      {
        "number": "08",
        "title": "Month 8: Responsible AI and Advanced Topics",
        "topics": [
          "Explainability (SHAP, LIME), fairness, bias testing, robustness and security of ML systems",
          "Privacy and governance: DPDP Act and Rules, data minimization, consent, model documentation, AI risk management frameworks",
          "Elective deep dive (choose one): advanced NLP and LLM engineering; computer vision; time series and forecasting; recommender systems; causal inference and experimentation",
          "Deliverable: Responsible AI assessment and a model card for a project model"
        ]
      },
      {
        "number": "09",
        "title": "Month 9: Capstone Project and Career Readiness",
        "topics": [
          "Define, build, evaluate, deploy and present an end to-end data science or AI solution on a real or industry simulated problem",
          "Weekly mentor reviews; technical report, GitHub repository and demo",
          "Portfolio, resume and LinkedIn; case studies, SQL, ML and system design interview practice; certification preparation",
          "Capstone presentation and viva before an industry panel (online); placement support"
        ]
      }
    ],
    "careerRoles": [
      "Data Scientist (junior)",
      "Machine Learning Engineer (junior)",
      "AI Engineer",
      "NLP and GenAI Developer",
      "Applied AI Analyst"
    ],
    "faq": [
      {
        "q": "Who offers these advanced diplomas?",
        "a": "They are offered with Manipur International University (MIU), a UGC recognised university, through Learners Track. Each program page lists its duration and program fee."
      },
      {
        "q": "How long do the advanced diploma programs take?",
        "a": "Between 6 and 12 months, depending on the program. The exact duration is shown on each program page."
      },
      {
        "q": "How much do the advanced diplomas cost?",
        "a": "Program fees range from ₹47,000 to ₹80,000 depending on the program. The exact fee is shown on each program page."
      },
      {
        "q": "How do I enrol?",
        "a": "Book a free demo class or send an enquiry from the program page. A counsellor calls you back with eligibility, intake dates and the next steps."
      }
    ],
    "reviewed": false
  },
  {
    "slug": "advanced-diploma-cloud-computing-devops",
    "name": "Advanced Diploma in Cloud Computing and DevOps",
    "kind": "diploma",
    "track": "Engineering",
    "duration": "9 months",
    "mode": "Live online",
    "fee": "₹65,000",
    "feeNumber": 65000,
    "image": "/img/diplomas/advanced-diploma-cloud-computing-devops.webp",
    "awardedBy": "Manipur International University",
    "eligibility": "Graduate in Engineering, IT, Science, BCA/MCA, or diploma holders and working IT professionals (system admin, support, QA, developers); basic computer knowledge required, Linux and scripting bridge provided in Month 1.",
    "tools": [
      "Linux",
      "Bash",
      "Python",
      "Git/GitHub",
      "AWS, Azure or GCP",
      "Docker",
      "Kubernetes",
      "Helm",
      "GitHub Actions",
      "Jenkins or GitLab CI",
      "Argo CD or Flux",
      "Terraform",
      "Ansible",
      "Prometheus",
      "Grafana",
      "OpenTelemetry",
      "Trivy"
    ],
    "outcomes": [
      "Administer Linux systems, networks and scripts that underpin cloud infrastructure",
      "Design, deploy and operate scalable, secure and cost aware solutions on a major public cloud (AWS, Azure or GCP)",
      "Containerize applications with Docker and orchestrate them with Kubernetes",
      "Build automated CI/CD pipelines for build, test, security scanning and deployment",
      "Provision and manage infrastructure as code with Terraform and configuration tools such as Ansible, and apply GitOps",
      "Implement monitoring, logging, tracing and alerting, and apply Site Reliability Engineering practices",
      "Apply DevSecOps, identity, secrets management and compliance controls",
      "Use AI assistants responsibly in operations and deliver a complete cloud native project"
    ],
    "curriculum": [
      {
        "number": "01",
        "title": "Month 1: Linux, Networking, Scripting and Git",
        "topics": [
          "Linux administration: filesystem, users and permissions, processes, services (systemd), package management, logs",
          "Networking: TCP/IP, DNS, HTTP/HTTPS, subnets and CIDR, routing, firewalls, load balancing concepts, SSH and TLS",
          "Bash and Python scripting for automation; YAML and JSON",
          "Git and GitHub workflows: branching, pull requests, code review",
          "Virtualization concepts and the software delivery lifecycle (Agile, DevOps culture)",
          "Lab: Automate server setup with scripts; Assessment: Linux and networking practical"
        ]
      },
      {
        "number": "02",
        "title": "Month 2: Public Cloud Fundamentals (one primary provider)",
        "topics": [
          "Cloud models (IaaS, PaaS, SaaS), shared responsibility, regions and availability zones; overview of AWS, Azure and GCP equivalents",
          "Compute (virtual machines, images), storage (object, block, file), virtual networks (VPC/VNet), identity and access management",
          "Managed databases, DNS and CDN; pricing basics, budgets and tagging",
          "Lab: Host a three tier web application on virtual machines with a secure network; cloud fundamentals certification preparation"
        ]
      },
      {
        "number": "03",
        "title": "Month 3: Cloud Architecture and Managed Services",
        "topics": [
          "Load balancing, autoscaling, high availability and disaster recovery; Well Architected principles",
          "Serverless: functions, event driven design, API gateways, managed queues and messaging",
          "Managed databases and caching; storage lifecycle; basic monitoring with native tools",
          "Cloud migration strategies and hybrid and multi cloud overview",
          "Term 1 project: Highly available, scalable architecture for a web application, documented with diagrams and a cost estimate"
        ]
      },
      {
        "number": "04",
        "title": "Month 4: Containers and CI/CD",
        "topics": [
          "Docker: images, Dockerfiles, multi stage builds, volumes, networking, Docker Compose; container registries",
          "CI/CD concepts and pipelines with GitHub Actions (plus Jenkins or GitLab CI overview): build, test, artifact management, deployment strategies (rolling, blue green, canary)",
          "Testing in pipelines; trunk based development; release management",
          "Lab: Containerize a multi service app and build a full CI/CD pipeline to the cloud"
        ]
      },
      {
        "number": "05",
        "title": "Month 5: Kubernetes",
        "topics": [
          "Kubernetes architecture; pods, deployments, services, ingress, ConfigMaps, secrets, namespaces, RBAC",
          "Storage and stateful workloads; autoscaling (HPA); scheduling, probes and resource management",
          "Helm and Kustomize; managed Kubernetes (EKS, AKS or GKE); troubleshooting",
          "Lab: Deploy and scale a microservices application on a managed Kubernetes cluster"
        ]
      },
      {
        "number": "06",
        "title": "Month 6: Infrastructure as Code, Configuration Management and GitOps",
        "topics": [
          "Terraform: providers, state and remote backends, modules, workspaces, testing and policy checks",
          "Ansible for configuration management; image building (Packer concepts)",
          "GitOps with Argo CD or Flux; environment promotion; secrets with Vault or cloud secret managers",
          "Term 2 project: Entire environment (network, cluster, pipeline) provisioned with Terraform and deployed through GitOps"
        ]
      },
      {
        "number": "07",
        "title": "Month 7: Observability and Site Reliability Engineering",
        "topics": [
          "Metrics, logs and traces: Prometheus, Grafana, OpenTelemetry, centralized logging (ELK/EFK or cloud native)",
          "SLIs, SLOs and error budgets; alerting design, on call practices and incident response; blameless postmortems",
          "Performance and load testing; chaos engineering basics; backup and recovery",
          "Lab: Full observability stack with dashboards and alerts for the project application"
        ]
      },
      {
        "number": "08",
        "title": "Month 8: DevSecOps, Cost Optimization, Platform Engineering and AI in Operations",
        "topics": [
          "DevSecOps: SAST, DAST, dependency and container image scanning (for example Trivy), SBOMs, signed images, policy as code, least privilege IAM, network security and compliance basics (including DPDP Act obligations)",
          "FinOps: cost visibility, rightsizing, savings plans and reserved capacity, sustainability",
          "Platform engineering: internal developer platforms and self service, golden paths",
          "AI in operations: AI assistants for scripting, IaC and troubleshooting; AIOps concepts; validating AI-generated infrastructure code safely",
          "Deliverable: Security and cost review of the Term 2 project with remediation"
        ]
      },
      {
        "number": "09",
        "title": "Month 9: Capstone Project and Career Readiness",
        "topics": [
          "Design, build, secure, monitor and document a complete cloud native delivery platform for an application: IaC, CI/CD, Kubernetes, observability and runbooks",
          "Weekly mentor reviews; architecture diagrams, cost estimate, runbook and GitHub repository",
          "Portfolio, resume and LinkedIn; technical and scenario based interview practice; certification exam preparation",
          "Capstone demo and viva before an industry panel (online); placement support"
        ]
      }
    ],
    "careerRoles": [
      "Cloud Engineer",
      "DevOps Engineer",
      "Site Reliability Engineer (junior)",
      "Cloud Support and Operations Engineer",
      "Platform Engineer (junior)",
      "DevSecOps Associate"
    ],
    "faq": [
      {
        "q": "Who offers these advanced diplomas?",
        "a": "They are offered with Manipur International University (MIU), a UGC recognised university, through Learners Track. Each program page lists its duration and program fee."
      },
      {
        "q": "How long do the advanced diploma programs take?",
        "a": "Between 6 and 12 months, depending on the program. The exact duration is shown on each program page."
      },
      {
        "q": "How much do the advanced diplomas cost?",
        "a": "Program fees range from ₹47,000 to ₹80,000 depending on the program. The exact fee is shown on each program page."
      },
      {
        "q": "How do I enrol?",
        "a": "Book a free demo class or send an enquiry from the program page. A counsellor calls you back with eligibility, intake dates and the next steps."
      }
    ],
    "reviewed": false
  },
  {
    "slug": "master-generative-ai-machine-learning",
    "name": "Master in Generative AI and Machine Learning",
    "kind": "diploma",
    "track": "Data & AI",
    "duration": "6 months",
    "mode": "Live online",
    "fee": "₹47,000",
    "feeNumber": 47000,
    "image": "/img/diplomas/master-generative-ai-machine-learning.webp",
    "awardedBy": "Manipur International University",
    "eligibility": "Graduate in Engineering, Science, Mathematics, Statistics, Computer Applications or a related discipline, or working professionals with programming experience; working knowledge of Python and school level mathematics expected (a short bridge module is provided in Month 1).",
    "tools": [
      "Python",
      "SQL",
      "Jupyter",
      "Git/GitHub",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "XGBoost or LightGBM",
      "PyTorch",
      "Hugging Face Transformers",
      "LangChain",
      "LlamaIndex",
      "Vector databases",
      "FastAPI",
      "Streamlit or Gradio",
      "Docker",
      "MLflow",
      "GitHub Actions"
    ],
    "outcomes": [
      "Apply mathematics, statistics and Python to prepare data and build, evaluate and tune machine learning models",
      "Design and train deep learning models with PyTorch for vision, text and tabular data",
      "Explain the transformer architecture and work with large language models: prompting, fine tuning and evaluation",
      "Build generative AI applications with retrieval augmented generation, agents, tool use and multimodal models",
      "Evaluate, secure and monitor LLM applications, including guardrails and cost and latency control",
      "Deploy and operate models and LLM services with MLOps and LLMOps practices on the cloud",
      "Apply responsible AI, fairness, privacy and governance principles, including the DPDP Act and Rules",
      "Deliver an end to-end generative AI or machine learning product as a capstone"
    ],
    "curriculum": [
      {
        "number": "01",
        "title": "Month 1: Python, Mathematics and Data Foundations",
        "topics": [
          "Python for data work: NumPy, Pandas, Jupyter, Git and GitHub; SQL essentials",
          "Linear algebra, calculus and optimization for machine learning; probability and distributions; statistics and hypothesis testing",
          "Exploratory data analysis, visualization, data cleaning and feature preparation",
          "Lab: Data preparation and EDA on a real dataset; Assessment: Python and math test"
        ]
      },
      {
        "number": "02",
        "title": "Month 2: Machine Learning",
        "topics": [
          "Supervised learning: linear and logistic regression, decision trees, random forest, gradient boosting (XGBoost or LightGBM)",
          "Unsupervised learning: clustering, PCA; anomaly detection; time series forecasting basics",
          "Feature engineering, pipelines, cross validation, hyperparameter tuning, imbalanced data; metrics and error analysis; model interpretability",
          "Project: End to-end predictive model with a written business recommendation"
        ]
      },
      {
        "number": "03",
        "title": "Month 3: Deep Learning with PyTorch",
        "topics": [
          "Neural networks, backpropagation, optimizers, regularization, normalization; training loops, GPUs and experiment tracking",
          "Convolutional networks and transfer learning; sequence models; attention mechanism",
          "Computer vision applications; embeddings and representation learning",
          "Term 1 project: Deep learning model for a vision or text problem, with evaluation report"
        ]
      },
      {
        "number": "04",
        "title": "Month 4: Transformers and Large Language Models",
        "topics": [
          "Transformer architecture, tokenization, pretraining and scaling concepts; Hugging Face ecosystem",
          "Prompt engineering: zero shot, few shot, reasoning prompts, structured outputs",
          "Fine tuning: supervised fine tuning, parameter efficient methods (LoRA and QLoRA), preference based alignment concepts (for example RLHF and DPO)",
          "Evaluation of language models: benchmarks, human and LLM based evaluation, error analysis",
          "Lab: Fine tune an open model for a domain task and compare against prompting"
        ]
      },
      {
        "number": "05",
        "title": "Month 5: Generative AI Applications: RAG, Agents and Multimodal",
        "topics": [
          "Retrieval augmented generation: chunking, embeddings, vector databases, hybrid search, re ranking, evaluation of retrieval",
          "Tool and function calling, AI agents, workflow orchestration and multi agent patterns; connecting models to tools and data sources",
          "Multimodal generative models: image generation with diffusion models, vision language and speech models",
          "Application development: APIs and interfaces with FastAPI, Streamlit or Gradio",
          "Project: RAG assistant or agent for a business domain, with an evaluation report"
        ]
      },
      {
        "number": "06",
        "title": "Month 6: Deployment, Responsible AI and Capstone",
        "topics": [
          "MLOps and LLMOps: packaging with Docker, serving (including efficient LLM inference), MLflow, CI/CD, monitoring, drift, cost and latency management, cloud deployment",
          "Responsible AI: bias and fairness, safety and guardrails, prompt injection and data leak defenses, privacy and the DPDP Act and Rules, model documentation and AI governance",
          "Capstone: end to-end generative AI or machine learning product on a real or industry simulated problem, with deployment, evaluation, cost analysis and documentation",
          "Career readiness: portfolio, GitHub, resume, interview preparation; capstone demo and viva before an industry panel (online); placement support"
        ]
      }
    ],
    "careerRoles": [
      "Machine Learning Engineer",
      "Generative AI Engineer",
      "LLM Application Developer",
      "Applied AI Scientist (junior)",
      "AI Solutions Engineer"
    ],
    "faq": [
      {
        "q": "Who offers these advanced diplomas?",
        "a": "They are offered with Manipur International University (MIU), a UGC recognised university, through Learners Track. Each program page lists its duration and program fee."
      },
      {
        "q": "How long do the advanced diploma programs take?",
        "a": "Between 6 and 12 months, depending on the program. The exact duration is shown on each program page."
      },
      {
        "q": "How much do the advanced diplomas cost?",
        "a": "Program fees range from ₹47,000 to ₹80,000 depending on the program. The exact fee is shown on each program page."
      },
      {
        "q": "How do I enrol?",
        "a": "Book a free demo class or send an enquiry from the program page. A counsellor calls you back with eligibility, intake dates and the next steps."
      }
    ],
    "reviewed": false
  },
  {
    "slug": "advanced-certification-hrms",
    "name": "Advanced Certification in HRMS",
    "kind": "diploma",
    "track": "Business",
    "duration": "6 months",
    "mode": "Live online",
    "fee": "Fee on counselling call",
    "feeNumber": null,
    "image": "/img/diplomas/advanced-certification-hrms.webp",
    "awardedBy": "Manipur International University",
    "eligibility": "Graduate in any discipline (HR, Commerce, Management preferred), or HR, payroll, admin and operations professionals; no technical background required.",
    "tools": [
      "Zoho People",
      "Keka",
      "greytHR",
      "Workday",
      "SAP SuccessFactors",
      "Oracle HCM",
      "Excel",
      "Power BI",
      "HRMS reporting module",
      "E-signature tools",
      "Workflow and form builders",
      "Generative AI assistants"
    ],
    "outcomes": [
      "Explain HR functions, the employee lifecycle and how an HRMS supports each stage",
      "Configure core HR data, organization structures, workflows and employee self service in an HRMS",
      "Run recruitment, onboarding, attendance, leave and shift processes in the system",
      "Set up salary structures and process payroll with Indian statutory deductions and compliance filings",
      "Manage performance, learning, engagement and offboarding processes in the HRMS",
      "Apply Indian labour law, data protection and workplace compliance requirements to HR operations",
      "Plan and support an HRMS implementation: requirements, configuration, data migration, testing, integration and change management",
      "Build HR dashboards, use AI tools and automation responsibly, and deliver an HRMS project as a capstone"
    ],
    "curriculum": [
      {
        "number": "01",
        "title": "Month 1: HR Foundations and the HRMS Landscape",
        "topics": [
          "HR functions, roles and the employee lifecycle (hire to retire); HR policies and employee handbooks",
          "What an HRMS is: modules, architecture, cloud and SaaS models, HRMS versus HRIS and HCM; vendor landscape (for example Workday, SAP SuccessFactors, Oracle HCM and Indian platforms such as Zoho People, Keka and greytHR)",
          "Selecting an HRMS: requirements, business case, cost and vendor evaluation",
          "Excel for HR: formulas, lookups, PivotTables",
          "Deliverable: HRMS vendor comparison for a case company"
        ]
      },
      {
        "number": "02",
        "title": "Month 2: Core HR, Recruitment and Onboarding",
        "topics": [
          "Organization structure, positions, grades, locations; employee master data and documents; role based access",
          "Recruitment: manpower planning, job requisitions, applicant tracking, interview scheduling, offers and e signatures",
          "Onboarding: pre joining tasks, document collection and verification, induction, probation and confirmation, HR letters and templates",
          "Workflow and approval design",
          "Lab: Configure an organization and run a hire to-onboard cycle in the HRMS sandbox"
        ]
      },
      {
        "number": "03",
        "title": "Month 3: Attendance, Leave and Payroll",
        "topics": [
          "Attendance and time: shifts, rosters, biometric and mobile punch integration, regularization, overtime",
          "Leave management: leave types and policies, accruals, holidays, carry forward and encashment",
          "Payroll: CTC and salary structure design, earnings and deductions, reimbursements, loans and advances, variable pay",
          "Indian statutory components: PF, ESI, professional tax, TDS on salary, gratuity, bonus; payslips, payroll processing and reconciliation, full and final settlement",
          "Term 1 project: Configure policies and process a full monthly payroll cycle with statutory reports"
        ]
      },
      {
        "number": "04",
        "title": "Month 4: Performance, Learning, Engagement, Self Service and HR Compliance",
        "topics": [
          "Performance management: goals and OKRs, appraisal cycles, 360 degree feedback, ratings and calibration, increments and promotions",
          "Learning and development, succession and talent management; engagement surveys; exit management and offboarding",
          "Employee and manager self service, helpdesk, chatbots and HR service delivery",
          "HR compliance in India: labour codes and related statutes, Shops and Establishments, contract labour, minimum wages, POSH Act, registers and returns; record retention and audits",
          "Lab: Run an appraisal cycle and complete a compliance calendar for a case company"
        ]
      },
      {
        "number": "05",
        "title": "Month 5: HRMS Implementation, Integration and Security",
        "topics": [
          "Implementation lifecycle: discovery and requirements, configuration, data cleansing and migration, user acceptance testing, go live, hypercare",
          "Integrations: payroll to finance and accounting, biometric devices, ATS, single sign on, APIs and bulk uploads, reports",
          "Security and privacy: roles and permissions, audit trails, employee data protection under the DPDP Act and Rules, consent and retention, incident response",
          "Change management, training and adoption; vendor and support management; project management basics",
          "Deliverable: Implementation plan with test cases, migration checklist and data privacy controls"
        ]
      },
      {
        "number": "06",
        "title": "Month 6: HR Analytics, AI, Capstone and Career Readiness",
        "topics": [
          "HR metrics and dashboards: headcount, attrition, absenteeism, cost per hire, time to fill, payroll cost, engagement; Power BI or the HRMS reporting module",
          "AI and automation in HR: AI assistants for policies, job descriptions and HR queries, resume screening and bias risks, workflow automation and RPA, ethical and privacy limits",
          "Capstone: end to-end HRMS setup for a case organization (core HR, hiring, attendance, payroll, performance, compliance and dashboards), with documentation and a presentation",
          "Resume, LinkedIn and interview preparation; certification preparation; capstone viva before an industry panel (online); placement support"
        ]
      }
    ],
    "careerRoles": [
      "HRMS Executive or Analyst",
      "HR Operations Executive",
      "Payroll and Compliance Executive",
      "HRIS Administrator",
      "HRMS Implementation Consultant (junior)",
      "HR Analyst"
    ],
    "faq": [
      {
        "q": "Who offers these advanced diplomas?",
        "a": "They are offered with Manipur International University (MIU), a UGC recognised university, through Learners Track. Each program page lists its duration and program fee."
      },
      {
        "q": "How long do the advanced diploma programs take?",
        "a": "Between 6 and 12 months, depending on the program. The exact duration is shown on each program page."
      },
      {
        "q": "How much do the advanced diplomas cost?",
        "a": "Program fees range from ₹47,000 to ₹80,000 depending on the program. The exact fee is shown on each program page."
      },
      {
        "q": "How do I enrol?",
        "a": "Book a free demo class or send an enquiry from the program page. A counsellor calls you back with eligibility, intake dates and the next steps."
      }
    ],
    "reviewed": false
  }
];
