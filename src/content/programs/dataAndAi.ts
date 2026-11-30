import { CourseDetailContent } from "./types";

export const dataAndAiPrograms: CourseDetailContent[] = [
  // 6. Data Science
  {
    slug: "data-science",
    name: "Data Science",
    track: "Data & AI",
    oneSentenceOutcome: "Master exploratory data analysis, statistical modeling, machine learning pipelines, and interactive executive visualization with Python, Tableau, and TensorFlow.",
    whoIsThisFor: [
      "Graduates wanting to launch careers as Data Scientists, Data Analysts, or BI specialists",
      "Software engineers looking to transition into statistical modeling and applied data pipelines",
      "Business and finance professionals needing to convert raw data into predictive business decisions",
    ],
    prerequisites: "Basic computational mindset and secondary school mathematics. Prior coding experience is not required.",
    outcomes: [
      "Clean, transform, and wrangle complex messy datasets using Python Pandas and NumPy",
      "Conduct rigorous exploratory data analysis (EDA) and identify hidden statistical distributions",
      "Train, validate, and tune supervised and unsupervised machine learning models with Scikit-learn",
      "Create interactive visual business dashboards and KPI reports using Tableau Desktop",
      "Implement deep learning neural networks for regression and classification using TensorFlow",
      "Communicate data insights persuasively to non technical executive stakeholders",
    ],
    curriculum: [
      {
        title: "Module 1: Python for Data Science and Vectorized Computation",
        topics: ["Python environment setup and Jupyter notebooks", "NumPy array creation, indexing, and vector operations", "Matrix algebra and mathematical functions", "Performance profiling with vectorized code"],
        tools: ["Python", "NumPy", "Jupyter Notebook"],
        miniOutcome: "Perform high speed mathematical calculations on multidimensional arrays.",
      },
      {
        title: "Module 2: Data Wrangling and Analysis with Pandas",
        topics: ["Series and DataFrame structures", "Importing CSV, Excel, and SQL tables", "Handling missing values, duplicates, and outliers", "GroupBy aggregations, pivots, and merges"],
        tools: ["Pandas", "Python"],
        miniOutcome: "Transform inconsistent raw data feeds into clean, standardized analysis tables.",
      },
      {
        title: "Module 3: Visual Analytics and Dashboarding with Tableau",
        topics: ["Connecting data sources in Tableau", "Bar, line, heat map, and scatter plots", "Calculated fields and level of detail (LOD) expressions", "Building interactive executive dashboards"],
        tools: ["Tableau Desktop", "Tableau Public"],
        miniOutcome: "Publish interactive visual dashboards that reveal actionable business trends.",
      },
      {
        title: "Module 4: Applied Statistics, Probability, and Hypothesis Testing",
        topics: ["Descriptive metrics: mean, variance, skewness", "Probability distributions: Normal, Binomial, Poisson", "Confidence intervals and Central Limit Theorem", "A/B testing and hypothesis tests (t-tests, ANOVA)"],
        tools: ["SciPy", "Statsmodels", "Seaborn"],
        miniOutcome: "Validate experimental hypotheses using rigorous statistical test statistics.",
      },
      {
        title: "Module 5: Supervised Machine Learning and Model Tuning",
        topics: ["Linear and Logistic Regression algorithms", "Decision Trees and Random Forest ensembles", "Feature scaling and categorical encoding", "Hyperparameter tuning and cross validation"],
        tools: ["Scikit-learn", "Python"],
        miniOutcome: "Train predictive classification and regression models evaluating accuracy metrics.",
      },
      {
        title: "Module 6: Unsupervised Learning, Neural Nets, and Capstone",
        topics: ["K-Means clustering and PCA dimensionality reduction", "Neural network architecture with TensorFlow", "Model persistence and deployment", "Executive capstone presentation defense"],
        tools: ["TensorFlow", "Keras", "Pickle"],
        miniOutcome: "Deploy an end to end data science pipeline that predicts future outcomes from raw inputs.",
      },
    ],
    toolsDetailed: [
      { name: "Python", purpose: "Primary computing language for data exploration, algorithm training, and automation" },
      { name: "R", purpose: "Statistical programming environment for specialized hypothesis tests" },
      { name: "TensorFlow", purpose: "Open source machine learning framework for training deep neural architectures" },
      { name: "Tableau", purpose: "Industry leading visual analytics platform for executive business dashboards" },
      { name: "Pandas", purpose: "High performance data manipulation library for structured tabular records" },
    ],
    projects: [
      {
        title: "Customer Churn Prediction and Retention Analytics",
        brief: "Trained predictive ensemble models on historical telecom user behavior to identify cancellation risks and recommend targeted retention campaigns.",
        techStack: ["Python", "Pandas", "Scikit-learn", "Tableau"],
      },
      {
        title: "E Commerce Demand Forecasting and Inventory Optimizer",
        brief: "Constructed time series regression models to forecast seasonal warehouse inventory demand and minimize stockout penalties.",
        techStack: ["Python", "Statsmodels", "Seaborn", "NumPy"],
      },
      {
        title: "Healthcare Patient Readmission Risk Scoring",
        brief: "Built an interpretable classification pipeline evaluating clinical risk metrics to reduce preventable hospital readmissions.",
        techStack: ["Python", "TensorFlow", "Scikit-learn", "Matplotlib"],
      },
      {
        title: "Retail Executive Visual KPI Cockpit in Tableau",
        brief: "Designed a multi tier interactive dashboard tracking cross regional retail profitability, margin variances, and sales velocity.",
        techStack: ["Tableau Desktop", "PostgreSQL", "Excel"],
      },
    ],
    careerPaths: [
      { role: "Data Scientist", description: "Builds mathematical models and algorithms to solve high value business questions." },
      { role: "Data Analyst", description: "Extracts, cleans, and presents operational insights to functional leadership." },
      { role: "Business Intelligence Analyst", description: "Designs and maintains automated visual reporting dashboards for enterprise metrics." },
      { role: "Machine Learning Associate", description: "Supports the deployment and monitoring of predictive models in production." },
    ],
    faq: [
      { question: "Is advanced calculus required to learn data science here?", answer: "No. We teach the applied mathematical concepts visually and practically, focusing on how algorithms function rather than abstract proofs." },
      { question: "Does the course include both Python and Tableau?", answer: "Yes, you will master Python for coding algorithms and Tableau for crafting executive business dashboards." },
      { question: "Are capstone projects evaluated by mentors?", answer: "Yes. Every student presents their capstone project to a mentor panel during live review sessions." },
    ],
    reviewed: false,
  },

  // 7. Generative AI
  {
    slug: "generative-ai",
    name: "Generative AI",
    track: "Data & AI",
    oneSentenceOutcome: "Master foundation models, prompt engineering, Retrieval Augmented Generation (RAG), LangChain, and fine tuning autonomous AI agents.",
    whoIsThisFor: [
      "Software developers seeking to build generative AI features into web and mobile applications",
      "Data practitioners wanting to master LLM orchestration, vector embeddings, and autonomous agents",
      "Product managers and innovators needing to implement enterprise AI automation workflows",
    ],
    prerequisites: "Working knowledge of Python syntax. Understanding of basic API requests is helpful.",
    outcomes: [
      "Master systematic prompt engineering protocols including few shot prompting and Chain of Thought",
      "Orchestrate complex generative workflows using LangChain and LlamaIndex",
      "Build production grade Retrieval Augmented Generation (RAG) pipelines with vector databases",
      "Fine tune open weights foundation models using LoRA and QLoRA parameter efficient methods",
      "Synthesize visual media and control generation using Stable Diffusion and ControlNet",
      "Implement guardrails, evaluations, and safety checks on model outputs",
    ],
    curriculum: [
      {
        title: "Module 1: Foundation Models, Tokens, and Prompt Engineering",
        topics: ["Transformer architecture principles and self attention", "Tokenization and context window limits", "Zero shot, few shot, and directional stimulus prompting", "Chain of Thought and self consistency techniques"],
        tools: ["OpenAI API", "Anthropic Claude", "Python"],
        miniOutcome: "Engineer prompt templates that consistently generate structured, hallucination free outputs.",
      },
      {
        title: "Module 2: Embeddings and Vector Search Databases",
        topics: ["High dimensional text embeddings and cosine similarity", "Vector database indexing strategies (HNSW, IVFFlat)", "Setting up ChromaDB, Pinecone, and pgvector", "Semantic chunking strategies"],
        tools: ["ChromaDB", "Pinecone", "OpenAI Embeddings"],
        miniOutcome: "Store and retrieve relevant document passages using semantic vector similarity search.",
      },
      {
        title: "Module 3: Retrieval Augmented Generation (RAG) Systems",
        topics: ["Building production RAG architectures", "Query rewriting and hypothetical document embeddings (HyDE)", "Reranking search results with cross encoders", "Evaluating retrieval with RAGAS metrics"],
        tools: ["LangChain", "LlamaIndex", "Python"],
        miniOutcome: "Construct an internal enterprise Q&A assistant anchored to private company knowledge bases.",
      },
      {
        title: "Module 4: Autonomous Agents and Tool Calling",
        topics: ["ReAct framework and reasoning loops", "Function calling and tool invocation", "Multi agent coordination with LangGraph", "Managing state, memory, and task handoffs"],
        tools: ["LangGraph", "LangChain", "Python"],
        miniOutcome: "Deploy autonomous AI agents capable of browsing the web, executing code, and updating databases.",
      },
      {
        title: "Module 5: Fine Tuning Open Weights Models (LoRA & QLoRA)",
        topics: ["Instruction tuning versus continuous pretraining", "Quantization: 4 bit and 8 bit precision", "Parameter efficient fine tuning with LoRA and PEFT", "Hugging Face transformers and datasets"],
        tools: ["Hugging Face", "PyTorch", "Google Colab", "PEFT"],
        miniOutcome: "Fine tune an open weights LLM (Llama 3 or Mistral) on custom proprietary domain records.",
      },
      {
        title: "Module 6: Image Synthesis, Multimodal AI, and Deployment",
        topics: ["Latent diffusion models and noise schedules", "Stable Diffusion prompt weights, LoRAs, and ControlNet", "Multimodal models: vision inputs and audio transcription", "Deploying generative services on cloud endpoints"],
        tools: ["Stable Diffusion", "Whisper", "FastAPI", "Vercel"],
        miniOutcome: "Deploy a production ready multimodal application generating custom text and imagery.",
      },
    ],
    toolsDetailed: [
      { name: "ChatGPT / OpenAI API", purpose: "State of the art language models for reasoning and text generation" },
      { name: "Stable Diffusion", purpose: "Open source latent diffusion models for precision visual synthesis" },
      { name: "Hugging Face", purpose: "Hub and library for discovering, testing, and fine tuning open weights models" },
      { name: "Prompt Engineering", purpose: "Techniques for structuring model prompts to ensure deterministic output" },
      { name: "LangChain", purpose: "Framework for chaining LLMs, vector memories, and external tools" },
    ],
    projects: [
      {
        title: "Enterprise Regulatory Compliance Document Copilot",
        brief: "A private RAG copilot enabling legal analysts to query thousands of regulatory PDFs with precise citation footnotes.",
        techStack: ["LangChain", "ChromaDB", "OpenAI API", "Streamlit"],
      },
      {
        title: "Autonomous Research and Market Intelligence Agent",
        brief: "A multi agent workflow that searches financial news, summarizes earnings transcripts, and generates executive briefing memos.",
        techStack: ["LangGraph", "Tavily Search API", "Python", "FastAPI"],
      },
      {
        title: "E Commerce Studio Product Photography Generator",
        brief: "An image generation pipeline converting raw studio product cuts into photorealistic catalog lifestyle photos.",
        techStack: ["Stable Diffusion", "ControlNet", "Automatic1111", "Python"],
      },
    ],
    careerPaths: [
      { role: "Generative AI Engineer", description: "Builds, tunes, and deploys applications powered by foundation language and diffusion models." },
      { role: "Prompt Engineer & LLM Specialist", description: "Optimizes prompt chains, evals, and system instructions for business systems." },
      { role: "AI Solutions Architect", description: "Designs enterprise AI workflows, RAG systems, and model governance frameworks." },
      { role: "Machine Learning Engineer (NLP)", description: "Fine tunes and operates language models in corporate technical environments." },
    ],
    faq: [
      { question: "Do I need a high end GPU on my personal computer?", answer: "No. We utilize cloud based GPU notebook environments (such as Google Colab and cloud instances) for all fine tuning and inference labs." },
      { question: "Will I learn how to build real applications with AI?", answer: "Yes, you will integrate foundation models into real web APIs, connect vector databases, and build autonomous agents." },
      { question: "Does the course cover both text and image generation?", answer: "Yes, the curriculum covers large language models (LLMs) and diffusion based image synthesis with Stable Diffusion." },
    ],
    reviewed: false,
  },

  // 8. Deep Learning
  {
    slug: "deep-learning",
    name: "Deep Learning",
    track: "Data & AI",
    oneSentenceOutcome: "Master neural network architectures, computer vision, sequence models, transformers, and GPU accelerated training with PyTorch and TensorFlow.",
    whoIsThisFor: [
      "Data scientists wanting to specialize in perceptual AI, vision, and natural language processing",
      "Software engineers looking to understand mathematical neural network internals and backpropagation",
      "Researchers and graduate students seeking hands on mastery of PyTorch and deep model architectures",
    ],
    prerequisites: "Good foundation in Python programming and basic linear algebra. Prior machine learning knowledge is helpful.",
    outcomes: [
      "Implement artificial neural networks from first principles using tensor operations in PyTorch",
      "Train deep Convolutional Neural Networks (CNNs) for image classification and object detection",
      "Construct Recurrent Neural Networks (RNNs) and LSTMs for time series and sequential modeling",
      "Understand attention mechanisms and implement self attention transformer layers",
      "Mitigate overfitting using batch normalization, dropout, data augmentation, and learning rate schedules",
      "Optimize model inference latency using quantization and TensorRT export",
    ],
    curriculum: [
      {
        title: "Module 1: Tensors, Computation Graphs, and Backpropagation",
        topics: ["Tensors and GPU acceleration", "Automatic differentiation and autograd engines", "Forward pass, loss computation, and backpropagation", "Gradient descent optimizers: SGD, Adam, AdamW"],
        tools: ["PyTorch", "Python", "CUDA"],
        miniOutcome: "Build and train a multi layer perceptron completely from scratch without high level abstractions.",
      },
      {
        title: "Module 2: Convolutional Neural Networks (CNNs) and Computer Vision",
        topics: ["Convolution operations, stride, padding, and pooling", "Classic CNN architectures: VGG, ResNet, EfficientNet", "Data augmentation techniques", "Transfer learning and feature extraction"],
        tools: ["PyTorch", "torchvision", "OpenCV"],
        miniOutcome: "Train high accuracy image classifiers utilizing pretrained residual network weights.",
      },
      {
        title: "Module 3: Advanced Vision: Object Detection and Segmentation",
        topics: ["Object localization and bounding box regression", "You Only Look Once (YOLO) architecture and inference", "Semantic segmentation with U-Net", "Intersection over Union (IoU) and mAP metrics"],
        tools: ["Ultralytics YOLO", "PyTorch", "Roboflow"],
        miniOutcome: "Deploy real time object detection models tracking items across live video streams.",
      },
      {
        title: "Module 4: Recurrent Networks and Sequence Modeling",
        topics: ["Sequential data representation and vanishing gradients", "Long Short Term Memory (LSTM) cell architecture", "Gated Recurrent Units (GRUs)", "Time series anomaly detection"],
        tools: ["PyTorch", "Pandas", "Matplotlib"],
        miniOutcome: "Model sequential datasets and forecast non linear temporal trends.",
      },
      {
        title: "Module 5: Attention Mechanisms and Transformers",
        topics: ["Encoder decoder architectures and the attention bottleneck", "Scaled dot product self attention and multi head attention", "Positional encodings and transformer blocks", "BERT and GPT architecture comparisons"],
        tools: ["Hugging Face", "PyTorch"],
        miniOutcome: "Implement transformer attention layers and inspect cross head attention weights.",
      },
      {
        title: "Module 6: Model Optimization, Export, and Production Inference",
        topics: ["Model pruning and weight quantization (INT8)", "Exporting to ONNX and TensorRT formats", "Serving deep models via FastAPI endpoints", "Performance benchmarking and GPU memory management"],
        tools: ["ONNX", "FastAPI", "Docker", "TensorRT"],
        miniOutcome: "Package and deploy a trained neural model delivering sub 20ms inference latency.",
      },
    ],
    toolsDetailed: [
      { name: "Python", purpose: "Core computational language for scientific neural model engineering" },
      { name: "PyTorch", purpose: "Leading dynamic deep learning framework favored in research and industry" },
      { name: "TensorFlow", purpose: "Production machine learning platform with rich deployment tooling" },
      { name: "Keras", purpose: "High level neural network API for rapid prototyping and experiments" },
      { name: "CNNs & RNNs", purpose: "Core neural topologies for spatial imagery and temporal sequences" },
    ],
    projects: [
      {
        title: "Real Time Industrial Defect Detection with YOLO",
        brief: "Trained vision models on factory conveyor belts to identify manufacturing surface defects with 96% mean average precision.",
        techStack: ["PyTorch", "YOLOv8", "OpenCV", "Roboflow"],
      },
      {
        title: "Medical Chest X Ray Pathology Classifier",
        brief: "Implemented transfer learning on ResNet50 to classify radiological anomalies across 14 thoracic disease categories.",
        techStack: ["PyTorch", "torchvision", "Scikit-learn"],
      },
      {
        title: "Financial Market Volatility Sequence Forecaster",
        brief: "Bidirectional LSTM network modeling multi asset order book depth to predict intraday volatility surges.",
        techStack: ["TensorFlow", "Keras", "NumPy", "Pandas"],
      },
    ],
    careerPaths: [
      { role: "Deep Learning Engineer", description: "Designs and trains artificial neural networks for vision, audio, and language tasks." },
      { role: "Computer Vision Specialist", description: "Builds perceptual image recognition and video intelligence systems." },
      { role: "AI Research Associate", description: "Experiments with novel architectures, loss functions, and optimization techniques." },
      { role: "Machine Learning Engineer", description: "Deploys, monitors, and scales deep learning models on cloud compute clusters." },
    ],
    faq: [
      { question: "Is PyTorch or TensorFlow emphasized in this course?", answer: "PyTorch is our primary training framework due to its widespread adoption across modern AI research and enterprise engineering, with TensorFlow covered for production deployment." },
      { question: "Will I understand how backpropagation actually works mathematically?", answer: "Yes. You will write code implementing automatic gradient computation and backward passes from first principles before using high level layers." },
      { question: "Do I need prior experience with computer vision?", answer: "No, we introduce image processing fundamentals and convolutional filters from step one." },
    ],
    reviewed: false,
  },

  // 9. Machine Learning & AI
  {
    slug: "machine-learning-and-ai",
    name: "Machine Learning & AI",
    track: "Data & AI",
    oneSentenceOutcome: "Master classical machine learning algorithms, statistical data prep, feature engineering, ensemble methods, and automated model pipelines with Scikit-learn.",
    whoIsThisFor: [
      "Programmers wanting to transition from standard procedural logic to statistical learning models",
      "Data analysts ready to advance from descriptive reports to predictive algorithmic modeling",
      "Engineering students preparing for machine learning interviews and Kaggle competitive problem solving",
    ],
    prerequisites: "Basic Python programming skills. Familiarity with basic high school algebra and arrays.",
    outcomes: [
      "Clean, encode, and scale complex feature matrices for algorithmic processing",
      "Build regression models to forecast continuous quantitative targets",
      "Construct classification models to predict binary and multi class outcomes",
      "Tune ensemble algorithms including Random Forests and Gradient Boosted Trees (XGBoost)",
      "Evaluate algorithmic generalization using cross validation, ROC AUC curves, and confusion matrices",
      "Package and serve machine learning models as interactive REST prediction APIs",
    ],
    curriculum: [
      {
        title: "Module 1: Machine Learning Foundations and Data Preparation",
        topics: ["Supervised versus unsupervised learning paradigms", "Feature types: continuous, ordinal, and nominal", "Missing data imputation strategies", "Standardization, MinMax scaling, and one hot encoding"],
        tools: ["Python", "Scikit-learn", "Pandas"],
        miniOutcome: "Transform raw unstructured business records into standardized numerical feature matrices.",
      },
      {
        title: "Module 2: Regression Algorithms and Continuous Predictions",
        topics: ["Ordinary Least Squares (OLS) Linear Regression", "Cost functions, mean squared error, and gradient descent", "Ridge and Lasso regularization (L1/L2)", "Polynomial regression and non linear feature spaces"],
        tools: ["Scikit-learn", "NumPy", "Matplotlib"],
        miniOutcome: "Train calibrated regression models predicting continuous financial and real estate values.",
      },
      {
        title: "Module 3: Classification Algorithms and Decision Boundaries",
        topics: ["Logistic Regression and sigmoid probability mapping", "K-Nearest Neighbors (KNN) classification", "Support Vector Machines (SVM) and kernel tricks", "Decision Trees and entropy impurity metrics"],
        tools: ["Scikit-learn", "Seaborn"],
        miniOutcome: "Construct classification boundaries categorizing complex multi dimensional samples.",
      },
      {
        title: "Module 4: Ensemble Techniques and Gradient Boosting",
        topics: ["Bagging methods and Random Forests", "Boosting principles: AdaBoost and Gradient Boosted Machines", "XGBoost and LightGBM implementations", "Feature importance interpretation"],
        tools: ["XGBoost", "LightGBM", "Scikit-learn"],
        miniOutcome: "Train production grade gradient boosted tree ensembles maximizing predictive accuracy.",
      },
      {
        title: "Module 5: Model Evaluation, Validation, and Diagnostics",
        topics: ["K-Fold cross validation and stratified sampling", "Precision, recall, F1-score, and confusion matrices", "Receiver Operating Characteristic (ROC) and AUC scores", "Bias variance tradeoff diagnosis"],
        tools: ["Scikit-learn", "Yellowbrick"],
        miniOutcome: "Diagnose model weaknesses and defend predictive reliability using objective metrics.",
      },
      {
        title: "Module 6: Unsupervised Clustering and Model Deployment",
        topics: ["K-Means clustering and optimal cluster selection", "Hierarchical clustering and dendrograms", "Principal Component Analysis (PCA) dimensionality reduction", "Saving models with Joblib and serving predictions via FastAPI"],
        tools: ["Scikit-learn", "FastAPI", "Joblib"],
        miniOutcome: "Discover latent patterns in unlabeled customer data and deploy a live prediction microservice.",
      },
    ],
    toolsDetailed: [
      { name: "Scikit-learn", purpose: "Standard Python library for classical machine learning algorithms and pipelines" },
      { name: "Python", purpose: "Core programming language for numerical data manipulation and modeling" },
      { name: "NumPy", purpose: "Vectorized linear algebra and array manipulation engine" },
      { name: "Matplotlib & Seaborn", purpose: "Statistical plotting libraries for visualizing data distributions" },
      { name: "XGBoost", purpose: "Optimized gradient boosted decision tree library for competitive accuracy" },
    ],
    projects: [
      {
        title: "Loan Credit Risk and Default Assessment Classifier",
        brief: "Trained gradient boosted ensembles predicting the probability of retail loan defaults to support automated underwriting.",
        techStack: ["Python", "XGBoost", "Scikit-learn", "Pandas"],
      },
      {
        title: "Real Estate Property Value Estimation Engine",
        brief: "Constructed regularized linear and tree regression pipelines predicting property sale prices across historical urban sales.",
        techStack: ["Python", "Scikit-learn", "NumPy", "Seaborn"],
      },
      {
        title: "Customer Market Segmentation Clustering Model",
        brief: "Applied K-Means and PCA to group high value retail buyers based on purchasing frequency, basket size, and recency.",
        techStack: ["Scikit-learn", "Matplotlib", "FastAPI"],
      },
    ],
    careerPaths: [
      { role: "Machine Learning Engineer", description: "Builds, optimizes, and maintains production predictive algorithms." },
      { role: "Data Scientist", description: "Applies statistical modeling to solve operational business challenges." },
      { role: "Quantitative Analyst", description: "Models financial risk and asset price behaviors using mathematical methods." },
      { role: "Predictive Analytics Specialist", description: "Delivers algorithmic forecasts to sales, marketing, and supply chain teams." },
    ],
    faq: [
      { question: "What is the difference between this course and Data Science?", answer: "Data Science covers data wrangling, Tableau dashboarding, and broader analytics. This course focuses specifically on algorithmic modeling, mathematical feature engineering, and predictive pipelines." },
      { question: "Will I learn how to prevent overfitting?", answer: "Yes. You will learn cross validation, regularization (L1/L2), pruning, and diagnostic learning curves to ensure strong real world generalization." },
      { question: "Do we deploy models as live APIs?", answer: "Yes, you will serialize your models with Joblib and wrap them in a FastAPI web service for real time predictions." },
    ],
    reviewed: false,
  },

  // 10. Power BI
  {
    slug: "power-bi",
    name: "Power BI",
    track: "Data & AI",
    oneSentenceOutcome: "Master enterprise business intelligence, automated ETL pipelines with Power Query, complex DAX calculations, and interactive executive reporting suites.",
    whoIsThisFor: [
      "Business and financial analysts transitioning from static Excel spreadsheets to interactive dashboards",
      "Operations, sales, and HR managers wanting automated real time performance reporting",
      "Aspiring BI specialists preparing for Microsoft Power BI Data Analyst certifications",
    ],
    prerequisites: "Basic familiarity with Microsoft Excel formulas and tabular spreadsheets. No prior coding required.",
    outcomes: [
      "Connect and blend disparate data sources including SQL databases, Excel, CSV, and cloud endpoints",
      "Transform messy operational data into clean analytical schemas using Power Query ETL",
      "Design normalized star schemas and relationship models avoiding circular dependencies",
      "Author sophisticated analytical measures and KPI metrics using Data Analysis Expressions (DAX)",
      "Build responsive, high impact executive dashboards with bookmarks, drillthroughs, and tooltips",
      "Publish, manage, and schedule automated report refreshes on the Power BI Service cloud platform",
    ],
    curriculum: [
      {
        title: "Module 1: Business Intelligence Overview and Power BI Architecture",
        topics: ["Self service BI concepts versus traditional reporting", "Power BI Desktop interface and components", "Connecting to flat files, folders, and web data feeds", "Basic visual types: bar, line, cards, and slicers"],
        tools: ["Power BI Desktop", "Excel"],
        miniOutcome: "Import raw business files and construct an initial multi visual operational summary.",
      },
      {
        title: "Module 2: Data Extraction and Transformation with Power Query",
        topics: ["M formula language fundamentals", "Pivoting, unpivoting, and splitting columns", "Conditional columns and custom text transformations", "Appending and merging relational queries"],
        tools: ["Power Query", "M Language"],
        miniOutcome: "Automate complex data cleaning flows that run automatically on new data imports.",
      },
      {
        title: "Module 3: Data Modeling and Star Schema Design",
        topics: ["Fact tables versus dimension tables", "Star schema architecture and best practices", "Relationship cardinality (1:M, M:M) and cross filter direction", "Creating standardized date hierarchy tables"],
        tools: ["Power BI Desktop"],
        miniOutcome: "Structure clean relational models ensuring lightning fast query response times.",
      },
      {
        title: "Module 4: DAX Calculations: Calculated Columns and Measures",
        topics: ["Row context versus filter context in DAX", "Core aggregate functions: SUM, AVERAGE, COUNTROWS", "Logical and conditional expressions: IF, SWITCH", "Calculated columns versus dynamic measures"],
        tools: ["DAX", "Power BI Desktop"],
        miniOutcome: "Write robust DAX expressions calculating responsive business metrics on the fly.",
      },
      {
        title: "Module 5: Advanced DAX: Time Intelligence and CALCULATE",
        topics: ["The CALCULATE function and filter modification", "Time intelligence: YTD, QTD, SamePeriodLastYear", "Moving averages and rolling aggregations", "Ranking, ratios, and ALL/ALLEXCEPT filters"],
        tools: ["DAX", "DAX Studio"],
        miniOutcome: "Compute sophisticated month over month growth, year to date totals, and market share metrics.",
      },
      {
        title: "Module 6: Enterprise Dashboard UX, Security, and Cloud Service",
        topics: ["Interactive drillthroughs, page tooltips, and bookmarks", "Row Level Security (RLS) implementation", "Publishing reports to Power BI Service", "Scheduling automatic data refreshes and setting email alerts"],
        tools: ["Power BI Service", "DAX Studio"],
        miniOutcome: "Deploy a secured, automated executive dashboard accessed by enterprise leaders on web and mobile.",
      },
    ],
    toolsDetailed: [
      { name: "Power BI Desktop", purpose: "Core Windows application for data modeling, DAX authoring, and visual creation" },
      { name: "DAX", purpose: "Data Analysis Expressions language calculating complex contextual business metrics" },
      { name: "Power Query", purpose: "Automated ETL engine for cleaning, transforming, and merging disparate data feeds" },
      { name: "Data Modeling", purpose: "Architectural discipline creating star schemas and dimensional relationships" },
      { name: "Power BI Service", purpose: "Cloud SaaS portal for sharing, securing, and scheduling enterprise dashboards" },
    ],
    projects: [
      {
        title: "Global Supply Chain and Logistics Performance Cockpit",
        brief: "Multi country dashboard tracking container transit times, carrier SLA adherence, freight costs, and inventory stockouts.",
        techStack: ["Power BI Desktop", "Power Query", "DAX", "SQL"],
      },
      {
        title: "Healthcare Clinic Operations and Patient Flow Suite",
        brief: "Real time dashboard tracking physician utilization, emergency room wait times, and appointment cancellation ratios.",
        techStack: ["Power BI", "DAX", "Excel", "Row Level Security"],
      },
      {
        title: "Retail E Commerce Revenue and Margin Growth Console",
        brief: "Executive financial dashboard with custom year over year variances, customer lifetime value distributions, and product returns.",
        techStack: ["Power BI", "DAX Studio", "Star Schema"],
      },
    ],
    careerPaths: [
      { role: "Power BI Developer", description: "Builds, maintains, and optimizes enterprise reporting dashboards." },
      { role: "Business Intelligence Analyst", description: "Translates operational data into actionable visual insights for management." },
      { role: "Data Visualization Specialist", description: "Designs intuitive, visually compelling executive reporting interfaces." },
      { role: "Financial Reporting Analyst", description: "Automates monthly corporate financial and operational reviews." },
    ],
    faq: [
      { question: "Is Power BI difficult to learn for someone who only knows Excel?", answer: "No. Power BI builds naturally on familiar spreadsheet concepts like Pivot Tables and VLOOKUP, making it the smoothest career transition into modern business intelligence." },
      { question: "Do I need a Windows computer for Power BI Desktop?", answer: "Power BI Desktop runs natively on Windows. Mac users can run it seamlessly using virtual machines or cloud desktop instances." },
      { question: "Will I learn advanced DAX formulas in this course?", answer: "Yes, you will master filter context, CALCULATE modifiers, and time intelligence formulas like YTD and SamePeriodLastYear." },
    ],
    reviewed: false,
  },
];
