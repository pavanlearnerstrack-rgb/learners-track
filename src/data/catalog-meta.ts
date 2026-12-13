// Lightweight catalog metadata for shared client bundles (excludes full curriculum/FAQ payloads)
export interface DiplomaMeta {
  slug: string;
  name: string;
  track: "Development" | "Data & AI" | "Engineering" | "Security" | "Business" | "Science";
  duration: string;
  mode: string;
  fee: string;
  feeNumber: number | null;
  image: string;
  tools: string[];
  firstOutcome: string;
}

export interface MiuMeta {
  slug: string;
  name: string;
  category: string;
  fee: string;
  summary: string;
  toolsAndEquipments: string[];
}

export const diplomaMeta: DiplomaMeta[] = [
  {
    "slug": "advanced-diploma-data-analytics",
    "name": "Advanced Diploma in Data Analytics",
    "track": "Data & AI",
    "duration": "12 months",
    "mode": "Live online or hybrid",
    "fee": "₹75,000",
    "feeNumber": 75000,
    "image": "/img/courses/powerbi.webp",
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
    "firstOutcome": "Collect, clean, model and validate data from multiple sources"
  },
  {
    "slug": "advanced-diploma-web-technologies",
    "name": "Advanced Diploma in Web Technologies",
    "track": "Development",
    "duration": "9 months",
    "mode": "Live online or hybrid",
    "fee": "₹72,000",
    "feeNumber": 72000,
    "image": "/img/courses/frontenddev.webp",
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
    "firstOutcome": "Build responsive, accessible websites using semantic HTML5, CSS3 and modern JavaScript"
  },
  {
    "slug": "banking-financial-services-insurance-bfsi",
    "name": "Banking, Financial Services and Insurance (BFSI)",
    "track": "Business",
    "duration": "12 months",
    "mode": "Live online or hybrid",
    "fee": "₹65,000",
    "feeNumber": 65000,
    "image": "/img/courses/financialmanagement.webp",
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
    "firstOutcome": "Explain the structure of the Indian financial system and the roles of RBI, SEBI, IRDAI, PFRDA and other regulators"
  },
  {
    "slug": "advanced-diploma-iot-programming-big-data",
    "name": "Advanced Diploma in IoT Programming and Big Data for Professionals",
    "track": "Engineering",
    "duration": "12 months",
    "mode": "Live online on weekends and evenings, or hybrid",
    "fee": "₹79,000",
    "feeNumber": 79000,
    "image": "/img/courses/iot.webp",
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
    "firstOutcome": "Program microcontrollers and single board computers and interface sensors and actuators (C/C++, MicroPython, Python)"
  },
  {
    "slug": "advanced-diploma-ecommerce-digital-marketing",
    "name": "Advanced Diploma in E-commerce and Digital Marketing",
    "track": "Business",
    "duration": "9 months",
    "mode": "Live online",
    "fee": "₹55,000",
    "feeNumber": 55000,
    "image": "/img/courses/digitalmarketing.webp",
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
    "firstOutcome": "Plan integrated digital marketing strategies from customer research, personas and funnels"
  },
  {
    "slug": "advanced-diploma-robotics-artificial-intelligence",
    "name": "Advanced Diploma in Robotics with Artificial Intelligence",
    "track": "Engineering",
    "duration": "12 months",
    "mode": "Live online, with a robotics kit sent to you",
    "fee": "₹75,000",
    "feeNumber": 75000,
    "image": "/img/courses/robotics.webp",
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
    "firstOutcome": "Program microcontrollers and interface sensors, motors and actuators in robotic systems"
  },
  {
    "slug": "diploma-business-analytics",
    "name": "Diploma in Business Analytics",
    "track": "Data & AI",
    "duration": "12 months",
    "mode": "Live online",
    "fee": "₹80,000",
    "feeNumber": 80000,
    "image": "/img/courses/datascience.webp",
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
    "firstOutcome": "Frame business problems, define KPIs and structure analyses that support decisions"
  },
  {
    "slug": "mobile-app-development",
    "name": "Mobile App Development (Kotlin, Swift, Dart, JavaScript)",
    "track": "Development",
    "duration": "12 months",
    "mode": "Live online",
    "fee": "₹68,000",
    "feeNumber": 68000,
    "image": "/img/courses/javaprogramming.webp",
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
    "firstOutcome": "Design clean, accessible mobile interfaces following Material Design and Apple Human Interface Guidelines"
  },
  {
    "slug": "mern-stack-development",
    "name": "MERN Stack Development",
    "track": "Development",
    "duration": "9 months",
    "mode": "Live online",
    "fee": "₹72,000",
    "feeNumber": 72000,
    "image": "/img/courses/fullstackdev-course.webp",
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
    "firstOutcome": "Build responsive, accessible interfaces with HTML5, CSS3 and modern JavaScript and TypeScript"
  },
  {
    "slug": "advanced-diploma-data-science-artificial-intelligence",
    "name": "Advanced Diploma in Data Science and Artificial Intelligence",
    "track": "Data & AI",
    "duration": "9 months",
    "mode": "Live online",
    "fee": "₹60,000",
    "feeNumber": 60000,
    "image": "/img/courses/deeplearning.webp",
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
    "firstOutcome": "Collect, clean, explore and visualize data using Python, SQL and standard libraries"
  },
  {
    "slug": "advanced-diploma-cloud-computing-devops",
    "name": "Advanced Diploma in Cloud Computing and DevOps",
    "track": "Engineering",
    "duration": "9 months",
    "mode": "Live online",
    "fee": "₹65,000",
    "feeNumber": 65000,
    "image": "/img/courses/aws.webp",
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
    "firstOutcome": "Administer Linux systems, networks and scripts that underpin cloud infrastructure"
  },
  {
    "slug": "master-generative-ai-machine-learning",
    "name": "Master in Generative AI and Machine Learning",
    "track": "Data & AI",
    "duration": "6 months",
    "mode": "Live online",
    "fee": "₹47,000",
    "feeNumber": 47000,
    "image": "/img/courses/generativeai.webp",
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
    "firstOutcome": "Apply mathematics, statistics and Python to prepare data and build, evaluate and tune machine learning models"
  },
  {
    "slug": "advanced-certification-hrms",
    "name": "Advanced Certification in HRMS",
    "track": "Business",
    "duration": "6 months",
    "mode": "Live online",
    "fee": "Fee on counselling call",
    "feeNumber": null,
    "image": "/img/courses/humanresource.webp",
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
    "firstOutcome": "Explain HR functions, the employee lifecycle and how an HRMS supports each stage"
  }
];

export const miuMeta: MiuMeta[] = [
  {
    "slug": "medical-imaging-technology",
    "name": "Medical Imaging Technology",
    "category": "Health and allied sciences",
    "fee": "₹1,80,000",
    "summary": "Comprehensive clinical diagnostic radiography, MRI scan protocols, CT scan tomography, ultrasound instrumentation, and radiation protection standards.",
    "toolsAndEquipments": [
      "X-Ray Instrumentation",
      "Multislice CT Scanners",
      "High-Field MRI Systems",
      "PACS / DICOM Networks",
      "Doppler Ultrasound",
      "Lead Shielding & Dosimeters"
    ]
  },
  {
    "slug": "critical-care-technology",
    "name": "Critical Care Technology",
    "category": "Health and allied sciences",
    "fee": "₹1,80,000",
    "summary": "Intensive care unit patient monitoring, mechanical ventilator operation, emergency resuscitation, cardiac life support, and bedside diagnostic interventions.",
    "toolsAndEquipments": [
      "Mechanical Ventilators (Invasive/Non-Invasive)",
      "Multi-Para Patient Monitors",
      "ABG Analyzers",
      "Defibrillators & Pacemakers",
      "Infusion & Syringe Pumps",
      "ECMO Basics & Central Line Assists"
    ]
  },
  {
    "slug": "dialysis-technology",
    "name": "Dialysis Technology",
    "category": "Health and allied sciences",
    "fee": "₹1,80,000",
    "summary": "Hemodialysis system operation, peritoneal dialysis protocols, vascular access cannulation, water treatment plant maintenance, and nephrological clinical care.",
    "toolsAndEquipments": [
      "Hemodialysis Machines (Fresenius, Gambro)",
      "RO Water Purification Plants",
      "Dialyzer Reprocessing Systems",
      "AV Fistula Cannulation Kits",
      "Peritoneal Dialysis Cyclers",
      "CRRT Machines for ICU Dialysis"
    ]
  },
  {
    "slug": "pharmaceutical-chemistry",
    "name": "Pharmaceutical Chemistry",
    "category": "Health and allied sciences",
    "fee": "₹1,80,000",
    "summary": "Drug formulation synthesis, analytical chromatography, HPLC testing, quality control testing, and pharmaceutical industrial compliance.",
    "toolsAndEquipments": [
      "High Performance Liquid Chromatography (HPLC)",
      "UV-Visible Spectrophotometers",
      "FTIR Spectroscopy Instruments",
      "Dissolution Apparatus & Disintegration Testers",
      "Karl Fischer Titrators",
      "GMP Cleanroom Laminar Air Flows"
    ]
  },
  {
    "slug": "it-ites-software-development",
    "name": "IT/ITES/Software Development",
    "category": "Computing and IT",
    "fee": "₹1,80,000",
    "summary": "Enterprise software application development, Java/C#, web technologies, database architecture, and IT-enabled business processes.",
    "toolsAndEquipments": [
      "Java / Spring Boot",
      "C# / .NET Core",
      "PostgreSQL & MongoDB",
      "Git & GitHub Actions",
      "Docker & Kubernetes",
      "RESTful APIs & Postman"
    ]
  },
  {
    "slug": "web-technologies",
    "name": "Web Technologies",
    "category": "Computing and IT",
    "fee": "₹1,80,000",
    "summary": "Full stack web architecture, TypeScript, modern frontend frameworks, cloud deployment, serverless backends, and headless CMS integrations.",
    "toolsAndEquipments": [
      "TypeScript & JavaScript (ESNext)",
      "React.js, Next.js & Vue",
      "Node.js & Express / NestJS",
      "Tailwind CSS & Modern CSS",
      "PostgreSQL, Supabase & Prisma",
      "Vercel, AWS & Cloudflare Workers"
    ]
  },
  {
    "slug": "information-technology",
    "name": "Information Technology",
    "category": "Computing and IT",
    "fee": "₹1,80,000",
    "summary": "Network administration, cloud infrastructure, systems security, Linux server management, and enterprise database operations.",
    "toolsAndEquipments": [
      "Cisco Packet Tracer / Routers & Switches",
      "Linux (RHEL, Ubuntu Server)",
      "Windows Server & Active Directory",
      "VMware & Hyper-V Virtualization",
      "Wireshark Network Analyzer",
      "AWS & Azure Cloud Portals"
    ]
  },
  {
    "slug": "computer-sciences-ites",
    "name": "Computer Sciences and ITES",
    "category": "Computing and IT",
    "fee": "₹1,80,000",
    "summary": "Computer science theory, algorithm optimization, software engineering lifecycles, database management, and IT enabled business process operations.",
    "toolsAndEquipments": [
      "Python, C++ & Java",
      "SQL & Enterprise ERP Tools",
      "Jira & Confluence Agile Suites",
      "CRM Systems (Salesforce, Zoho)",
      "Automated Testing Frameworks",
      "Linux Workstations"
    ]
  },
  {
    "slug": "data-analytics",
    "name": "Data Analytics",
    "category": "Data, AI and robotics",
    "fee": "₹1,80,000",
    "summary": "Statistical data analysis, quantitative forecasting, business intelligence visualization, Power BI, Tableau, Python, and automated ETL data pipelines.",
    "toolsAndEquipments": [
      "Python (Pandas, NumPy, Matplotlib)",
      "SQL (PostgreSQL, BigQuery, Snowflake)",
      "Microsoft Power BI & DAX",
      "Tableau Desktop",
      "Excel & Advanced Financial Modeling",
      "Apache Airflow & ETL Tools"
    ]
  },
  {
    "slug": "machine-learning-ai",
    "name": "Machine Learning and AI",
    "category": "Data, AI and robotics",
    "fee": "₹1,80,000",
    "summary": "Deep neural networks, natural language processing, predictive algorithm modeling, computer vision, PyTorch, TensorFlow, and AI system engineering.",
    "toolsAndEquipments": [
      "Python, NumPy & Scikit-Learn",
      "PyTorch & TensorFlow",
      "Hugging Face & Transformer Libraries",
      "OpenCV Computer Vision",
      "Docker, MLflow & FastAPI",
      "NVIDIA GPU Compute Clusters"
    ]
  },
  {
    "slug": "robotics-artificial-intelligence",
    "name": "Robotics and Artificial Intelligence",
    "category": "Data, AI and robotics",
    "fee": "₹1,80,000",
    "summary": "Autonomous robot navigation, kinematics, ROS, machine learning computer vision, embedded sensors, actuators, and industrial automation.",
    "toolsAndEquipments": [
      "Robot Operating System (ROS 2)",
      "Gazebo & RViz Simulation Tools",
      "LiDAR, Sonar & Depth Cameras",
      "Raspberry Pi, Arduino & Jetson Nano",
      "DC, Stepper & Servo Motors",
      "Python & C++ for Embedded Systems"
    ]
  },
  {
    "slug": "iot-programming-and-big-data",
    "name": "IOT Programming and Big Data",
    "category": "Data, AI and robotics",
    "fee": "₹1,80,000",
    "summary": "Connected edge computing, sensor telemetry, large-scale stream data processing, MQTT protocols, cloud IoT platforms, and industrial big data architecture.",
    "toolsAndEquipments": [
      "ESP32 & Raspberry Pi 4",
      "MQTT & CoAP Protocols",
      "AWS IoT Core / Azure IoT",
      "Apache Kafka & Apache Spark",
      "InfluxDB & Time Series Databases",
      "Python & C++ Firmware"
    ]
  }
];
