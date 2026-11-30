import { CourseDetailContent } from "./types";

export const developmentPrograms: CourseDetailContent[] = [
  // 1. Full Stack Web Development
  {
    slug: "full-stack-web-development",
    name: "Full Stack Web Development",
    track: "Development",
    oneSentenceOutcome: "Architect, develop, and deploy enterprise grade full stack applications with React, Node.js, Express, PostgreSQL, and MongoDB.",
    whoIsThisFor: [
      "Engineering graduates and BCA/MCA students seeking software engineer or full stack developer roles",
      "Front end developers looking to master server architecture, API design, and database management",
      "Working professionals transitioning from legacy technologies into modern JavaScript/TypeScript ecosystems",
    ],
    prerequisites: "Basic computational logic and problem solving. Prior coding experience in any language is helpful but not mandatory.",
    outcomes: [
      "Build responsive, high performance front end interfaces using React, Next.js, and modern CSS frameworks",
      "Design scalable RESTful microservices and API gateways using Node.js and Express",
      "Model relational and document databases with PostgreSQL and MongoDB using indexing and schema validation",
      "Implement secure authentication with JSON Web Tokens, OAuth 2.0, and role based access control",
      "Deploy containerized full stack applications to cloud infrastructure with CI/CD deployment pipelines",
      "Conduct automated unit and integration testing across client and server layers",
      "Manage source code collaboratively using Git version control and pull request workflows",
    ],
    curriculum: [
      {
        title: "Module 1: Web Foundations & Responsive UI",
        topics: ["Semantic HTML5 and accessibility", "CSS3 Flexbox and CSS Grid layouts", "Mobile responsive design patterns", "Chrome DevTools inspection"],
        tools: ["HTML5", "CSS3", "VS Code"],
        miniOutcome: "Construct responsive web page templates adhering to modern accessibility guidelines.",
      },
      {
        title: "Module 2: Modern JavaScript & Async APIs",
        topics: ["ES6+ syntax, closures, and scope", "Promises, Async/Await, and Event Loop", "Fetch API and REST integration", "DOM manipulation patterns"],
        tools: ["JavaScript ES6+", "Node.js"],
        miniOutcome: "Write clean asynchronous JavaScript manipulating dynamic browser data streams.",
      },
      {
        title: "Module 3: React Architecture & Component State",
        topics: ["Virtual DOM principles", "JSX syntax and component hierarchy", "State, Props, and component lifecycle", "Event handling and form inputs"],
        tools: ["React", "Vite"],
        miniOutcome: "Develop modular front end components with predictable state flow.",
      },
      {
        title: "Module 4: Global State & Custom Hooks",
        topics: ["Custom React hooks development", "Context API and useReducer", "Redux Toolkit state slices", "Component memoization techniques"],
        tools: ["React", "Redux Toolkit", "React Router"],
        miniOutcome: "Architect complex client side state management for scalable single page applications.",
      },
      {
        title: "Module 5: Server Engineering: Node & Express",
        topics: ["Node.js event driven architecture", "Express routing and custom middleware", "Request validation and error handling", "RESTful API standards"],
        tools: ["Node.js", "Express.js", "Postman"],
        miniOutcome: "Engineer robust HTTP servers capable of handling high throughput REST requests.",
      },
      {
        title: "Module 6: Database Systems: Postgres & Mongo",
        topics: ["PostgreSQL schemas and relational SQL", "MongoDB document modeling and Mongoose", "Indexing strategies and transactions", "Object relational mapping"],
        tools: ["PostgreSQL", "MongoDB", "Prisma"],
        miniOutcome: "Design normalized database schemas and optimize complex SQL queries.",
      },
      {
        title: "Module 7: Web Security & JWT Authentication",
        topics: ["Password hashing with bcrypt", "JWT token generation and verification", "Role based access control (RBAC)", "CORS, CSRF, and SQL injection prevention"],
        tools: ["JWT", "bcrypt", "Helmet.js"],
        miniOutcome: "Secure application routes with encrypted authentication tokens and sanitized inputs.",
      },
      {
        title: "Module 8: Docker, Cloud CI/CD & Capstone",
        topics: ["Docker container fundamentals", "Dockerfile creation and multi container Compose", "GitHub Actions CI/CD pipelines", "Production deployment and monitoring"],
        tools: ["Docker", "GitHub Actions", "Vercel", "AWS"],
        miniOutcome: "Package web applications into lightweight containers and deploy automated release pipelines.",
      },
    ],
    toolsDetailed: [
      { name: "React", purpose: "Component based user interface architecture and dynamic client rendering" },
      { name: "Node.js", purpose: "Asynchronous runtime executing scalable backend JavaScript services" },
      { name: "Express.js", purpose: "Minimalist server framework for RESTful routing and middleware" },
      { name: "PostgreSQL", purpose: "Relational database management for ACID compliant transactional records" },
      { name: "MongoDB", purpose: "Document oriented NoSQL database for rapid unstructured data storage" },
      { name: "Docker", purpose: "Application containerization ensuring environment parity across teams" },
      { name: "Git & GitHub", purpose: "Distributed version control and peer code review workflows" },
      { name: "Postman", purpose: "API development, contract documentation, and automated endpoint verification" },
    ],
    projects: [
      {
        title: "Enterprise Multi Vendor E Commerce Marketplace",
        brief: "A full stack marketplace with role based portals for buyers and vendors, real time inventory tracking, Stripe payments, and admin order analytics.",
        techStack: ["React", "Node.js", "Express", "MongoDB", "Redux Toolkit", "Stripe API"],
      },
      {
        title: "Collaborative Project Management Suite",
        brief: "A real time workspace featuring interactive Kanban boards, socket based instant updates, task assignment hierarchies, and audit logging.",
        techStack: ["Next.js", "PostgreSQL", "Prisma", "Socket.io", "Tailwind CSS"],
      },
      {
        title: "Decentralized File Storage and Sharing Hub",
        brief: "Secure cloud document vault with client side encryption, AWS S3 multipart streaming, short lived access tokens, and access expiration.",
        techStack: ["React", "Express", "AWS S3", "PostgreSQL", "JWT"],
      },
      {
        title: "Developer Community Knowledge Exchange",
        brief: "Technical Q&A platform with Markdown compilation, reputation voting algorithms, full text search indexing, and automated notification webhooks.",
        techStack: ["React", "Node.js", "PostgreSQL", "Redis", "Elasticsearch"],
      },
    ],
    careerPaths: [
      { role: "Full Stack Engineer", description: "Owns end to end development across client interfaces, business logic layers, and persistent databases." },
      { role: "Backend Developer", description: "Engineers scalable server infrastructure, database models, and secure external API services." },
      { role: "Frontend Engineer", description: "Crafts high performance web interfaces, state management architectures, and user workflows." },
      { role: "Software Development Engineer (SDE 1)", description: "Builds production features, fixes defects, and optimizes performance in engineering teams." },
      { role: "Web Application Developer", description: "Creates custom commercial web products for enterprise clients and digital consultancies." },
    ],
    faq: [
      { question: "Do I need prior coding knowledge before joining this program?", answer: "No prior professional programming experience is required. We begin with core computing logic and programming fundamentals before moving into advanced frameworks." },
      { question: "What is the primary difference between the Smart and Advance plans?", answer: "Smart includes live mentor sessions, 1 year LMS access, 3 verified certificates, and mock interview prep. Advance adds dedicated 100% placement support with 3 guaranteed interviews, live doubt rooms, and lifetime community access." },
      { question: "Are the classes conducted live or pre recorded?", answer: "All core sessions are conducted live by senior software architects with real time doubt clearing. Recorded sessions and notes are uploaded to the LMS within 24 hours for revision." },
      { question: "What kinds of capstone projects will I build?", answer: "You will build four production grade systems, including an enterprise marketplace, real time collaboration tools, and cloud storage systems using actual databases and third party APIs." },
      { question: "How does the institute assist with corporate placements?", answer: "Our placement cell coordinates one on one mock interviews, ATS friendly resume overhauls, GitHub portfolio reviews, and direct interview scheduling with over 200 hiring partners." },
    ],
    reviewed: false,
  },

  // 2. Back End Web Development
  {
    slug: "back-end-web-development",
    name: "Back End Web Development",
    track: "Development",
    oneSentenceOutcome: "Master server architecture, relational and NoSQL databases, RESTful microservices, and secure distributed backend systems.",
    whoIsThisFor: [
      "Software students aiming to specialize in backend infrastructure and cloud services",
      "Frontend developers transitioning to server side logic and database engineering",
      "Engineers looking to master Node.js, Python, SQL, and microservices design",
    ],
    prerequisites: "Familiarity with basic programming logic in JavaScript or Python. No prior backend architecture required.",
    outcomes: [
      "Architect resilient server backends with Node.js and Express",
      "Model relational schemas and write high performance SQL queries in PostgreSQL and MySQL",
      "Implement scalable document storage and indexing with MongoDB",
      "Construct secure RESTful APIs with token based authentication and role validation",
      "Deploy backend microservices to cloud environments with automated health checks",
      "Implement caching layers with Redis to minimize database read latencies",
    ],
    curriculum: [
      {
        title: "Module 1: Server Systems, HTTP Protocols, and Node.js Core",
        topics: ["Operating system threads and non blocking I/O", "HTTP status codes, headers, and request lifecycles", "Node.js core modules: FileSystem, Events, Stream"],
        tools: ["Node.js", "Linux terminal", "cURL"],
        miniOutcome: "Build command line utilities and fundamental HTTP servers without external frameworks.",
      },
      {
        title: "Module 2: RESTful Architecture and Express.js Middleware",
        topics: ["REST resource modeling and URI conventions", "Express router patterns", "Custom middleware error pipelines", "Data parsing and sanitization"],
        tools: ["Express.js", "Postman", "Zod"],
        miniOutcome: "Develop standard RESTful endpoints enforcing strict schema validations.",
      },
      {
        title: "Module 3: Relational Data Engineering and PostgreSQL",
        topics: ["Data normalization and foreign key constraints", "Advanced SQL joins, subqueries, and window functions", "ACID transactions and isolation levels", "Index optimization"],
        tools: ["PostgreSQL", "DBeaver", "SQL"],
        miniOutcome: "Design reliable relational schemas capable of handling heavy concurrent read and write operations.",
      },
      {
        title: "Module 4: Python Backend Services with FastAPI",
        topics: ["Python asynchronous syntax with async/await", "FastAPI dependency injection", "Pydantic data validation", "Automated OpenAPI documentation generation"],
        tools: ["Python 3", "FastAPI", "Uvicorn"],
        miniOutcome: "Build high performance Python microservices with automated documentation.",
      },
      {
        title: "Module 5: Security, Authentication, and Session Management",
        topics: ["Argon2 and bcrypt password encryption", "JWT authentication and refresh token rotation", "OAuth2 authorization flows", "API throttling and CORS policy"],
        tools: ["JWT", "Passport.js", "Helmet"],
        miniOutcome: "Secure server endpoints against brute force, unauthorized access, and request forgery.",
      },
      {
        title: "Module 6: Caching, Message Queues, and Production Deployment",
        topics: ["In memory caching patterns with Redis", "Asynchronous task queues with BullMQ", "Dockerizing backend services", "Cloud server deployment with monitoring"],
        tools: ["Redis", "Docker", "AWS EC2", "PM2"],
        miniOutcome: "Deploy a high throughput backend cluster with caching and automated background jobs.",
      },
    ],
    toolsDetailed: [
      { name: "Node.js", purpose: "Asynchronous runtime for fast non-blocking backend server applications" },
      { name: "Python", purpose: "Scripting and API service creation for data intensive server tasks" },
      { name: "PostgreSQL", purpose: "Relational enterprise database management for structured records" },
      { name: "MongoDB", purpose: "Scalable document database for dynamic schema requirements" },
      { name: "Redis", purpose: "In memory key value data store for ultra fast sub millisecond caching" },
      { name: "Postman", purpose: "API documentation, contract testing, and endpoint simulation" },
    ],
    projects: [
      {
        title: "High Throughput Banking Transaction Ledger",
        brief: "An ACID compliant financial ledger service supporting atomic money transfers, audit logs, idempotency checks, and rate limiting.",
        techStack: ["Node.js", "PostgreSQL", "Redis", "Docker"],
      },
      {
        title: "Distributed Notification and Alert Engine",
        brief: "Multi channel webhook and notification service managing message retries, email queue processing, and delivery status tracking.",
        techStack: ["Python", "FastAPI", "RabbitMQ", "MongoDB"],
      },
      {
        title: "Cloud File Metadata and Access Control Service",
        brief: "REST API service managing hierarchical folder permissions, secure pre signed upload URLs, and file deduplication.",
        techStack: ["Express.js", "PostgreSQL", "AWS S3", "JWT"],
      },
    ],
    careerPaths: [
      { role: "Backend Developer", description: "Constructs server business logic, APIs, and database structures." },
      { role: "API Engineer", description: "Designs and documents scalable integration points for internal and external consumers." },
      { role: "Database Developer", description: "Optimizes queries, schemas, and storage engines for reliability and speed." },
      { role: "Junior Software Architect", description: "Assists in designing distributed microservice topologies and cloud environments." },
    ],
    faq: [
      { question: "Is this course focused only on Node.js or also Python?", answer: "You will master both Node.js/Express for event driven services and Python/FastAPI for structured asynchronous microservices." },
      { question: "Will I learn how to build databases from scratch?", answer: "Yes, you will design normalized relational databases in PostgreSQL and NoSQL document collections in MongoDB with real world schemas." },
      { question: "Does the course include cloud deployment?", answer: "Yes. You will learn to containerize your backends with Docker and deploy them to cloud servers with monitoring and caching." },
    ],
    reviewed: false,
  },

  // 3. Front End Web Development
  {
    slug: "front-end-web-development",
    name: "Front End Web Development",
    track: "Development",
    oneSentenceOutcome: "Build beautiful, responsive, and accessible client side web applications with React, modern JavaScript, and Tailwind CSS.",
    whoIsThisFor: [
      "Beginners wanting to launch a web development career through visual user interfaces",
      "Designers and UX specialists seeking to translate mockups into production ready code",
      "Developers looking to modernize their front end skill set with React, state machines, and CSS architecture",
    ],
    prerequisites: "Basic computer literacy and enthusiasm for user experience. No prior programming background required.",
    outcomes: [
      "Master semantic HTML5 markup and modern responsive CSS layout techniques",
      "Write clean, modern ES6+ JavaScript for DOM manipulation and asynchronous data binding",
      "Construct component driven client interfaces with React and reusable design patterns",
      "Manage client state effectively using React Context, Redux Toolkit, and custom hooks",
      "Integrate RESTful backends and handle loading, error, and optimistic UI states",
      "Optimize web application performance for core web vitals and cross browser compatibility",
    ],
    curriculum: [
      {
        title: "Module 1: Semantic HTML5, Modern CSS3, and Layout Engines",
        topics: ["HTML5 semantic tags and accessibility guidelines", "CSS Box Model, Flexbox, and CSS Grid", "Custom properties and variables", "Mobile first media queries"],
        tools: ["HTML5", "CSS3", "Chrome DevTools"],
        miniOutcome: "Craft pixel perfect, accessible responsive web layouts across all viewport sizes.",
      },
      {
        title: "Module 2: Utility First Design with Tailwind CSS",
        topics: ["Tailwind configuration and design tokens", "Responsive prefixes and pseudo states", "Custom typography, animations, and dark mode", "Component extraction"],
        tools: ["Tailwind CSS", "PostCSS"],
        miniOutcome: "Rapidly prototype and build custom web layouts without writing bloated CSS stylesheets.",
      },
      {
        title: "Module 3: Core JavaScript, DOM Manipulation, and Events",
        topics: ["Data types, scopes, and array methods", "Document Object Model manipulation", "Event bubbling, delegation, and keyboard listeners", "Local storage and cookies"],
        tools: ["JavaScript ES6+", "Browser APIs"],
        miniOutcome: "Build interactive client side features with responsive event listeners and local persistence.",
      },
      {
        title: "Module 4: React Component Architecture and Hooks",
        topics: ["React JSX syntax and component structure", "useState, useEffect, and useRef hooks", "Controlled form inputs and client validation", "Component composition patterns"],
        tools: ["React", "Vite"],
        miniOutcome: "Architect interactive, modular React components with declarative user flows.",
      },
      {
        title: "Module 5: Client Routing and Global State Management",
        topics: ["Multi page navigation with React Router", "Protected routes and authentication redirects", "Global state with Context API and Redux Toolkit", "Client side caching"],
        tools: ["React Router", "Redux Toolkit"],
        miniOutcome: "Create seamless multi route single page applications with unified state synchronization.",
      },
      {
        title: "Module 6: API Integration, Web Vitals, and Performance",
        topics: ["Asynchronous data fetching with React Query and Axios", "Skeleton loaders and suspense boundaries", "Core Web Vitals optimization and image lazy loading", "Production deployment on Vercel"],
        tools: ["Axios", "Lighthouse", "Vercel"],
        miniOutcome: "Deliver fast, reliable production web applications scored 95+ on Google Lighthouse.",
      },
    ],
    toolsDetailed: [
      { name: "HTML5", purpose: "Standard semantic markup structuring accessible web documents" },
      { name: "CSS3", purpose: "Styling engine providing flexbox, grid, and fluid animations" },
      { name: "JavaScript", purpose: "Dynamic programming language driving client interactivity and browser logic" },
      { name: "React", purpose: "Declarative component library for building modern user interfaces" },
      { name: "Tailwind CSS", purpose: "Utility first CSS framework for rapid responsive styling" },
    ],
    projects: [
      {
        title: "Interactive SaaS Analytics Dashboard",
        brief: "A complex analytics console featuring interactive charts, date range filters, dark mode toggle, and table sorting.",
        techStack: ["React", "Tailwind CSS", "Recharts", "Vite"],
      },
      {
        title: "Streaming Media Catalog Browser",
        brief: "A responsive entertainment catalog integrating third party REST APIs with debounced search, genre tags, and modal video trailers.",
        techStack: ["React", "React Router", "Axios", "Tailwind CSS"],
      },
      {
        title: "E Commerce Client with Cart and Checkout Flow",
        brief: "Multi page shopping interface with persistent cart state, discount code validation, and mock checkout steps.",
        techStack: ["React", "Redux Toolkit", "Local Storage", "CSS Modules"],
      },
    ],
    careerPaths: [
      { role: "Frontend Developer", description: "Builds user facing interfaces, visual components, and web client logic." },
      { role: "UI Engineer", description: "Translates product design systems into production ready reusable code components." },
      { role: "React Developer", description: "Specializes in single page application architecture with React and modern libraries." },
      { role: "Web Designer & Developer", description: "Creates responsive, branded web presences for businesses and digital agencies." },
    ],
    faq: [
      { question: "Is this course suitable for complete beginners?", answer: "Yes. The curriculum starts with basic HTML and CSS syntax before advancing step by step into JavaScript and React." },
      { question: "Do I need to learn design tools like Figma?", answer: "We provide ready made Figma specifications so you can focus on translating design mockups into pixel accurate code." },
      { question: "Will I learn how to connect my frontend to real backends?", answer: "Yes. You will learn to query live REST APIs, handle loading skeletons, manage errors, and submit forms." },
    ],
    reviewed: false,
  },

  // 4. Java Programming
  {
    slug: "java-programming",
    name: "Java Programming",
    track: "Development",
    oneSentenceOutcome: "Master enterprise Java development, object oriented design patterns, multithreading, Spring Boot microservices, and relational data persistence.",
    whoIsThisFor: [
      "Engineering graduates preparing for campus drives and enterprise software hiring",
      "Developers looking to enter enterprise software, banking IT, and large scale backend systems",
      "Programmers wanting to transition from procedural scripting into structured object oriented architecture",
    ],
    prerequisites: "Basic mathematical logic and willingness to practice algorithmic problem solving. No prior Java knowledge required.",
    outcomes: [
      "Write structured, efficient Java programs applying core Object Oriented Programming (OOP) principles",
      "Utilize the Java Collections Framework (Lists, Sets, Maps) to solve complex data processing challenges",
      "Manage concurrent execution, thread synchronization, and race conditions with modern concurrency utilities",
      "Build enterprise grade REST microservices using Spring Boot and Spring Data JPA",
      "Connect and query relational databases using JDBC and Hibernate ORM",
      "Write unit tests and verify code coverage using JUnit 5 and Mockito",
    ],
    curriculum: [
      {
        title: "Module 1: Java Architecture, Syntax, and Control Structures",
        topics: ["JVM, JRE, and JDK architecture", "Data types, memory allocation, and garbage collection", "Conditional branches, loops, and array manipulation", "Command line compiling and execution"],
        tools: ["OpenJDK", "IntelliJ IDEA", "Terminal"],
        miniOutcome: "Understand Java execution mechanisms and write clean procedural algorithms.",
      },
      {
        title: "Module 2: Object Oriented Programming and Design Principles",
        topics: ["Classes, objects, constructors, and encapsulation", "Inheritance, method overriding, and polymorphism", "Abstract classes, interfaces, and default methods", "SOLID design principles"],
        tools: ["IntelliJ IDEA", "Java 17+"],
        miniOutcome: "Model real world business domains using robust, extensible OOP hierarchies.",
      },
      {
        title: "Module 3: Exception Handling, Generics, and Collections",
        topics: ["Checked versus unchecked exceptions and custom exception classes", "Generics and type safety", "Java Collections Framework: ArrayList, LinkedList, HashSet, HashMap", "Comparable and Comparator interfaces"],
        tools: ["IntelliJ IDEA", "Java Collections"],
        miniOutcome: "Manipulate in memory data structures with type safe collection pipelines.",
      },
      {
        title: "Module 4: Streams API, Lambdas, and Concurrency",
        topics: ["Lambda expressions and functional interfaces", "Stream API filtering, mapping, and reduction", "Multithreading with Thread and Runnable", "Synchronization, locks, and ExecutorService"],
        tools: ["Java Streams", "Concurrency API"],
        miniOutcome: "Execute parallel computations and process large data sets using functional idioms.",
      },
      {
        title: "Module 5: Database Persistence with JDBC and Hibernate",
        topics: ["Database connectivity with JDBC and Connection Pooling", "CRUD operations and PreparedStatement security", "Hibernate ORM configuration and entity mapping", "JPA relationships: OneToMany, ManyToMany"],
        tools: ["PostgreSQL", "Hibernate", "JPA"],
        miniOutcome: "Persist enterprise business records to relational databases without SQL injection vulnerabilities.",
      },
      {
        title: "Module 6: Enterprise Microservices with Spring Boot",
        topics: ["Spring Boot dependency injection and IoC container", "Building REST controllers and request mapping", "Spring Data JPA repositories", "Testing with JUnit 5 and Mockito"],
        tools: ["Spring Boot", "Maven", "Postman", "JUnit 5"],
        miniOutcome: "Construct, test, and package production ready enterprise REST microservices.",
      },
    ],
    toolsDetailed: [
      { name: "Core Java", purpose: "Robust strongly typed programming language powering enterprise platforms" },
      { name: "OOP", purpose: "Architectural paradigm enabling modular, maintainable, and reusable software" },
      { name: "Collections", purpose: "High performance built in data structures for complex in memory operations" },
      { name: "Spring Boot", purpose: "Industry standard framework for building production grade Java microservices" },
      { name: "MySQL / Postgres", purpose: "Relational database systems storing mission critical transaction logs" },
    ],
    projects: [
      {
        title: "Enterprise Core Banking Account Management System",
        brief: "Secure transaction processing service handling multi currency accounts, fund transfers with locking, and statement generation.",
        techStack: ["Java", "Spring Boot", "PostgreSQL", "Hibernate"],
      },
      {
        title: "Inventory and Warehouse Dispatch REST Microservice",
        brief: "Supply chain management API with real time stock reservations, SKU barcode mapping, and low inventory alert triggers.",
        techStack: ["Spring Boot", "Spring Data JPA", "MySQL", "Maven"],
      },
      {
        title: "Student University Examination Evaluation Portal",
        brief: "Multi tier grading portal automating rubric calculations, faculty score inputs, and transcript generation.",
        techStack: ["Java 17", "JDBC", "PostgreSQL", "JUnit 5"],
      },
    ],
    careerPaths: [
      { role: "Java Developer", description: "Builds and maintains core backend software in enterprise environments." },
      { role: "Spring Boot Engineer", description: "Develops scalable microservice architectures for financial and retail enterprises." },
      { role: "Backend Software Engineer", description: "Creates reliable server applications and database access layers." },
      { role: "Enterprise Application Consultant", description: "Customizes and integrates enterprise Java platforms for corporate clients." },
    ],
    faq: [
      { question: "Is Java still in high demand in the industry?", answer: "Yes. Java powers enterprise banking, healthcare, retail, and government systems globally, with consistent hiring across major IT service firms and product companies." },
      { question: "Does this program cover Spring Boot?", answer: "Yes, you will learn Spring Boot, Spring Data JPA, and RESTful microservice development in depth." },
      { question: "Will I learn how to prepare for technical coding interviews?", answer: "Yes, the curriculum includes data structure problem solving and object oriented design interview questions." },
    ],
    reviewed: false,
  },

  // 5. Python
  {
    slug: "python",
    name: "Python",
    track: "Development",
    oneSentenceOutcome: "Master modern Python programming from syntax fundamentals to object oriented design, database integration, and backend web APIs.",
    whoIsThisFor: [
      "Beginners wanting an accessible first programming language with broad career versatility",
      "Analysts and engineers looking to automate repetitive data tasks and file processing workflows",
      "Aspiring backend developers and future data science students building a strong core foundation",
    ],
    prerequisites: "Basic computational literacy. No prior programming background required.",
    outcomes: [
      "Write clean, idiomatic Python code adhering to PEP 8 standards",
      "Manipulate built in data structures including lists, dictionaries, tuples, and sets",
      "Implement object oriented classes, inheritance, and encapsulation in Python",
      "Automate file processing, regular expressions, and web scraping pipelines",
      "Build lightweight web services and APIs using Flask and SQLite",
      "Perform automated testing with PyTest and handle runtime exceptions gracefully",
    ],
    curriculum: [
      {
        title: "Module 1: Python Fundamentals and Scripting Environment",
        topics: ["Python interpreter and virtual environment management", "Variables, dynamic typing, and operators", "Conditional logic and loop iterations", "Defining functions, scope, and parameter defaults"],
        tools: ["Python 3", "VS Code", "Terminal"],
        miniOutcome: "Write and execute multi step automation scripts on the command line.",
      },
      {
        title: "Module 2: Advanced Data Structures and Comprehensions",
        topics: ["Lists, slices, and mutable operations", "Dictionaries, sets, and hash lookup speed", "List, set, and dictionary comprehensions", "Tuple unpacking and generator expressions"],
        tools: ["Python 3", "Jupyter"],
        miniOutcome: "Transform and filter complex datasets using concise, efficient Python comprehensions.",
      },
      {
        title: "Module 3: Object Oriented Python and Modular Packaging",
        topics: ["Defining classes, attributes, and methods", "Dunder (magic) methods: __init__, __str__, __repr__", "Inheritance, mixins, and composition", "Creating custom Python packages and modules"],
        tools: ["Python 3", "PyCharm"],
        miniOutcome: "Design modular, maintainable software architectures with reusable classes.",
      },
      {
        title: "Module 4: File Handling, Regex, and Web Scraping",
        topics: ["Reading and writing text, CSV, and JSON files", "Regular expressions for text validation and extraction", "HTTP web requests with the requests library", "Parsing HTML pages with BeautifulSoup"],
        tools: ["requests", "BeautifulSoup", "re module"],
        miniOutcome: "Scrape public web data and automate batch processing of file directories.",
      },
      {
        title: "Module 5: Database Persistence with SQLite and SQLAlchemy",
        topics: ["Relational database fundamentals with SQLite", "Executing SQL queries with Python's sqlite3 module", "Object relational mapping with SQLAlchemy", "Schema migrations and model constraints"],
        tools: ["SQLite", "SQLAlchemy"],
        miniOutcome: "Persist structured application data using modern Python ORM patterns.",
      },
      {
        title: "Module 6: Lightweight Web APIs with Flask and PyTest",
        topics: ["Flask server routing and request parameters", "Returning JSON responses and error status codes", "Writing automated unit tests with PyTest", "Deploying Python applications to cloud platforms"],
        tools: ["Flask", "PyTest", "Postman", "Render"],
        miniOutcome: "Build, test, and deploy a functioning Python web API with automated validation.",
      },
    ],
    toolsDetailed: [
      { name: "Python 3", purpose: "Versatile high level programming language known for readable syntax and rich libraries" },
      { name: "Data Structures", purpose: "Core containers (lists, dicts, sets) organizing computational data" },
      { name: "OOP", purpose: "Object oriented design structuring scalable software programs" },
      { name: "Flask", purpose: "Lightweight micro web framework for building HTTP API services" },
      { name: "SQLite", purpose: "Serverless relational database engine for local embedded data persistence" },
    ],
    projects: [
      {
        title: "Automated Web Scraper and Price Tracker",
        brief: "A scheduled bot scraping product pricing across e commerce catalogs and dispatching email notifications when discounts trigger.",
        techStack: ["Python", "BeautifulSoup", "requests", "SQLite"],
      },
      {
        title: "Personal Finance and Expense Tracker REST API",
        brief: "A lightweight API managing expense categories, monthly spending limits, and balance calculation endpoints.",
        techStack: ["Python", "Flask", "SQLAlchemy", "PyTest"],
      },
      {
        title: "Batch Document Parser and Report Generator",
        brief: "An automated file processing script converting messy CSV records into structured PDF audit summaries.",
        techStack: ["Python 3", "Regular Expressions", "ReportLab"],
      },
    ],
    careerPaths: [
      { role: "Python Developer", description: "Builds automation scripts, backend APIs, and custom software utilities." },
      { role: "Automation Engineer", description: "Replaces manual data entry and file workflows with automated Python bots." },
      { role: "Junior Backend Developer", description: "Maintains server services and database connections with Python frameworks." },
      { role: "Technical Support Engineer", description: "Triages system logs, writes diagnostic scripts, and automates server tasks." },
    ],
    faq: [
      { question: "Is Python a good first language to learn?", answer: "Yes, Python is widely considered the ideal introductory language because its syntax mirrors plain English while remaining an enterprise industry standard." },
      { question: "Can I transition to Data Science after this course?", answer: "Absolutely. This course builds the exact programming foundation required before taking Data Science or Machine Learning." },
      { question: "Will I learn web development in this course?", answer: "Yes, you will build lightweight web APIs using the Flask framework." },
    ],
    reviewed: false,
  },
];
