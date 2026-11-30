import { CourseDetailContent } from "./types";

export const securityBusinessSciencePrograms: CourseDetailContent[] = [
  // 17. Cyber Security and Ethical Hacking
  {
    slug: "cyber-security-and-ethical-hacking",
    name: "Cyber Security and Ethical Hacking",
    track: "Security",
    oneSentenceOutcome: "Master network penetration testing, web application security auditing, vulnerability assessment, cryptography, and digital forensics with Kali Linux.",
    whoIsThisFor: [
      "IT professionals, network administrators, and graduates seeking cybersecurity analyst roles",
      "Developers wanting to secure their codebases and understand offensive exploitation techniques",
      "Aspiring ethical hackers preparing for industry security certifications like CEH and CompTIA Security+",
    ],
    prerequisites: "Basic understanding of computer networks (TCP/IP, ports, DNS) and operating systems. No prior hacking experience required.",
    outcomes: [
      "Conduct systematic reconnaissance, network scanning, and port mapping with Nmap and Wireshark",
      "Audit web applications for OWASP Top 10 vulnerabilities including SQL injection and XSS using Burp Suite",
      "Execute controlled penetration tests using the Metasploit framework within isolated lab environments",
      "Analyze network packet captures to detect intrusion attempts, malware beacons, and exfiltration",
      "Implement defensive security controls including firewalls, intrusion detection systems, and access policies",
      "Formulate formal vulnerability assessment reports and executive risk remediation summaries",
    ],
    curriculum: [
      {
        title: "Module 1: Cybersecurity Foundations, Linux, and Networking",
        topics: ["The CIA triad: Confidentiality, Integrity, Availability", "TCP/IP protocol suite, subnetting, and three way handshakes", "Kali Linux terminal navigation, permissions, and bash scripting", "Ethical hacking legal boundaries and compliance frameworks"],
        tools: ["Kali Linux", "Bash", "Terminal"],
        miniOutcome: "Operate a specialized penetration testing OS and map network protocol transactions.",
      },
      {
        title: "Module 2: Reconnaissance, Network Scanning, and Enumeration",
        topics: ["Passive reconnaissance: OSINT, whois, DNS interrogation", "Active scanning: Nmap TCP SYN, UDP, and service version probes", "NSE (Nmap Scripting Engine) vulnerability scripts", "Enumerating NetBIOS, SMB, and SNMP services"],
        tools: ["Nmap", "Wireshark", "Maltego"],
        miniOutcome: "Discover live network assets, open ports, running services, and unpatched vulnerabilities.",
      },
      {
        title: "Module 3: Web Application Vulnerabilities (OWASP Top 10)",
        topics: ["HTTP proxy interception and request tampering with Burp Suite", "SQL Injection (SQLi): in band, blind, and time based attacks", "Cross Site Scripting (XSS): stored, reflected, and DOM based", "Broken authentication, IDOR, and Cross Site Request Forgery (CSRF)"],
        tools: ["Burp Suite Community", "OWASP Juice Shop", "DVWA"],
        miniOutcome: "Identify, exploit, and remediate critical security flaws in live commercial web applications.",
      },
      {
        title: "Module 4: System Exploitation and Privilege Escalation",
        topics: ["Metasploit framework architecture: modules, payloads, and handlers", "Exploiting vulnerable Windows and Linux services", "Linux privilege escalation: sudo rights, SUID binaries, cron jobs", "Windows privilege escalation: unquoted service paths and registry tokens"],
        tools: ["Metasploit", "LinPEAS", "WinPEAS"],
        miniOutcome: "Gain initial foothold access and elevate user privileges to root administrator level.",
      },
      {
        title: "Module 5: Cryptography, Wireless Security, and Social Engineering",
        topics: ["Symmetric versus asymmetric encryption (AES, RSA)", "Hashing algorithms (SHA-256) and password cracking with John the Ripper / Hashcat", "WPA2/WPA3 wireless handshake capture and analysis", "Phishing simulations and credential harvesting awareness"],
        tools: ["Hashcat", "John the Ripper", "Aircrack-ng"],
        miniOutcome: "Audit wireless network security and evaluate organization vulnerability to credential theft.",
      },
      {
        title: "Module 6: Defensive Security, Incident Response, and Reporting",
        topics: ["Snort Intrusion Detection System (IDS) configuration", "Analyzing log telemetry and security incident triage", "Digital forensics fundamentals and memory acquisition", "Writing professional penetration test reports and remediation roadmaps"],
        tools: ["Snort", "Wireshark", "Volatility"],
        miniOutcome: "Deliver an executive ready penetration testing report with actionable defensive remediations.",
      },
    ],
    toolsDetailed: [
      { name: "Kali Linux", purpose: "Debian derived Linux distribution bundled with hundreds of offensive security utilities" },
      { name: "Nmap", purpose: "Network exploration and vulnerability scanner mapping live hosts and open listening ports" },
      { name: "Wireshark", purpose: "Packet analysis tool capturing and inspecting network traffic across all protocol layers" },
      { name: "Burp Suite", purpose: "Leading proxy suite for testing web application security and intercepting HTTP requests" },
      { name: "Metasploit", purpose: "Penetration testing platform for developing, testing, and executing exploit code" },
    ],
    projects: [
      {
        title: "Enterprise Corporate Network Penetration Test",
        brief: "Simulated penetration test of a multi subnet enterprise network identifying unpatched domain controllers and privilege escalation paths.",
        techStack: ["Kali Linux", "Nmap", "Metasploit", "Wireshark"],
      },
      {
        title: "E Commerce Web Application Security Audit (OWASP)",
        brief: "Comprehensive vulnerability assessment of a mock retail banking portal identifying SQLi and IDOR flaws with documented proof of concepts.",
        techStack: ["Burp Suite", "SQLMap", "OWASP ZAP", "Python"],
      },
      {
        title: "Malware Beacon Analysis and Incident Response Drill",
        brief: "Digital forensic triage of an infected corporate workstation identifying command and control IP addresses and timeline reconstruction.",
        techStack: ["Wireshark", "Volatility", "Snort", "Autopsy"],
      },
    ],
    careerPaths: [
      { role: "Cybersecurity Analyst", description: "Monitors networks, analyzes alerts, and defends against incoming cyber threats." },
      { role: "Penetration Tester / Ethical Hacker", description: "Simulates cyber attacks to uncover security vulnerabilities before malicious actors." },
      { role: "Security Operations Center (SOC) Analyst", description: "Investigates security alarms and manages real time corporate incident responses." },
      { role: "Vulnerability Assessment Specialist", description: "Audits software codebases, servers, and networks against compliance benchmarks." },
    ],
    faq: [
      { question: "Is ethical hacking legal to practice?", answer: "Yes, provided it is conducted with authorization. All course exercises take place inside isolated private virtual labs (DVWA, Juice Shop, Hack The Box) with strict adherence to cyber laws." },
      { question: "Do I need coding skills before joining?", answer: "Extensive coding is not required to start. We teach the necessary Linux commands, networking fundamentals, and Python scripting from scratch." },
      { question: "Does the program prepare me for certifications like CEH?", answer: "Yes. The curriculum directly aligns with the domain knowledge evaluated in the Certified Ethical Hacker (CEH) and CompTIA Security+ exams." },
    ],
    reviewed: false,
  },

  // 18. Digital Marketing
  {
    slug: "digital-marketing",
    name: "Digital Marketing",
    track: "Business",
    oneSentenceOutcome: "Master search engine optimization (SEO), Google and Meta performance advertising, conversion rate optimization, and multichannel marketing analytics.",
    whoIsThisFor: [
      "Graduates and marketing students looking to break into digital agencies, brands, and startups",
      "Business owners and entrepreneurs seeking to generate scalable leads and online revenue",
      "Traditional marketing professionals looking to master modern algorithmic performance channels",
    ],
    prerequisites: "Basic computer and internet literacy. No prior marketing or technical background required.",
    outcomes: [
      "Execute keyword research, on page optimization, and technical SEO audits with SEMrush and Ahrefs",
      "Set up, manage, and optimize paid search campaigns on Google Ads with high Quality Scores",
      "Launch targeted performance advertising campaigns across Meta (Facebook & Instagram) platforms",
      "Track multi channel conversion funnels and user acquisition cohorts with Google Analytics 4 (GA4)",
      "Design automated email marketing nurturing workflows with Mailchimp and HubSpot",
      "Formulate data driven digital marketing strategies calculating Customer Acquisition Cost (CAC) and ROAS",
    ],
    curriculum: [
      {
        title: "Module 1: Digital Marketing Strategy and Audience Personas",
        topics: ["Inbound versus outbound marketing frameworks", "Customer journey mapping: awareness, consideration, decision", "Defining Ideal Customer Profiles (ICPs) and buyer personas", "Competitor market research and positioning strategies"],
        tools: ["HubSpot Tools", "Google Trends", "Canva"],
        miniOutcome: "Formulate a comprehensive multichannel marketing strategy tailored to specific audience segments.",
      },
      {
        title: "Module 2: Search Engine Optimization (SEO) & Content Strategy",
        topics: ["How search engine crawlers and indexing algorithms operate", "Keyword research and search intent mapping", "On page SEO: title tags, meta descriptions, header tags, and URLs", "Content creation frameworks and blog content calendars"],
        tools: ["SEMrush", "Ahrefs", "Google Search Console"],
        miniOutcome: "Optimize web pages to achieve organic rankings for competitive commercial keywords.",
      },
      {
        title: "Module 3: Technical SEO and Off Page Link Building",
        topics: ["Site speed optimization, Core Web Vitals, and mobile usability", "XML sitemaps, robots.txt directives, and canonical tags", "High authority link building: guest outreach, PR, and broken link tactics", "Local SEO: Google Business Profile optimization and citations"],
        tools: ["Google Search Console", "Screaming Frog", "SEMrush"],
        miniOutcome: "Conduct deep technical site audits identifying indexation errors and broken backlink structures.",
      },
      {
        title: "Module 4: Google Ads Search, Display, and Video Campaigns",
        topics: ["Google Ads account hierarchy and keyword match types", "Quality Score mechanics: ad relevance, CTR, and landing page experience", "Writing high converting responsive search ads (RSAs)", "Display network remarketing and YouTube video ad setup"],
        tools: ["Google Ads", "Google Keyword Planner"],
        miniOutcome: "Launch positive ROI Google Search campaigns with optimized bidding and negative keyword lists.",
      },
      {
        title: "Module 5: Meta Advertising (Facebook & Instagram Ads)",
        topics: ["Meta Business Suite and Ads Manager configuration", "Meta Pixel installation, standard events, and Conversions API", "Audience targeting: core, custom, and lookalike audiences", "A/B creative testing: video hooks, copy angles, and carousel formats"],
        tools: ["Meta Ads Manager", "Meta Pixel", "Canva"],
        miniOutcome: "Scale performance ad campaigns on Instagram and Facebook achieving targeted Return on Ad Spend (ROAS).",
      },
      {
        title: "Module 6: Web Analytics, Email Automation, and Capstone",
        topics: ["Google Analytics 4 (GA4) event measurement and exploration reports", "UTM tagging and multi touch attribution modeling", "Email marketing automation: lead magnets, drip funnels, and segmentation", "Comprehensive digital marketing capstone pitch defense"],
        tools: ["Google Analytics 4", "Mailchimp", "Looker Studio"],
        miniOutcome: "Build an automated lead generation funnel tracked by end to end revenue attribution dashboards.",
      },
    ],
    toolsDetailed: [
      { name: "Google Analytics 4 (GA4)", purpose: "Next generation analytics measuring traffic streams, events, and conversion funnels" },
      { name: "Google Ads", purpose: "Paid search, display, and video advertising platform capturing active search intent" },
      { name: "Meta Ads Manager", purpose: "Targeted advertising platform reaching billions of consumers across Instagram and Facebook" },
      { name: "SEMrush", purpose: "Comprehensive digital marketing suite for keyword research, backlink audits, and competitor analysis" },
      { name: "Mailchimp", purpose: "Marketing automation platform for email campaigns, list segmentation, and drip funnels" },
    ],
    projects: [
      {
        title: "End to End D2C Brand Customer Acquisition Strategy",
        brief: "Multi channel digital launch plan for an organic skincare brand combining organic SEO content, Meta lookalike ads, and email welcome drips.",
        techStack: ["Meta Ads Manager", "Google Analytics 4", "Mailchimp", "SEMrush"],
      },
      {
        title: "B2B SaaS Lead Generation and Search Advertising Campaign",
        brief: "Structured Google Search campaign targeting enterprise decision makers with landing page A/B tests and negative keyword lists.",
        techStack: ["Google Ads", "Google Search Console", "Looker Studio"],
      },
      {
        title: "Comprehensive Technical SEO Audit and Ranking Recovery",
        brief: "Full site health audit of a 500 page publishing website resolving canonical loops, duplicate descriptions, and Core Web Vitals issues.",
        techStack: ["Screaming Frog", "Ahrefs", "Google Search Console"],
      },
    ],
    careerPaths: [
      { role: "Digital Marketing Specialist", description: "Oversees multi channel campaigns across paid ads, SEO, and social channels." },
      { role: "Performance Marketing Manager", description: "Manages paid acquisition ad spend on Google and Meta optimizing for ROAS." },
      { role: "SEO Strategist", description: "Increases organic website visibility and traffic through technical audits and content." },
      { role: "Growth Marketing Associate", description: "Experiments with funnels, onboarding sequences, and viral referral loops." },
    ],
    faq: [
      { question: "Will I learn how to manage real advertising budgets?", answer: "Yes, you will set up and navigate actual Google Ads and Meta Ads Manager accounts, learning budget pacing, bid strategies, and ROAS optimization." },
      { question: "Is coding required for digital marketing?", answer: "No coding is required. While we teach basic HTML tag placement for analytics tracking (Google Tag Manager), everything is non technical and accessible." },
      { question: "Does the course cover Google Analytics 4 (GA4)?", answer: "Yes, Module 6 provides thorough training on GA4 event tracking, custom dimensions, and Looker Studio dashboards." },
    ],
    reviewed: false,
  },

  // 19. Financial Management & Investment Banking
  {
    slug: "finance",
    name: "Financial Management & Investment Banking",
    track: "Business",
    oneSentenceOutcome: "Master corporate financial statements, Discounted Cash Flow (DCF) valuation, three statement financial modeling in Excel, and M&A transaction analysis.",
    whoIsThisFor: [
      "Commerce, finance, BBA, and MBA graduates seeking corporate finance and investment banking roles",
      "Chartered accountants and financial analysts wanting to build Wall Street grade dynamic Excel models",
      "Engineers transitioning into quantitative finance, private equity, and venture capital evaluation",
    ],
    prerequisites: "Understanding of basic accounting concepts (Debit/Credit, Revenue/Expense) and familiarity with Microsoft Excel.",
    outcomes: [
      "Interpret and interconnect the three primary financial statements: Income Statement, Balance Sheet, and Cash Flows",
      "Construct dynamic, error free three statement corporate financial models from blank Excel sheets",
      "Value private and public corporations using Discounted Cash Flow (DCF) and Weighted Average Cost of Capital (WACC)",
      "Perform market trading comparables (Comps) and precedent transaction valuation analysis",
      "Model debt schedules, working capital cycles, and capital expenditure schedules",
      "Prepare investment committee presentation decks and M&A transaction pitch books",
    ],
    curriculum: [
      {
        title: "Module 1: Financial Accounting Principles and Financial Statement Linkages",
        topics: ["Income statement mechanics: revenue recognition, COGS, EBITDA, net income", "Balance sheet accounts: working capital, PP&E, debt, and equity", "Cash flow statement derivation: operating, investing, financing", "Circular linkages connecting Net Income to Cash and Retained Earnings"],
        tools: ["Microsoft Excel", "Financial Statements"],
        miniOutcome: "Audit corporate annual reports and dynamically connect the three financial statements in Excel.",
      },
      {
        title: "Module 2: Advanced Excel for Financial Modeling",
        topics: ["Keyboard navigation, formula efficiency, and eliminating mouse dependency", "Lookup functions: INDEX/MATCH, XLOOKUP, OFFSET", "Dynamic switches: CHOOSE, IF, nested logic", "Sensitivity tables, scenario managers, and conditional formatting"],
        tools: ["Microsoft Excel 365", "Data Tables"],
        miniOutcome: "Build keyboard driven Excel models with clean formatting and dynamic scenario toggles.",
      },
      {
        title: "Module 3: Dynamic Three Statement Financial Modeling",
        topics: ["Historical data input and financial ratio normalization", "Projecting revenues: bottom up and top down drivers", "Cost forecasting, working capital schedules, and depreciation waterfall", "Debt schedule and interest payment circularity breaker"],
        tools: ["Microsoft Excel", "Financial Models"],
        miniOutcome: "Construct a dynamic five year projection model with balanced balance sheets across all forecast years.",
      },
      {
        title: "Module 4: Valuation Methodology 1: Discounted Cash Flow (DCF)",
        topics: ["Free Cash Flow to Firm (FCFF) versus Free Cash Flow to Equity (FCFE)", "Calculating Cost of Equity (CAPM) and Cost of Debt", "Weighted Average Cost of Capital (WACC) computation", "Terminal value methods: Gordon Growth versus Exit Multiple"],
        tools: ["Excel", "CAPM Models"],
        miniOutcome: "Determine the intrinsic enterprise and equity value of a corporation with sensitivity matrix analysis.",
      },
      {
        title: "Module 5: Valuation Methodology 2: Relative and Market Valuation",
        topics: ["Comparable company analysis (Trading Comps): EV/EBITDA, P/E, EV/Sales", "Selecting peer groups and cleaning non recurring items", "Precedent transaction analysis and acquisition control premiums", "Building valuation football field summary charts"],
        tools: ["Excel", "Capital IQ / Bloomberg principles"],
        miniOutcome: "Synthesize trading comps and precedent transaction multiples into an executive valuation summary.",
      },
      {
        title: "Module 6: Mergers & Acquisitions (M&A) and Transaction Pitching",
        topics: ["M&A transaction mechanics: stock versus cash considerations", "Pro forma consolidation and accretion/dilution analysis", "Synergy modeling: revenue versus cost synergies", "Investment banking pitch book structuring and capstone defense"],
        tools: ["Excel", "PowerPoint", "M&A Models"],
        miniOutcome: "Evaluate whether a corporate takeover creates shareholder value and defend findings in an investment memo.",
      },
    ],
    toolsDetailed: [
      { name: "Microsoft Excel", purpose: "The core computational canvas for building dynamic corporate models and valuations" },
      { name: "Financial Modeling", purpose: "Methodology translating operational hypotheses into quantitative financial forecasts" },
      { name: "DCF Valuation", purpose: "Fundamental valuation approach discounting projected free cash flows to current net present value" },
      { name: "Tableau & Power BI", purpose: "Visualizing corporate variance metrics and capital expenditure performance" },
      { name: "M&A Analysis", purpose: "Evaluating corporate merger accretion, synergy realization, and balance sheet consolidation" },
    ],
    projects: [
      {
        title: "Comprehensive DCF and Relative Valuation of a Listed Tech Firm",
        brief: "Five year operating model and Discounted Cash Flow valuation of a publicly traded enterprise software company with WACC sensitivity tables.",
        techStack: ["Excel", "DCF Model", "Trading Comps", "Football Field"],
      },
      {
        title: "Cross Border Corporate Acquisition Accretion / Dilution Model",
        brief: "M&A merger model evaluating a 50/50 cash and stock takeover, estimating EPS accretion, and calculating goodwill on acquisition.",
        techStack: ["Excel M&A Suite", "Pro Forma Balance Sheet", "Sensitivity Analysis"],
      },
      {
        title: "Private Equity Leveraged Buyout (LBO) Debt Schedule and Return Model",
        brief: "Three tier debt repayment waterfall analyzing sponsor Internal Rate of Return (IRR) under multiple exit timeline scenarios.",
        techStack: ["Excel", "LBO Model", "IRR Analysis"],
      },
    ],
    careerPaths: [
      { role: "Investment Banking Analyst", description: "Builds valuation models, pitch books, and transaction collateral for M&A advisory." },
      { role: "Corporate Financial Analyst", description: "Forecasts business unit budgets, evaluates capital projects, and reports variances." },
      { role: "Equity Research Associate", description: "Models company earnings, industry trends, and publishes investment recommendations." },
      { role: "Private Equity Analyst", description: "Evaluates acquisition targets, conducts financial due diligence, and projects returns." },
    ],
    faq: [
      { question: "Is advanced mathematics or coding required for this course?", answer: "No. Investment banking modeling relies on arithmetic, financial logic, accounting intuition, and structured Excel formulas rather than complex calculus or programming." },
      { question: "Will I learn how to build models from completely blank spreadsheets?", answer: "Yes. Every student builds their models from scratch without pre filled templates, developing authentic muscle memory for banking interviews." },
      { question: "Does this program cover both public and private company valuation?", answer: "Yes, you will master Discounted Cash Flow (intrinsic value) and comparable company analysis (market relative value)." },
    ],
    reviewed: false,
  },

  // 20. Human Resource Management
  {
    slug: "human-resource",
    name: "Human Resource Management",
    track: "Business",
    oneSentenceOutcome: "Master strategic talent acquisition, HR analytics, compensation and benefits design, performance management systems, and employment law compliance.",
    whoIsThisFor: [
      "Graduates seeking careers as HR generalists, talent acquisition specialists, or HR analysts",
      "Corporate professionals looking to modernize their people operations using modern HRMS tools",
      "Team leads and managers wanting to understand performance management, retention, and labour laws",
    ],
    prerequisites: "Good interpersonal communication skills and business interest. No prior HR background required.",
    outcomes: [
      "Manage full cycle talent acquisition from sourcing and screening to offers and onboarding",
      "Design structured competency based interview rubrics to minimize hiring bias",
      "Formulate competitive compensation and benefits frameworks including salary banding and ESOPs",
      "Implement performance appraisal frameworks using Objectives and Key Results (OKRs) and KPIs",
      "Analyze employee retention, attrition drivers, and workforce diversity metrics using HR analytics",
      "Ensure compliance with Indian labour codes, POSH regulations, and statutory workplace mandates",
    ],
    curriculum: [
      {
        title: "Module 1: Strategic HR Management and Organizational Structure",
        topics: ["The evolution of human resources from administrative personnel to strategic partner", "Aligning talent strategy with overall corporate goals", "Organizational design: functional, matrix, and flat structures", "HR metrics that matter: headcount, time to hire, cost per hire"],
        tools: ["HR Dashboards", "Org Chart Tools"],
        miniOutcome: "Align workforce headcounts and departmental structures with multi year corporate growth targets.",
      },
      {
        title: "Module 2: Full Lifecycle Talent Acquisition and Sourcing",
        topics: ["Job description creation and competency profiling", "Candidate sourcing channels: LinkedIn Recruiter, job boards, referrals", "Boolean search operators and passive candidate outreach", "Structured behavioral interviews: STAR methodology"],
        tools: ["LinkedIn Talent Solutions", "Naukri Recruiter", "ATS Tools"],
        miniOutcome: "Execute a recruitment campaign reducing time to hire while improving candidate quality.",
      },
      {
        title: "Module 3: Onboarding, Employee Experience, and Retention",
        topics: ["Designing 30-60-90 day employee onboarding roadmaps", "Psychological safety, employee engagement surveys, and eNPS", "Managing workplace culture in remote and hybrid teams", "Conducting meaningful exit interviews and analyzing attrition patterns"],
        tools: ["Culture Amp principles", "Survey Tools", "Excel"],
        miniOutcome: "Construct an onboarding and retention framework that minimizes early career employee turnover.",
      },
      {
        title: "Module 4: Performance Management and Goal Setting Frameworks",
        topics: ["Traditional annual reviews versus continuous performance management", "Setting Objectives and Key Results (OKRs) and Key Performance Indicators (KPIs)", "360 degree feedback processes and appraisal calibration sessions", "Managing Performance Improvement Plans (PIPs) constructively"],
        tools: ["OKR Frameworks", "HRMS Portals"],
        miniOutcome: "Design an objective performance review cycle that aligns individual output with company KPIs.",
      },
      {
        title: "Module 5: Compensation, Benefits, and Payroll Administration",
        topics: ["Total rewards philosophy and market benchmarking", "Salary structuring: basic, HRA, special allowances, provident fund (PF)", "Variable pay, sales commissions, and long term incentives (ESOPs)", "Statutory deductions: ESI, PF, professional tax, TDS"],
        tools: ["Excel Payroll Models", "Zoho People / Keka principles"],
        miniOutcome: "Structure equitable corporate compensation bands and compute statutory payroll deductions.",
      },
      {
        title: "Module 6: Labour Laws, HR Analytics, and Capstone",
        topics: ["Key Indian labour laws: Industrial Disputes Act, Factories Act, Labour Codes", "POSH Act compliance, internal committees, and workplace safety", "People analytics: calculating voluntary attrition and diversity ratios", "Strategic HR policy capstone defense"],
        tools: ["HR Analytics Dashboards", "Compliance Portals"],
        miniOutcome: "Draft comprehensive organizational HR policies compliant with statutory workplace regulations.",
      },
    ],
    toolsDetailed: [
      { name: "HRMS Software", purpose: "Enterprise human resource management software automating leave, attendance, and records" },
      { name: "LinkedIn Recruiter", purpose: "Leading professional talent sourcing network for locating and engaging qualified candidates" },
      { name: "HR Analytics", purpose: "Data driven methodologies analyzing employee retention, hiring speed, and engagement" },
      { name: "Payroll Systems", purpose: "Structured frameworks managing salary calculations, tax withholdings, and statutory benefits" },
    ],
    projects: [
      {
        title: "Complete Startup Hiring Strategy and Compensation Benchmarking",
        brief: "Designed a 50 person technical team recruitment roadmap including job descriptions, salary bandings, and equity grant models.",
        techStack: ["LinkedIn Recruiter", "Salary Benchmarking Models", "Excel"],
      },
      {
        title: "Enterprise Performance Management and OKR Implementation Guide",
        brief: "Developed an organization wide continuous appraisal system with quarterly OKR scorecards and manager rating calibration guidelines.",
        techStack: ["OKR Framework", "Performance Calibration Matrices"],
      },
      {
        title: "Workforce Attrition Root Cause Analysis and Retention Plan",
        brief: "Analyzed historical employee exit records to identify attrition hotspots and drafted employee retention policy adjustments.",
        techStack: ["Excel", "HR Analytics", "Survey Analysis"],
      },
    ],
    careerPaths: [
      { role: "HR Generalist", description: "Oversees day to day employee lifecycle operations, policies, and employee grievances." },
      { role: "Talent Acquisition Specialist", description: "Sources, interviews, and closes candidates for open corporate vacancies." },
      { role: "People Operations Associate", description: "Manages employee onboarding, HRMS data, and workplace culture initiatives." },
      { role: "Compensation & Benefits Analyst", description: "Evaluates market pay rates, salary structures, and corporate bonus programs." },
    ],
    faq: [
      { question: "Is this course focused on IT recruitment or general HR?", answer: "The curriculum covers both IT/tech recruitment (sourcing developers, technical screening) and general human resource management across traditional corporate industries." },
      { question: "Will I learn Indian labour laws and compliance?", answer: "Yes. Module 6 provides thorough coverage of the POSH Act, PF/ESI regulations, and the new Indian Labour Codes." },
      { question: "Does the course include HRMS software training?", answer: "Yes, you will learn how modern HRMS platforms manage leave, payroll, and employee self service portals." },
    ],
    reviewed: false,
  },

  // 21. Genetic Engineering
  {
    slug: "genetic-engineering",
    name: "Genetic Engineering",
    track: "Science",
    oneSentenceOutcome: "Master recombinant DNA technology, gene cloning workflows, CRISPR Cas9 protocols, bioinformatics sequence alignment, and biopharmaceutical production.",
    whoIsThisFor: [
      "Biotechnology, microbiology, biochemistry, and life sciences students and graduates",
      "Laboratory researchers seeking computational bioinformatics and gene editing proficiency",
      "Scientists wanting to transition into biopharma therapeutics, synthetic biology, and clinical genetics",
    ],
    prerequisites: "Undergraduate level understanding of cell biology, genetics, and molecular biology principles.",
    outcomes: [
      "Design recombinant plasmid vectors with selectable markers and promoter regions using SnapGene",
      "Simulate restriction enzyme digestion, ligation, and bacterial transformation workflows",
      "Plan CRISPR Cas9 guide RNA targets with off target minimization using computational tools",
      "Analyze genomic and proteomic sequences using NCBI BLAST, Clustal Omega, and PyMOL",
      "Optimize protein expression and downstream purification protocols in prokaryotic and eukaryotic hosts",
      "Evaluate bioethical regulations, biosafety containment levels, and GMO commercialization laws",
    ],
    curriculum: [
      {
        title: "Module 1: Molecular Biology Principles and Nucleic Acid Manipulation",
        topics: ["DNA and RNA chemical architecture, topology, and replication", "Restriction endonucleases, ligases, and DNA modifying enzymes", "Gel electrophoresis for DNA separation and molecular weight estimation", "Polymerase Chain Reaction (PCR) primer design and reaction optimization"],
        tools: ["Benchling", "Primer3", "NCBI"],
        miniOutcome: "Design PCR primers and simulate restriction enzyme digestion of target genomic DNA.",
      },
      {
        title: "Module 2: Recombinant DNA Technology and Plasmid Vector Design",
        topics: ["Cloning vectors versus expression vectors: promoters, MCS, and tags", "Bacterial plasmid construction and selection markers (ampicillin, kanamycin)", "Ligation protocols and chemical/electroporation transformation", "Blue white screening and colony PCR verification"],
        tools: ["SnapGene", "Benchling"],
        miniOutcome: "Construct a recombinant plasmid expression vector containing a target human therapeutic gene.",
      },
      {
        title: "Module 3: Modern Gene Editing with CRISPR-Cas9 Systems",
        topics: ["Bacterial adaptive immunity and discovery of Cas9 endonuclease", "Designing single guide RNA (sgRNA) targets and PAM site requirements", "Non Homologous End Joining (NHEJ) versus Homology Directed Repair (HDR)", "Base editing and prime editing next generation breakthroughs"],
        tools: ["CRISPR Design Tools", "CHOPCHOP", "SnapGene"],
        miniOutcome: "Design high efficiency sgRNA sequences targeting specific disease mutations with minimal off targets.",
      },
      {
        title: "Module 4: Bioinformatics, Sequence Alignment, and Structure Analysis",
        topics: ["Pairwise and multiple sequence alignment with BLAST and Clustal Omega", "GenBank sequence annotation and phylogenetic tree generation", "3D protein structure visualization and active site mapping using PyMOL", "RNA secondary structure prediction algorithms"],
        tools: ["NCBI BLAST", "PyMOL", "Clustal Omega"],
        miniOutcome: "Align homologous genomic sequences and visualize 3D macromolecular protein binding pockets.",
      },
      {
        title: "Module 5: Protein Expression, Industrial Fermentation, and Purification",
        topics: ["Recombinant protein expression in E. coli, yeast, and mammalian cells", "Induction with IPTG and optimizing cell biomass growth", "Downstream purification: affinity chromatography (His-tag), ion exchange", "Protein quantification with Bradford assays and SDS-PAGE verification"],
        tools: ["SnapGene", "Lab Protocols"],
        miniOutcome: "Formulate an industrial upstream fermentation and downstream protein purification protocol.",
      },
      {
        title: "Module 6: Biosafety, Regulatory Frameworks, and Capstone",
        topics: ["Biosafety levels (BSL 1 to BSL 4) and containment protocols", "Institutional Biosafety Committee (IBSC) review and guidelines", "Intellectual property and patenting gene sequences", "Biopharmaceutical therapeutic pipeline capstone defense"],
        tools: ["Regulatory Portals", "SnapGene"],
        miniOutcome: "Defend a complete regulatory and technical design dossier for a recombinant biological therapeutic.",
      },
    ],
    toolsDetailed: [
      { name: "SnapGene", purpose: "Premier molecular biology software for designing, visualizing, and simulating DNA cloning procedures" },
      { name: "Benchling", purpose: "Life sciences R&D cloud platform for sequence design, lab notebooks, and molecular workflows" },
      { name: "NCBI BLAST", purpose: "Basic Local Alignment Search Tool finding regions of similarity between biological sequences" },
      { name: "PyMOL", purpose: "Molecular visualization system producing 3D structural graphics of proteins and nucleic acids" },
      { name: "CHOPCHOP", purpose: "Computational tool for selecting and evaluating CRISPR sgRNA target candidates" },
    ],
    projects: [
      {
        title: "Recombinant Human Insulin Expression Vector Design",
        brief: "Designed a bacterial expression vector incorporating human insulin A and B chains with cleavage tags and simulated transformation yields.",
        techStack: ["SnapGene", "NCBI GenBank", "Benchling"],
      },
      {
        title: "CRISPR-Cas9 Therapeutic Targeting of Sickle Cell Beta-Globin",
        brief: "Engineered guide RNA sequences and donor repair templates to correct the HBB point mutation in simulated human hematologic cells.",
        techStack: ["CHOPCHOP", "SnapGene", "BLAST"],
      },
      {
        title: "Bioinformatic Phylogenetic Analysis of Viral Spike Glycoproteins",
        brief: "Multiple sequence alignment and evolutionary distance modeling across emerging viral strains with PyMOL structural mapping.",
        techStack: ["PyMOL", "Clustal Omega", "NCBI BLAST"],
      },
    ],
    careerPaths: [
      { role: "Genetic Engineering Associate", description: "Designs plasmids, constructs cell lines, and assists in molecular cloning labs." },
      { role: "Bioinformatics Analyst", description: "Analyzes genomic data, models protein structures, and designs computational primers." },
      { role: "Bioprocess Development Scientist", description: "Optimizes industrial fermentation and purification for biological drugs." },
      { role: "Clinical Genomics Technician", description: "Performs genetic diagnostic testing and sequence analysis in accredited labs." },
    ],
    faq: [
      { question: "Is this course purely theoretical or does it include software labs?", answer: "The course integrates hands on computational molecular design using industry software including SnapGene, Benchling, and PyMOL alongside rigorous protocol formulation." },
      { question: "Will I learn how to design CRISPR experiments?", answer: "Yes. Module 3 is dedicated to CRISPR Cas9 mechanisms, guide RNA design, PAM site selection, and off target risk reduction." },
      { question: "What career opportunities exist in India for this field?", answer: "India has a booming biopharmaceutical, clinical genomics, and contract research sector (CROs) in Hyderabad, Bengaluru, and Pune hiring molecular biologists." },
    ],
    reviewed: false,
  },

  // 22. Nanotechnology
  {
    slug: "nano-technology",
    name: "Nanotechnology",
    track: "Science",
    oneSentenceOutcome: "Master nanoscale material synthesis, characterization spectroscopy (SEM, TEM, AFM, XRD), nano electronics, and energy storage device applications.",
    whoIsThisFor: [
      "Materials science, chemistry, physics, and mechanical engineering graduates",
      "Researchers seeking to enter advanced materials, battery technology, and semiconductor industries",
      "Engineers wanting to master nanoscale characterization techniques and computational modeling",
    ],
    prerequisites: "Undergraduate knowledge of general chemistry, physics, and basic materials science concepts.",
    outcomes: [
      "Synthesize metallic, polymeric, and carbon nanomaterials (nanoparticles, graphene, carbon nanotubes)",
      "Interpret electron microscopy data from Scanning Electron Microscopy (SEM) and Transmission Electron Microscopy (TEM)",
      "Analyze crystal lattice parameters and phase compositions using X-Ray Diffraction (XRD) spectroscopy",
      "Measure surface topography and nanoscale mechanical properties using Atomic Force Microscopy (AFM)",
      "Model nanoscale quantum confinement and electrical transport in low dimensional materials",
      "Apply nanomaterials in energy storage devices (lithium ion batteries, supercapacitors) and biosensors",
    ],
    curriculum: [
      {
        title: "Module 1: Introduction to Nanoscience and Quantum Confinement",
        topics: ["Scale of nanomaterials: 1 to 100 nm regime and surface area to volume ratios", "Quantum confinement effects and density of states in 0D, 1D, and 2D materials", "Classification: nanoparticles, quantum dots, nanowires, and 2D sheets", "Thermal, mechanical, and optical property changes at the nanoscale"],
        tools: ["OriginPro", "Simulation Tools"],
        miniOutcome: "Calculate surface to volume ratios and predict quantum size effects on bandgap energies.",
      },
      {
        title: "Module 2: Nanomaterial Synthesis Methodologies",
        topics: ["Top down versus bottom up synthesis philosophies", "Chemical synthesis: sol gel, hydrothermal, and chemical precipitation", "Physical synthesis: thermal evaporation, sputtering, and ball milling", "Chemical Vapor Deposition (CVD) for graphene and carbon nanotube growth"],
        tools: ["Synthesis Protocols", "CVD Parameters"],
        miniOutcome: "Formulate reproducible laboratory protocols for synthesizing metal nanoparticles and 2D materials.",
      },
      {
        title: "Module 3: Structural and Morphological Characterization (SEM & TEM)",
        topics: ["Electron beam interaction with matter: secondary and backscattered electrons", "Scanning Electron Microscopy (SEM) and Energy Dispersive X-Ray Spectroscopy (EDX)", "Transmission Electron Microscopy (TEM) and High Resolution TEM (HRTEM)", "Sample preparation protocols and artifact identification"],
        tools: ["ImageJ", "Digital Micrograph", "EDX Software"],
        miniOutcome: "Analyze electron micrographs to determine nanoparticle size distributions and elemental compositions.",
      },
      {
        title: "Module 4: Surface and Crystal Lattice Characterization (AFM & XRD)",
        topics: ["Bragg's Law and X-Ray Diffraction (XRD) peak indexing", "Determining crystallite size using the Scherrer formula and lattice strain", "Atomic Force Microscopy (AFM): contact, non contact, and tapping modes", "Surface roughness quantification and mechanical stiffness mapping"],
        tools: ["OriginPro", "Gwyddion", "Match! XRD"],
        miniOutcome: "Index crystalline phases from XRD patterns and extract 3D surface topography from AFM scans.",
      },
      {
        title: "Module 5: Optical and Spectroscopic Characterization (UV-Vis & FTIR)",
        topics: ["Surface Plasmon Resonance (SPR) in noble metal nanoparticles", "UV-Visible absorption spectroscopy and Tauc plot bandgap extraction", "Fourier Transform Infrared (FTIR) spectroscopy for functional group surface chemistry", "Photoluminescence spectroscopy for defect state analysis"],
        tools: ["OriginPro", "SpectraGryph"],
        miniOutcome: "Extract optical bandgaps and identify surface chemical functional groups from raw spectra.",
      },
      {
        title: "Module 6: Nanotechnology Applications, Safety, and Capstone",
        topics: ["Nanomaterials in energy: lithium ion battery anodes and supercapacitor electrodes", "Nano sensors for environmental toxin and biomarker detection", "Nanotoxicity, environmental health, and safe handling standards", "Industrial nanomaterial device capstone defense"],
        tools: ["OriginPro", "Materials Studio principles"],
        miniOutcome: "Design and present a complete feasibility study for a commercial nanotechnology product.",
      },
    ],
    toolsDetailed: [
      { name: "ImageJ", purpose: "Image processing software measuring particle sizes and morphological distributions from electron micrographs" },
      { name: "OriginPro", purpose: "Scientific data analysis and graphing software for peak fitting and spectroscopic plots" },
      { name: "Gwyddion", purpose: "Modular program for scanning probe microscopy (AFM) data visualization and roughness analysis" },
      { name: "XRD Pattern Matchers", purpose: "Crystallographic database matching experimental peaks against known mineral standards" },
      { name: "SpectraGryph", purpose: "Universal optical spectroscopy data software for UV-Vis and FTIR processing" },
    ],
    projects: [
      {
        title: "Gold Nanoparticle Optical Biosensor for Pathogen Detection",
        brief: "Designed a localized surface plasmon resonance biosensor protocol with functionalized gold nanoparticles for rapid colorimetric virus detection.",
        techStack: ["UV-Vis Spectroscopy", "OriginPro", "Surface Chemistry"],
      },
      {
        title: "Graphene Oxide / Silicon Composite Anode for Lithium Batteries",
        brief: "Modeled electrochemical performance and volume expansion mitigation in silicon nanoparticles wrapped in conductive graphene sheets.",
        techStack: ["XRD Analysis", "SEM Characterization", "OriginPro"],
      },
      {
        title: "Titanium Dioxide Photocatalytic Water Purification System",
        brief: "Engineered high surface area anatase TiO2 nanostructures optimizing solar light absorption for organic dye pollutant degradation.",
        techStack: ["ImageJ", "Tauc Plot Analysis", "UV-Vis"],
      },
    ],
    careerPaths: [
      { role: "Nanotechnology Researcher", description: "Synthesizes and tests advanced materials for electronics, energy, and medicine." },
      { role: "Materials Characterization Specialist", description: "Operates SEM, TEM, XRD, and AFM equipment for industrial R&D laboratories." },
      { role: "Battery Materials Engineer", description: "Develops nanoscale electrodes and solid state electrolytes for electric vehicles." },
      { role: "Semiconductor Process Engineer", description: "Oversees nanoscale thin film deposition and lithography in microchip fabrication." },
    ],
    faq: [
      { question: "Is this course relevant for careers in the battery and EV sector?", answer: "Yes! Modern electric vehicle batteries and supercapacitors rely entirely on nanoscale materials (silicon-graphene anodes, LFP cathodes), which are covered in detail in Module 6." },
      { question: "Will I learn how to analyze real laboratory characterization data?", answer: "Yes, you will work with real raw data files from SEM, TEM, XRD, and AFM instruments using analysis tools like ImageJ, Gwyddion, and OriginPro." },
      { question: "What backgrounds are best suited for this program?", answer: "Graduates and students in Physics, Chemistry, Materials Science, Chemical Engineering, and Mechanical Engineering excel in this track." },
    ],
    reviewed: false,
  },
];
