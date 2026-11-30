import { CourseDetailContent } from "./types";

export const engineeringPrograms: CourseDetailContent[] = [
  // 11. Internet of Things (IoT)
  {
    slug: "iot",
    name: "Internet of Things (IoT)",
    track: "Engineering",
    oneSentenceOutcome: "Design, build, and deploy connected hardware systems, sensor telemetry pipelines, edge computing nodes, and cloud IoT dashboards.",
    whoIsThisFor: [
      "Electrical, electronics, and mechanical graduates aiming for smart hardware and IoT engineering roles",
      "Software developers seeking to connect physical hardware devices to cloud backends and APIs",
      "Makers and hardware engineers developing industrial automation and smart home products",
    ],
    prerequisites: "Basic understanding of electronics circuits and elementary programming. Prior hardware experience is not required.",
    outcomes: [
      "Interface physical sensors and actuators with Arduino, ESP32, and Raspberry Pi microcontrollers",
      "Implement wireless IoT communication using MQTT, HTTP, WebSockets, and Bluetooth Low Energy",
      "Stream real time sensor telemetry to cloud platforms including AWS IoT Core and Azure IoT Hub",
      "Develop edge data processing scripts in Python and Embedded C for low latency decisions",
      "Build interactive real time web dashboards visualizing environmental and operational sensor streams",
      "Implement hardware security protocols, device authentication certificates, and over the air (OTA) firmware updates",
    ],
    curriculum: [
      {
        title: "Module 1: IoT Architecture, Microcontrollers, and Hardware Basics",
        topics: ["IoT layered architecture: perception, transport, processing, application", "Microcontroller hardware: GPIO pins, analog inputs, PWM signals", "Arduino and ESP32 pinout diagrams", "Breadboarding and basic circuit analysis"],
        tools: ["ESP32", "Arduino IDE", "Multimeter"],
        miniOutcome: "Read analog and digital sensor signals and actuate hardware outputs reliably.",
      },
      {
        title: "Module 2: Wireless Networking and IoT Protocols (MQTT & HTTP)",
        topics: ["WiFi and Bluetooth Low Energy (BLE) configuration", "MQTT protocol: publishers, brokers, topics, and QoS levels", "HTTP REST client requests from microcontrollers", "WebSockets for bi directional streaming"],
        tools: ["Mosquitto MQTT", "Postman", "Wireshark"],
        miniOutcome: "Publish live sensor telemetry from remote hardware nodes to cloud brokers.",
      },
      {
        title: "Module 3: Single Board Computers and Edge Computing with Raspberry Pi",
        topics: ["Raspberry Pi OS Linux setup and terminal navigation", "Python hardware interfacing with RPi.GPIO", "Local sensor data logging to SQLite", "Edge filtering and threshold alarming"],
        tools: ["Raspberry Pi 4", "Python 3", "Linux"],
        miniOutcome: "Operate a standalone edge computing node running continuous Python telemetry scripts.",
      },
      {
        title: "Module 4: Cloud IoT Platforms (AWS IoT Core & Azure IoT)",
        topics: ["Device provisioning with X.509 security certificates", "AWS IoT Core rules engine and message routing", "Storing time series sensor records in DynamoDB", "Azure IoT Hub device twins and telemetry"],
        tools: ["AWS IoT Core", "DynamoDB", "AWS Lambda"],
        miniOutcome: "Securely connect IoT fleets to cloud infrastructure with cryptographic authentication.",
      },
      {
        title: "Module 5: Real Time Dashboards, Webhooks, and Notifications",
        topics: ["Building telemetry dashboards with Node-RED and Grafana", "Webhooks and automated SMS/email alerts with Twilio", "REST API integration for remote device commands", "Mobile alerts for anomaly states"],
        tools: ["Node-RED", "Grafana", "Twilio API"],
        miniOutcome: "Construct visual real time monitoring dashboards and automated emergency alert workflows.",
      },
      {
        title: "Module 6: Hardware Security, Over the Air (OTA) Updates, and Capstone",
        topics: ["Firmware security and secure boot principles", "Over the Air (OTA) firmware deployment workflows", "Power management and deep sleep battery optimization", "Industrial IoT capstone project defense"],
        tools: ["ESP-IDF", "OTA Tools", "Git"],
        miniOutcome: "Deploy an autonomous, battery optimized IoT monitoring system with remote firmware update capability.",
      },
    ],
    toolsDetailed: [
      { name: "Arduino / ESP32", purpose: "Microcontroller platforms for sensor acquisition and low power wireless connectivity" },
      { name: "Raspberry Pi", purpose: "Compact single board Linux computer for edge processing and local gateway management" },
      { name: "MQTT", purpose: "Lightweight publish subscribe network protocol engineered for constrained hardware nodes" },
      { name: "AWS IoT Core", purpose: "Managed cloud service connecting billions of IoT devices with enterprise cloud services" },
      { name: "Node-RED", purpose: "Flow based visual programming tool for wiring hardware devices, APIs, and online services" },
    ],
    projects: [
      {
        title: "Smart Industrial Environmental Quality Telemetry Station",
        brief: "Multi sensor node measuring temperature, humidity, air quality (PM2.5), and gas leaks, publishing to AWS IoT with automated sirens.",
        techStack: ["ESP32", "MQTT", "AWS IoT Core", "DynamoDB", "Grafana"],
      },
      {
        title: "Automated Cold Chain Asset Tracker with GPS and Geofencing",
        brief: "Battery optimized tracking unit monitoring perishable vaccine temperatures and GPS positions during transit with real time cellular alerts.",
        techStack: ["Raspberry Pi", "GPS Module", "Python", "Twilio API"],
      },
      {
        title: "Smart Commercial Building Energy and HVAC Optimization Hub",
        brief: "Automated occupancy sensing and power metering hub modulating facility lighting and cooling based on real time ambient footfall.",
        techStack: ["Node-RED", "ESP32", "InfluxDB", "WebSockets"],
      },
    ],
    careerPaths: [
      { role: "IoT Engineer", description: "Develops integrated hardware sensor nodes, firmware, and cloud connectivity." },
      { role: "Embedded Systems Specialist", description: "Programs low level microcontrollers and peripheral communication busses." },
      { role: "Smart Automation Developer", description: "Deploys building and factory automation solutions using connected IoT networks." },
      { role: "Hardware Solutions Architect", description: "Designs end to end device to cloud IoT topologies for enterprise clients." },
    ],
    faq: [
      { question: "Do I need to purchase physical hardware kits to join?", answer: "While practicing on hardware is encouraged, we provide virtual hardware simulation platforms (Wokwi, Proteus) and remote lab access alongside equipment recommendations." },
      { question: "Will I learn how to connect devices to cloud platforms?", answer: "Yes, you will connect microcontrollers to AWS IoT Core and Azure IoT Hub using real encryption certificates." },
      { question: "What programming languages are taught in this program?", answer: "You will master Embedded C/C++ for microcontrollers (Arduino/ESP32) and Python for edge computers (Raspberry Pi)." },
    ],
    reviewed: false,
  },

  // 12. AutoCAD
  {
    slug: "autocad",
    name: "AutoCAD",
    track: "Engineering",
    oneSentenceOutcome: "Master precision 2D drafting, geometric dimensioning, architectural plan drafting, 3D spatial modeling, and CAD standards.",
    whoIsThisFor: [
      "Civil, mechanical, electrical, and architectural engineering students and fresh graduates",
      "Draftspersons and technicians seeking professional industry level CAD drafting certifications",
      "Interior designers and spatial planners looking to produce construction ready technical blueprints",
    ],
    prerequisites: "Basic geometric literacy and technical drawing interest. No prior CAD software experience required.",
    outcomes: [
      "Produce precise technical drawings adhering to international drafting standards (ISO, ANSI, BIS)",
      "Master parametric 2D drafting commands, coordinate entry, snapping, and geometric constraints",
      "Organize complex architectural and mechanical drawings with layers, line weights, and viewports",
      "Create reusable dynamic blocks with custom parameters and automated attribute extraction",
      "Construct 3D solid and surface models, applying materials and generating perspective renderings",
      "Prepare construction ready plotting sheets with title blocks, detailed callouts, and bill of materials",
    ],
    curriculum: [
      {
        title: "Module 1: AutoCAD Workspace, Coordinate Systems, and Basic Geometry",
        topics: ["User interface navigation, tool palettes, and command line shortcuts", "Absolute, relative, and polar coordinate entry systems", "Drawing fundamental primitives: lines, polylines, circles, arcs", "Object snap (OSNAP) and object snap tracking (OTRACK)"],
        tools: ["AutoCAD 2024", "Drafting Tools"],
        miniOutcome: "Draft geometric figures with precision coordinate alignment and zero dimensional drift.",
      },
      {
        title: "Module 2: Modification Commands, Precision Editing, and Constraints",
        topics: ["Modify tools: move, copy, rotate, scale, mirror, offset, trim, extend", "Fillet, chamfer, and array commands (rectangular, polar, path)", "Geometric constraints: parallel, perpendicular, concentric", "Dimensional constraints and parametric modeling"],
        tools: ["AutoCAD", "Parametric Ribbon"],
        miniOutcome: "Perform rapid geometric adjustments on complex engineering sketches while maintaining design intent.",
      },
      {
        title: "Module 3: Drawing Organization, Layer Management, and Annotation",
        topics: ["Layer properties: naming standards, colors, linetypes, line weights", "Text styles, multiline text, and fields", "Dimension styles: linear, aligned, angular, tolerances", "Multileader styles and technical notes"],
        tools: ["AutoCAD Layer Manager", "Dimension Styles"],
        miniOutcome: "Standardize multi layer engineering drawings with clean dimensioning and technical callouts.",
      },
      {
        title: "Module 4: Dynamic Blocks and Attribute Extraction",
        topics: ["Creating standard blocks and write blocks (WBLOCK)", "Adding parameters (visibility, linear, rotation) to dynamic blocks", "Defining attributes for title blocks and door/window schedules", "Automated attribute extraction to tabular schedules"],
        tools: ["Block Editor", "Data Extraction Tool"],
        miniOutcome: "Build intelligent component libraries that automatically output bill of quantities tables.",
      },
      {
        title: "Module 5: Layouts, Viewports, Scale, and Plotting Sheets",
        topics: ["Model space versus paper space principles", "Creating layout viewports with custom engineering scales (1:50, 1:100)", "Title block sheet sets and revision tracking", "Batch plotting to vector PDF and DWF formats"],
        tools: ["Page Setup Manager", "Sheet Set Manager"],
        miniOutcome: "Publish multi page printable drawing sets scaled accurately for construction and fabrication.",
      },
      {
        title: "Module 6: Introduction to 3D Modeling, Visualization, and Rendering",
        topics: ["3D workspace navigation, ViewCube, and UCS alignment", "Solid modeling: extrude, revolve, sweep, loft, boolean union/subtract", "Applying materials, textures, and photometric sunlight", "Generating 2D section views and flatshots from 3D models"],
        tools: ["AutoCAD 3D Modeling", "Materials Browser"],
        miniOutcome: "Transform 2D floor plans and parts into rendered 3D spatial models and isometric views.",
      },
    ],
    toolsDetailed: [
      { name: "AutoCAD 2D", purpose: "Industry standard software for precise technical blueprints and construction documentation" },
      { name: "AutoCAD 3D", purpose: "Spatial modeling workspace for solid geometries, cross sections, and isometric previews" },
      { name: "Civil 3D & Revit basics", purpose: "BIM and civil engineering tools for site grading and architectural coordination" },
      { name: "Parametric Drafting", purpose: "Rule based geometric constraints maintaining drawing relationships during revisions" },
    ],
    projects: [
      {
        title: "Multi Story Commercial Office Architectural Plan Set",
        brief: "Complete municipal blueprint set including floor plans, electrical layouts, door schedules, stair sections, and elevation views.",
        techStack: ["AutoCAD 2D", "Dynamic Blocks", "Sheet Set Manager"],
      },
      {
        title: "Mechanical Precision Gearbox Assembly and Bill of Materials",
        brief: "Detailed manufacturing drawings of a two stage gearbox showing exploded parts, geometric tolerances, and automated BOM tables.",
        techStack: ["AutoCAD Mechanical", "Geometric Dimensioning & Tolerancing"],
      },
      {
        title: "3D Parametric Residential Villa Model and Section Walkthrough",
        brief: "Full 3D solid model of a modern residential structure with applied materials, daylight rendering, and cross sectional cuts.",
        techStack: ["AutoCAD 3D", "Materials Engine", "Render Studio"],
      },
    ],
    careerPaths: [
      { role: "CAD Designer / Drafter", description: "Prepares detailed technical blueprints for civil, mechanical, or electrical projects." },
      { role: "Architectural Drafter", description: "Develops construction plans, elevations, and permit drawings for building contractors." },
      { role: "Mechanical Design Engineer", description: "Models machine parts, tooling fixtures, and manufacturing assembly sheets." },
      { role: "Engineering Documentation Specialist", description: "Maintains CAD standards and drawing databases for infrastructure enterprises." },
    ],
    faq: [
      { question: "Is this course relevant for both civil and mechanical engineers?", answer: "Yes. The fundamental drafting commands, dynamic blocks, and layer management apply universally, with specialized projects available for civil/architectural and mechanical engineering tracks." },
      { question: "Will I receive training on the latest version of AutoCAD?", answer: "Yes, all lessons and lab exercises are taught on modern AutoCAD 2024/2025 interfaces." },
      { question: "Does the course include 3D modeling?", answer: "Yes. Module 6 provides comprehensive training on 3D solid modeling, boolean operations, material mapping, and section flatshots." },
    ],
    reviewed: false,
  },

  // 13. AWS
  {
    slug: "aws",
    name: "AWS",
    track: "Engineering",
    oneSentenceOutcome: "Master Amazon Web Services cloud architecture, virtual private networks (VPCs), serverless computation, container orchestration, and automated infrastructure as code.",
    whoIsThisFor: [
      "Systems administrators and software engineers wanting to specialize in cloud computing and DevOps",
      "Graduates preparing for AWS Certified Solutions Architect Associate credentials",
      "Technical professionals migrating on premise enterprise infrastructure to scalable cloud services",
    ],
    prerequisites: "Basic understanding of networking concepts (IP addresses, DNS) and operating system fundamentals. Prior cloud experience is not required.",
    outcomes: [
      "Design fault tolerant, high availability multi Availability Zone cloud architectures on AWS",
      "Configure custom Virtual Private Clouds (VPCs) with public/private subnets, NAT gateways, and security groups",
      "Deploy scalable compute resources using EC2 instances, Auto Scaling groups, and Elastic Load Balancing",
      "Implement serverless microservices using AWS Lambda, API Gateway, and DynamoDB",
      "Manage object and file storage tiers using Amazon S3, S3 Glacier, and Elastic File System (EFS)",
      "Automate repeatable infrastructure provisioning using AWS CloudFormation and Terraform",
    ],
    curriculum: [
      {
        title: "Module 1: Cloud Principles and Identity & Access Management (IAM)",
        topics: ["Global AWS cloud infrastructure: regions, availability zones, edge locations", "IAM users, groups, roles, and fine grained policy JSON documents", "Multi factor authentication (MFA) and least privilege security", "AWS billing alerts, budgets, and cost governance"],
        tools: ["AWS Management Console", "AWS CLI", "IAM"],
        miniOutcome: "Establish secure enterprise cloud root governance and role based access policies.",
      },
      {
        title: "Module 2: Networking Foundations: Custom Virtual Private Clouds (VPC)",
        topics: ["IPv4 CIDR block allocation and subnetting", "Public and private subnets, internet gateways, and route tables", "NAT Gateways and bastion host jump servers", "Security groups versus Network Access Control Lists (NACLs)"],
        tools: ["Amazon VPC", "VPC Flow Logs", "cURL"],
        miniOutcome: "Architect an isolated, secure enterprise virtual network topology in the cloud.",
      },
      {
        title: "Module 3: Elastic Compute Cloud (EC2) and High Availability Scaling",
        topics: ["EC2 instance families, AMIs, and EBS storage volumes", "Application Load Balancer (ALB) routing rules and target groups", "Auto Scaling policies based on CPU and request count triggers", "Multi AZ deployment for zero downtime resilience"],
        tools: ["Amazon EC2", "EBS", "Elastic Load Balancing"],
        miniOutcome: "Deploy auto scaling web applications that dynamically expand during traffic surges.",
      },
      {
        title: "Module 4: Storage Infrastructure: S3, EFS, and Database Services",
        topics: ["Amazon S3 bucket policies, versioning, and lifecycle transition rules", "Amazon Elastic File System (EFS) network sharing", "Relational Database Service (RDS) multi AZ failover and read replicas", "DynamoDB NoSQL tables and partition key strategies"],
        tools: ["Amazon S3", "Amazon RDS", "Amazon DynamoDB"],
        miniOutcome: "Store unstructured files and structured database records with automated backups and replication.",
      },
      {
        title: "Module 5: Serverless Microservices and Application Integration",
        topics: ["Serverless event execution with AWS Lambda", "API Gateway REST endpoints, stages, and CORS", "Decoupling systems with SQS message queues and SNS topics", "Amazon EventBridge automated scheduling rules"],
        tools: ["AWS Lambda", "Amazon API Gateway", "Amazon SQS", "Amazon SNS"],
        miniOutcome: "Construct event driven serverless backends operating with zero idle server costs.",
      },
      {
        title: "Module 6: Monitoring, CI/CD, and Infrastructure as Code (IaC)",
        topics: ["CloudWatch metrics, alarms, and CloudTrail audit logging", "AWS CodePipeline automated build and deployment", "Infrastructure as Code with Terraform and CloudFormation", "Architecting for the AWS Well Architected Framework"],
        tools: ["Amazon CloudWatch", "AWS CloudTrail", "Terraform", "CloudFormation"],
        miniOutcome: "Provision an entire multi tier cloud stack automatically using declarative code scripts.",
      },
    ],
    toolsDetailed: [
      { name: "Amazon EC2", purpose: "Resizable virtual compute capacity in the cloud powering custom application servers" },
      { name: "Amazon S3", purpose: "Scalable object storage for files, backups, and static website hosting" },
      { name: "AWS Lambda", purpose: "Serverless compute engine executing event driven code without server management" },
      { name: "Amazon VPC", purpose: "Isolated virtual network environment provisioning custom subnets and gateways" },
      { name: "Terraform", purpose: "Declarative infrastructure as code tool automating multi cloud resources" },
    ],
    projects: [
      {
        title: "High Availability Multi AZ Web Application Infrastructure",
        brief: "Enterprise web application deployment spanning multiple availability zones with ALB load balancing, auto scaling EC2, and multi AZ RDS database.",
        techStack: ["AWS VPC", "EC2 Auto Scaling", "RDS PostgreSQL", "ALB"],
      },
      {
        title: "Serverless Document Conversion and Notification Pipeline",
        brief: "Event driven image and PDF conversion pipeline triggered by S3 uploads, executed via Lambda, and notified via SNS alerts.",
        techStack: ["AWS S3", "AWS Lambda", "Amazon SNS", "DynamoDB"],
      },
      {
        title: "Automated Enterprise VPC Provisioning with Terraform",
        brief: "Reusable Terraform infrastructure modules provisioning VPCs, public/private subnets, NAT gateways, and secure IAM roles across staging and production.",
        techStack: ["Terraform", "AWS CLI", "CloudWatch", "GitHub Actions"],
      },
    ],
    careerPaths: [
      { role: "Cloud Solutions Architect", description: "Designs secure, scalable, and cost optimized cloud infrastructure systems." },
      { role: "Cloud DevOps Engineer", description: "Automates deployment pipelines, cloud provisioning, and system monitoring." },
      { role: "AWS Cloud Administrator", description: "Manages day to day cloud operations, user permissions, and billing governance." },
      { role: "Site Reliability Engineer (SRE)", description: "Ensures uptime, resilience, and fast incident recovery for cloud services." },
    ],
    faq: [
      { question: "Does this program prepare me for the AWS Solutions Architect certification?", answer: "Yes, the curriculum is closely aligned with the exam blueprint for the AWS Certified Solutions Architect Associate (SAA-C03) exam." },
      { question: "Will I need to pay for AWS cloud resources during the training?", answer: "We guide you on utilizing the AWS Free Tier, which provides 12 months of free access to core services including EC2, S3, and Lambda, minimizing any cloud bill." },
      { question: "Is Terraform covered in this program?", answer: "Yes, you will learn to write declarative Infrastructure as Code (IaC) using Terraform to spin up and tear down cloud environments automatically." },
    ],
    reviewed: false,
  },

  // 14. Embedded Systems
  {
    slug: "embedded-systems",
    name: "Embedded Systems",
    track: "Engineering",
    oneSentenceOutcome: "Master low level firmware engineering, ARM Cortex microcontrollers, peripheral communication protocols (UART, SPI, I2C), and FreeRTOS.",
    whoIsThisFor: [
      "Electronics, electrical, and computer engineering students pursuing embedded systems careers",
      "Software developers seeking to work close to silicon hardware, device drivers, and firmware",
      "Engineers in automotive, medical devices, defense, and industrial instrumentation",
    ],
    prerequisites: "Basic understanding of C programming syntax and fundamental digital electronics concepts.",
    outcomes: [
      "Write high efficiency, bare metal Embedded C code manipulating microcontroller registers directly",
      "Configure and interface peripheral protocols including GPIO, UART, SPI, and I2C",
      "Program hardware timers, pulse width modulation (PWM), and analog to digital converters (ADC)",
      "Manage hardware interrupts, interrupt service routines (ISRs), and nested vector controllers",
      "Develop multi tasking firmware applications utilizing the FreeRTOS real time operating system",
      "Debug embedded hardware using oscilloscopes, logic analyzers, and JTAG/SWD emulators",
    ],
    curriculum: [
      {
        title: "Module 1: Embedded C Fundamentals and Memory Architecture",
        topics: ["Pointers, memory addresses, and pointer arithmetic in C", "Bitwise operators, bit masking, and register manipulation", "Volatile keyword and hardware register qualifiers", "Flash, SRAM, stack, and heap memory layout"],
        tools: ["Embedded C", "GCC Toolchain", "VS Code"],
        miniOutcome: "Manipulate microcontroller hardware registers with type safe bitwise operations.",
      },
      {
        title: "Module 2: ARM Cortex-M Architecture and Register Level Programming",
        topics: ["ARM Cortex-M core registers and instruction set", "Memory mapped I/O and peripheral bus structures (AHB/APB)", "Configuring General Purpose Input/Output (GPIO) modes", "Clock tree configuration: PLL, HCLK, PCLK"],
        tools: ["STM32CubeIDE", "Keil MDK", "ARM Cortex-M"],
        miniOutcome: "Configure microcontroller clock distribution and write bare metal driver code for GPIO pins.",
      },
      {
        title: "Module 3: Hardware Interrupts and Timer Subsystems",
        topics: ["Nested Vectored Interrupt Controller (NVIC) configuration", "Writing non blocking Interrupt Service Routines (ISRs)", "Hardware timers: prescalers, auto reload registers, and delay routines", "Pulse Width Modulation (PWM) generation for motor control"],
        tools: ["STM32CubeIDE", "Logic Analyzer"],
        miniOutcome: "Control real time execution using hardware interrupts and generate high frequency PWM waveforms.",
      },
      {
        title: "Module 4: Serial Communication Protocols (UART, I2C, SPI)",
        topics: ["UART asynchronous serial communication and baud rates", "I2C two wire synchronous protocol: start/stop conditions, addressing", "SPI high speed synchronous serial interface: clock polarity and phase", "Interfacing external EEPROMs, RTCs, and OLED displays"],
        tools: ["Saleae Logic Analyzer", "Oscilloscope", "I2C/SPI Sensors"],
        miniOutcome: "Establish high speed data exchanges with external peripheral chips and sensors.",
      },
      {
        title: "Module 5: Analog to Digital Conversion (ADC) and DMA Channels",
        topics: ["ADC sampling rates, resolution, and successive approximation", "Direct Memory Access (DMA) principles: memory to memory, peripheral to memory", "Continuous multi channel ADC conversion using DMA transfers", "Digital filtering basics"],
        tools: ["STM32CubeIDE", "Analog Sensors"],
        miniOutcome: "Capture continuous high speed analog sensor streams without consuming CPU cycles.",
      },
      {
        title: "Module 6: Real Time Operating Systems (FreeRTOS) and Capstone",
        topics: ["Real time scheduling: preemptive versus cooperative", "Creating FreeRTOS tasks, priorities, and task states", "Inter task communication: queues, semaphores, and mutexes", "Automotive or medical firmware capstone defense"],
        tools: ["FreeRTOS", "STM32F4", "Git"],
        miniOutcome: "Develop and deploy a multi tasking real time firmware application on an ARM Cortex target.",
      },
    ],
    toolsDetailed: [
      { name: "Microcontrollers / ARM Cortex", purpose: "Industry standard 32 bit processor cores powering automotive and industrial devices" },
      { name: "Embedded C", purpose: "Low level programming language providing direct register and memory access" },
      { name: "STM32CubeIDE", purpose: "Comprehensive development environment for STM32 microcontrollers" },
      { name: "FreeRTOS", purpose: "Market leading real time operating system for microcontrollers and small microprocessors" },
      { name: "Logic Analyzer", purpose: "Hardware diagnostic tool verifying digital bus timings and protocol packets" },
    ],
    projects: [
      {
        title: "Automotive CAN Bus Dashboard Gauge Controller",
        brief: "Firmware reading CAN bus speed and RPM telemetry from a vehicle simulator and updating digital dashboard indicators.",
        techStack: ["Embedded C", "ARM Cortex-M4", "CAN Protocol", "FreeRTOS"],
      },
      {
        title: "Medical Vital Signs Monitor Firmware with FreeRTOS",
        brief: "Real time firmware sampling pulse oximetry and ECG sensors across concurrent tasks with priority mutexes and OLED display rendering.",
        techStack: ["STM32", "FreeRTOS", "SPI", "I2C", "DMA"],
      },
      {
        title: "Industrial Multi Channel Modbus RTU Data Logger",
        brief: "High reliability industrial firmware capturing multi sensor telemetry and writing to external flash memory over SPI with CRC verification.",
        techStack: ["Embedded C", "UART", "SPI Flash", "Keil MDK"],
      },
    ],
    careerPaths: [
      { role: "Embedded Firmware Engineer", description: "Writes low level C code for microcontrollers and custom silicon devices." },
      { role: "Device Driver Developer", description: "Constructs communication software bridging hardware peripherals with operating systems." },
      { role: "Automotive Software Engineer", description: "Programs automotive electronic control units (ECUs) and infotainment modules." },
      { role: "Hardware Systems Verification Engineer", description: "Tests and validates physical embedded boards against electrical specifications." },
    ],
    faq: [
      { question: "Which microcontroller family is used in this program?", answer: "We focus on industry standard ARM Cortex-M microcontrollers (specifically the STM32 family) using modern STM32CubeIDE tools." },
      { question: "Will I learn bare metal programming without HAL libraries?", answer: "Yes. You will write bare metal register code from scratch to deeply understand the hardware before transitioning to HAL and FreeRTOS." },
      { question: "Are hardware debugging tools covered?", answer: "Yes, you will learn to use logic analyzers to debug SPI, I2C, and UART protocol waveforms in real time." },
    ],
    reviewed: false,
  },

  // 15. Robotics
  {
    slug: "robotics",
    name: "Robotics",
    track: "Engineering",
    oneSentenceOutcome: "Master robot kinematics, Robot Operating System (ROS), sensor fusion, computer vision navigation, and Gazebo simulation.",
    whoIsThisFor: [
      "Mechanical, mechatronics, electrical, and computer engineering students and graduates",
      "Engineers interested in autonomous mobile robots (AMRs), warehouse robotics, and manipulator arms",
      "Software developers seeking to write spatial navigation and actuation code for physical machines",
    ],
    prerequisites: "Basic programming knowledge in Python or C++. High school geometry and vector mathematics.",
    outcomes: [
      "Understand forward and inverse kinematics for multi link robotic arms and mobile bases",
      "Architect modular robotic software systems using the Robot Operating System (ROS / ROS 2)",
      "Model, simulate, and test complex robot mechanisms within the Gazebo physics environment",
      "Implement sensor fusion with LiDAR, ultrasonic, and inertial measurement units (IMUs)",
      "Apply Simultaneous Localization and Mapping (SLAM) for autonomous indoor navigation",
      "Integrate computer vision algorithms with OpenCV for visual target tracking and obstacle avoidance",
    ],
    curriculum: [
      {
        title: "Module 1: Robotics Fundamentals and Coordinate Transformations",
        topics: ["Spatial descriptions: rotation matrices, Euler angles, and quaternions", "Homogeneous transformation matrices", "Forward kinematics using Denavit Hartenberg (D-H) parameters", "Inverse kinematics formulation and analytical solutions"],
        tools: ["Python", "NumPy", "MATLAB / Octave"],
        miniOutcome: "Calculate end effector 3D coordinates from joint angles for multi degree of freedom robotic arms.",
      },
      {
        title: "Module 2: Robot Operating System (ROS) Architecture and Communication",
        topics: ["ROS computational graph: nodes, master, topics, and messages", "Publish subscribe message passing in Python and C++", "ROS services (request reply) and action servers (long running tasks)", "URDF (Unified Robot Description Format) robot modeling"],
        tools: ["ROS 2", "Ubuntu Linux", "RViz"],
        miniOutcome: "Model a multi joint robot in URDF and publish command signals across custom ROS nodes.",
      },
      {
        title: "Module 3: Physics Simulation with Gazebo and Sensor Integration",
        topics: ["Gazebo physics engine setup: gravity, friction, collisions", "Spawning URDF and SDF robot models into Gazebo environments", "Simulating LiDAR, depth cameras, and IMU sensors", "Visualizing sensor clouds and coordinate frames in RViz"],
        tools: ["Gazebo", "RViz", "ROS 2"],
        miniOutcome: "Simulate an autonomous wheeled robot exploring a dynamic virtual obstacle arena.",
      },
      {
        title: "Module 4: Mobile Robot Kinematics and Motor Control",
        topics: ["Differential drive and omnidirectional mobile robot kinematics", "Wheel odometry calculation and encoder feedback", "PID controller tuning for velocity and position tracking", "Motor drivers, PWM signals, and power electronics"],
        tools: ["Python", "PID Controllers", "Arduino / Microcontrollers"],
        miniOutcome: "Control wheel motors to navigate a physical or simulated rover along targeted trajectories.",
      },
      {
        title: "Module 5: Autonomous Navigation, SLAM, and Path Planning",
        topics: ["Simultaneous Localization and Mapping (SLAM) with Cartographer", "Occupancy grid mapping from LiDAR point scans", "Global path planning: A* and Dijkstra algorithms", "Local obstacle avoidance: Dynamic Window Approach (DWA) in Nav2"],
        tools: ["Nav2", "SLAM Toolbox", "ROS 2"],
        miniOutcome: "Command an autonomous mobile robot to map a floor plan and navigate between goals without collisions.",
      },
      {
        title: "Module 6: Vision Guided Robotics and Manipulation Capstone",
        topics: ["OpenCV image processing and color/shape filtering", "Visual servoing and camera calibration", "MoveIt motion planning framework for robotic arms", "Autonomous warehouse pick and place capstone defense"],
        tools: ["MoveIt", "OpenCV", "ROS 2", "Python"],
        miniOutcome: "Deploy an end to end robotic pipeline detecting objects visually and executing collision free trajectory paths.",
      },
    ],
    toolsDetailed: [
      { name: "ROS (Robot Operating System)", purpose: "Middleware framework providing message passing, hardware abstraction, and device drivers" },
      { name: "Gazebo", purpose: "High fidelity 3D rigid body physics simulator for evaluating robots in realistic environments" },
      { name: "RViz", purpose: "3D visualization tool displaying sensor data, coordinate frames, and robot transforms" },
      { name: "OpenCV", purpose: "Open source computer vision library for object tracking and visual guidance" },
      { name: "MoveIt", purpose: "Motion planning library for robotic manipulators, arms, and inverse kinematics" },
    ],
    projects: [
      {
        title: "Autonomous Warehouse Mobile Robot (AMR) with SLAM",
        brief: "Simulated differential drive robot generating a 2D occupancy map of a warehouse and navigating autonomously between storage racks.",
        techStack: ["ROS 2", "Nav2", "Gazebo", "SLAM Toolbox", "Python"],
      },
      {
        title: "Visual Pick and Place 6-DOF Robotic Arm System",
        brief: "Robotic arm utilizing MoveIt and OpenCV to detect colored parts on a conveyor belt and sort them into designated bins.",
        techStack: ["MoveIt", "OpenCV", "URDF", "Python", "Gazebo"],
      },
      {
        title: "Vision Guided Obstacle Avoidance Rover",
        brief: "Rover utilizing depth camera streams and local costmaps to traverse dynamic obstacle courses safely.",
        techStack: ["ROS 2", "RViz", "Python", "PID Controller"],
      },
    ],
    careerPaths: [
      { role: "Robotics Software Engineer", description: "Develops navigation, control algorithms, and ROS nodes for robotic systems." },
      { role: "Autonomous Navigation Specialist", description: "Implements SLAM, path planning, and sensor fusion for mobile robots." },
      { role: "Mechatronics Engineer", description: "Integrates mechanical structures, sensors, and electronic control circuits." },
      { role: "Robotic Simulation Engineer", description: "Creates digital twins and validates robot behaviors in physics environments." },
    ],
    faq: [
      { question: "Is physical hardware mandatory to complete this course?", answer: "No. The entire curriculum utilizes professional simulation platforms (Gazebo, RViz, and ROS 2) that replicate real world physics, sensors, and actuators." },
      { question: "Do you teach ROS 1 or ROS 2?", answer: "We teach modern ROS 2 (Humble / Iron), which is the current industry standard across commercial robotics enterprises." },
      { question: "What computer operating system is recommended?", answer: "Ubuntu Linux (version 22.04 LTS) is recommended. Windows users can run it seamlessly using dual boot or WSL2." },
    ],
    reviewed: false,
  },

  // 16. VLSI
  {
    slug: "vlsi",
    name: "VLSI",
    track: "Engineering",
    oneSentenceOutcome: "Master digital circuit design, Verilog HDL, register transfer level (RTL) synthesis, static timing analysis, and ASIC/FPGA implementation workflows.",
    whoIsThisFor: [
      "Electronics, electrical, and computer engineering students seeking semiconductor and chip design roles",
      "Engineers preparing for technical interviews at semiconductor design multinationals",
      "Hardware developers wanting to master Verilog HDL and physical ASIC implementation methodologies",
    ],
    prerequisites: "Understanding of digital logic design (Boolean algebra, logic gates, flip flops, and state machines).",
    outcomes: [
      "Model complex combinational and sequential digital circuits using structural and behavioral Verilog HDL",
      "Design Finite State Machines (FSMs) applying Mealy and Moore architectural models",
      "Write comprehensive testbenches validating circuit timing and corner cases in simulation",
      "Perform logic synthesis transforming RTL code into technology mapped gate level netlists",
      "Analyze setup and hold constraints using Static Timing Analysis (STA) principles",
      "Implement and verify digital designs on modern Xilinx FPGA hardware prototyping boards",
    ],
    curriculum: [
      {
        title: "Module 1: Digital Electronics Revision and CMOS Logic Fundamentals",
        topics: ["Number systems, two's complement, and Boolean minimization", "MOSFET switch characteristics, NMOS/PMOS, and CMOS inverter", "Combinational building blocks: multiplexers, decoders, ALUs", "Sequential fundamentals: latches, flip flops, and registers"],
        tools: ["Digital Logic Simulators", "Verilog"],
        miniOutcome: "Analyze silicon transistor level behavior and design optimized combinational logic blocks.",
      },
      {
        title: "Module 2: Verilog Hardware Description Language (HDL) Essentials",
        topics: ["Data types: wire, reg, logic, vectors, and arrays", "Continuous assignment with assign and gate level modeling", "Procedural blocks: always @, initial, and blocking versus non blocking assignments", "Writing modular hierarchical Verilog designs"],
        tools: ["ModelSim", "Icarus Verilog", "GTKWave"],
        miniOutcome: "Author synthesizable Verilog modules describing complex digital logic operations.",
      },
      {
        title: "Module 3: Sequential Circuit Modeling and Finite State Machines (FSM)",
        topics: ["Synchronous versus asynchronous reset architectures", "Designing shift registers, ring counters, and LFSRs", "Mealy and Moore FSM state diagram modeling", "State encoding strategies: binary, gray, and one hot encoding"],
        tools: ["ModelSim", "Verilog"],
        miniOutcome: "Construct glitch free Finite State Machines controlling digital system handshakes.",
      },
      {
        title: "Module 4: Verification, Testbenches, and Simulation Diagnostics",
        topics: ["Writing comprehensive testbenches: clocks, resets, and stimulus generation", "Self checking testbenches with assert and file I/O", "Code coverage metrics: line, branch, and toggle coverage", "Debugging waveform traces with GTKWave and ModelSim"],
        tools: ["ModelSim", "GTKWave", "Verilog"],
        miniOutcome: "Verify digital design robustness by catching functional defects in pre synthesis simulation.",
      },
      {
        title: "Module 5: RTL Synthesis, Constraints, and FPGA Implementation",
        topics: ["RTL synthesis flow: translation, optimization, and mapping", "Xilinx Vivado toolchain and design flow", "Writing timing and pin constraints (XDC format)", "FPGA architecture: LUTs, flip flops, BRAM, and DSP slices"],
        tools: ["Xilinx Vivado", "FPGA Boards"],
        miniOutcome: "Synthesize RTL code into technology netlists and program Xilinx FPGA hardware.",
      },
      {
        title: "Module 6: Static Timing Analysis (STA), ASIC Flow, and Capstone",
        topics: ["Setup time, hold time, clock skew, and jitter definitions", "Timing paths: register to register, input to register", "Resolving timing violations (metastability, clock domain crossing)", "ASIC flow overview: synthesis, place and route, tapeout"],
        tools: ["Vivado Timing Analyzer", "OpenROAD"],
        miniOutcome: "Perform static timing analysis verifying that the digital design operates at targeted clock frequencies.",
      },
    ],
    toolsDetailed: [
      { name: "Verilog HDL", purpose: "Industry standard hardware description language modeling digital electronic systems" },
      { name: "ModelSim", purpose: "High performance simulation environment for verifying Verilog and VHDL code" },
      { name: "Xilinx Vivado", purpose: "Premier FPGA synthesis and hardware implementation design suite" },
      { name: "GTKWave", purpose: "Lightweight waveform viewer for visualizing digital signal transitions" },
      { name: "FPGA Prototyping", purpose: "Field Programmable Gate Array hardware validating chip designs before silicon fabrication" },
    ],
    projects: [
      {
        title: "16-Bit RISC Microprocessor Architecture Design",
        brief: "Synthesizable 16 bit RISC processor featuring an instruction fetch unit, register file, ALU, control logic, and multi stage pipeline.",
        techStack: ["Verilog HDL", "ModelSim", "Xilinx Vivado"],
      },
      {
        title: "High Speed UART Communication Controller with FIFO Buffers",
        brief: "Universal Asynchronous Receiver Transmitter supporting configurable baud rates, parity check generators, and 64 byte dual port FIFO buffers.",
        techStack: ["Verilog", "GTKWave", "FPGA Testing"],
      },
      {
        title: "Digital Traffic Controller Finite State Machine",
        brief: "Multi intersection smart traffic controller handling pedestrian request sensors, priority emergency overrides, and yellow clearance intervals.",
        techStack: ["Verilog HDL", "FSM Design", "ModelSim"],
      },
    ],
    careerPaths: [
      { role: "RTL Design Engineer", description: "Authors synthesizable Verilog code for digital circuits and microchip blocks." },
      { role: "Design Verification Engineer (DV)", description: "Develops testbenches and simulation environments to verify silicon designs." },
      { role: "FPGA Engineer", description: "Implements and tests high speed digital signal processing algorithms on FPGA hardware." },
      { role: "Physical Design Trainee", description: "Assists with floorplanning, clock tree synthesis, and place and route for ASICs." },
    ],
    faq: [
      { question: "Do I need physical FPGA boards to complete the program?", answer: "No. You can complete all synthesis, simulation, and timing verification steps using industry standard software tools (Vivado, ModelSim, and GTKWave)." },
      { question: "Is Verilog or SystemVerilog taught?", answer: "We focus on Verilog HDL for RTL design fundamentals and introduce SystemVerilog constructs for verification and testbenches." },
      { question: "Does the course cover Static Timing Analysis (STA)?", answer: "Yes. Module 6 covers setup and hold times, slack calculation, and resolving timing closure violations in detail." },
    ],
    reviewed: false,
  },
];
