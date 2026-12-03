export const personalInfo = {
  name: "Mannepalli Harsha Priya",
  shortName: "Harsha Priya",
  headline: "AI & ML Student | Python Developer | Aspiring Software Engineer",
  subheadline: "Building intelligent solutions through AI, machine learning, data and software development.",
  bio: "I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning, passionate about building practical technology solutions. I enjoy exploring machine learning, data analysis, software development and AI-driven applications. Through academic and personal projects, I continuously develop my technical skills, problem-solving abilities and collaborative mindset.",
  email: "harshapriyamannepalli@gmail.com",
  github: "https://github.com/harshapriya", // editable placeholder
  linkedin: "https://linkedin.com/in/mannepalli-harsha-priya", // editable placeholder
  college: "Kalasalingam Academy of Research and Education",
  degree: "B.Tech Computer Science and Engineering (AI & ML)",
  graduation: "2028",
  cgpa: "8.91",
  location: "India",
  status: "Open to AI/ML & Software Engineering Internships",
  roles: [
    "AI & ML Enthusiast",
    "Python Developer",
    "Software Engineer in Progress",
    "Problem Solver"
  ]
};

export const quickStats = [
  { label: "Current CGPA", value: "8.91", detail: "Kalasalingam Academy", highlight: true },
  { label: "Graduation", value: "2028", detail: "B.Tech CSE (AI & ML)", highlight: false },
  { label: "Intermediate", value: "96.4%", detail: "Narayana Junior College", highlight: false },
  { label: "Core Projects", value: "4+", detail: "AI, ML & Agriculture", highlight: true }
];

export const skillCategories = [
  {
    category: "Programming Languages",
    icon: "Code2",
    description: "Core languages used for algorithms, modeling, and software engineering",
    skills: [
      { name: "Python", level: "Primary", tag: "Advanced Core", icon: "FileCode2" },
      { name: "C", level: "Academic", tag: "System & Logic", icon: "Binary" }
    ]
  },
  {
    category: "AI & Machine Learning",
    icon: "BrainCircuit",
    description: "Core principles, algorithmic modeling, and structured data intelligence",
    skills: [
      { name: "Machine Learning Fundamentals", level: "Core", tag: "Theory & Practice", icon: "Brain" },
      { name: "Predictive Modeling", level: "Applied", tag: "Regression & Classification", icon: "TrendingUp" },
      { name: "Data Preprocessing", level: "Applied", tag: "Cleaning & Feature Eng", icon: "Filter" },
      { name: "Data Analysis", level: "Applied", tag: "Exploratory & Insights", icon: "BarChart3" }
    ]
  },
  {
    category: "Database",
    icon: "Database",
    description: "Relational data modeling, querying, and schema management",
    skills: [
      { name: "SQL", level: "Core", tag: "Relational Queries", icon: "TableProperties" },
      { name: "MySQL", level: "Applied", tag: "Database Management", icon: "Server" }
    ]
  },
  {
    category: "Tools & Environments",
    icon: "Wrench",
    description: "Development environments, analysis notebooks, and visualization platforms",
    skills: [
      { name: "VS Code", level: "Primary IDE", tag: "Development", icon: "Terminal" },
      { name: "Jupyter Notebook", level: "Primary", tag: "Data Science & Prototyping", icon: "BookOpen" },
      { name: "Tableau", level: "Visualization", tag: "Business Intelligence", icon: "PieChart" }
    ]
  }
];

export const areasOfInterest = [
  {
    title: "Artificial Intelligence",
    description: "Exploring cognitive computing systems and autonomous algorithmic decision making.",
    icon: "Sparkles",
    gradient: "from-indigo-500/20 to-purple-500/20"
  },
  {
    title: "Machine Learning",
    description: "Building predictive mathematical models that generalize from historical datasets.",
    icon: "Cpu",
    gradient: "from-purple-500/20 to-pink-500/20"
  },
  {
    title: "Large Language Models (LLMs)",
    description: "Investigating transformer architectures, prompt orchestration, and language understanding.",
    icon: "Layers",
    gradient: "from-cyan-500/20 to-blue-500/20"
  },
  {
    title: "AI Agents",
    description: "Designing multi-step autonomous workflows and goal-driven intelligent agents.",
    icon: "Bot",
    gradient: "from-blue-500/20 to-indigo-500/20"
  },
  {
    title: "Recommendation Systems",
    description: "Designing personalized filtering algorithms to predict user preference and ranking.",
    icon: "Network",
    gradient: "from-emerald-500/20 to-cyan-500/20"
  },
  {
    title: "Semantic Search",
    description: "Implementing vector embeddings and contextual similarity search across knowledge bases.",
    icon: "Search",
    gradient: "from-amber-500/20 to-orange-500/20"
  },
  {
    title: "Backend Development",
    description: "Creating robust RESTful APIs, data pipelines, and service logic to serve intelligent applications.",
    icon: "Server",
    gradient: "from-violet-500/20 to-cyan-500/20"
  }
];

export const projects = [
  {
    id: "food-waste-management",
    title: "AI-Based Food Waste Management and Reduction System",
    category: "AI & Machine Learning",
    shortDescription: "An AI-driven predictive system designed to estimate food preparation quantities using historical consumption data to reduce food waste and support efficient food management.",
    fullDescription: "Food wastage in institutions and commercial kitchens typically stems from overproduction driven by static heuristics. This project builds an AI-driven predictive pipeline that analyzes historical consumption cycles, day-of-week trends, attendance variables, and seasonal demand. The resulting model computes optimized food preparation quotas, directly lowering unnecessary over-prep and promoting sustainability.",
    features: [
      "Food consumption pattern analysis across historical meal cycles.",
      "Predictive food quantity estimation tailored to anticipated demand.",
      "Data-driven food waste reduction minimizing kitchen surplus.",
      "AI/ML-based approach to replace static guesswork with dynamic forecasts."
    ],
    technologies: ["Python", "Machine Learning", "Data Analysis"],
    githubUrl: "https://github.com/harshapriya/ai-food-waste-management",
    demoUrl: "https://ai-food-waste-system.demo.harshapriya.dev",
    architecture: "Data Ingestion -> Cleaning & Feature Engineering -> Predictive Time-Series/Regression Modeling -> Quantity Recommendations",
    highlights: [
      "Optimized preparation estimates",
      "Historical consumption trend modeling",
      "Actionable waste reduction metrics"
    ],
    accentColor: "from-cyan-500 to-blue-600",
    badge: "Featured AI Project"
  },
  {
    id: "student-placement-prediction",
    title: "Student Placement Prediction System",
    category: "Machine Learning & Predictive Modeling",
    shortDescription: "A machine learning application that predicts student placement outcomes based on academic and other relevant attributes.",
    fullDescription: "Campus placement success depends on multi-dimensional academic metrics, programming proficiencies, and training participation. This application utilizes structured machine learning classification to analyze historical student placement records, identify critical threshold indicators, and forecast placement probabilities to guide targeted student preparation.",
    features: [
      "Structured data preprocessing and missing-value imputation.",
      "Predictive modeling using classification algorithms to estimate placement odds.",
      "Student placement outcome analysis identifying key performance correlations.",
      "Database integration to securely query student profile metrics."
    ],
    technologies: ["Python", "Machine Learning", "SQL"],
    githubUrl: "https://github.com/harshapriya/student-placement-prediction",
    demoUrl: "https://placement-prediction.demo.harshapriya.dev",
    architecture: "Relational Student Database (SQL) -> Preprocessing & Encoding -> Model Training & Cross-Validation -> Placement Probability Output",
    highlights: [
      "Multi-variable feature correlation",
      "Interactive prediction pipeline",
      "Actionable student academic insights"
    ],
    accentColor: "from-purple-500 to-indigo-600",
    badge: "Predictive Analytics"
  },
  {
    id: "image-detection-verification",
    title: "AI-Based Image Detection and Verification System",
    category: "Computer Vision & AI",
    shortDescription: "An AI-based application focused on image detection and verification using intelligent image analysis techniques.",
    fullDescription: "Image verification is essential for automated identity authentication and quality validation. This application incorporates computer vision techniques and deep feature inspection to evaluate visual elements, detect specific patterns or subjects, and cross-verify structural authenticity with high precision.",
    features: [
      "Image detection identifying key target subjects and boundaries.",
      "Image verification assessing visual authenticity and similarity matches.",
      "AI-based image analysis applying pre-trained visual embeddings and feature filters.",
      "Extensible pipeline ready for document and visual asset screening."
    ],
    technologies: ["Python", "Artificial Intelligence", "Image Processing"],
    githubUrl: "https://github.com/harshapriya/ai-image-detection-verification",
    demoUrl: "https://image-verification.demo.harshapriya.dev",
    architecture: "Visual Input -> Preprocessing & Normalization -> Feature Extraction & Detection -> Verification Confidence Scoring",
    highlights: [
      "Automated visual validation",
      "Robust pattern detection",
      "High accuracy feature matching"
    ],
    accentColor: "from-pink-500 to-purple-600",
    badge: "Computer Vision"
  },
  {
    id: "farm-profit",
    title: "FarmProfit",
    category: "Decision Support & Agriculture",
    shortDescription: "An agriculture-oriented project designed to support farmers in understanding farming expenses, estimating profits and making informed farming-related decisions.",
    fullDescription: "Small and medium-scale agricultural producers often lack simple, centralized tools to track recurring input expenses such as seeds, fertilizers, labor, and machinery against fluctuating harvest yields and market prices. FarmProfit serves as an agricultural decision-support platform that clarifies expense breakdowns, calculates projected margins, and assists farmers in financial planning. In this project, Harsha Priya served as Project Manager, coordinating project planning, team tasks, and feature delivery.",
    features: [
      "Farming cost and profit insights with categorized expense breakdowns.",
      "Agriculture-focused decision support for crop budgeting and revenue projections.",
      "Project planning and coordination led under Harsha Priya's management.",
      "Clean, farmer-friendly user interface designed for intuitive navigation."
    ],
    technologies: ["Python", "Data Analysis", "Decision Modeling", "SQL (Editable Placeholder)"],
    githubUrl: "https://github.com/harshapriya/farm-profit",
    demoUrl: "https://farmprofit.demo.harshapriya.dev",
    architecture: "Expense Entry -> Input Cost Aggregation -> Yield & Market Price Estimation -> Profit Margin Report & Decision Advice",
    highlights: [
      "Led as Project Manager",
      "Agriculture cost-benefit modeling",
      "User-centric decision guidance"
    ],
    accentColor: "from-emerald-500 to-teal-600",
    isLeadership: true,
    leadershipRole: "Project Manager"
  }
];

export const educationTimeline = [
  {
    degree: "B.Tech Computer Science and Engineering (AI & ML)",
    institution: "Kalasalingam Academy of Research and Education",
    period: "2024 – 2028",
    status: "3rd Year Ongoing",
    metricType: "CGPA",
    score: "8.91",
    scoreSubtext: "out of 10.0",
    icon: "GraduationCap",
    details: [
      "Specialization in Artificial Intelligence and Machine Learning.",
      "Coursework: Data Structures & Algorithms, Machine Learning Fundamentals, Database Management Systems (SQL), Object-Oriented Programming with Python, Discrete Mathematics.",
      "Maintained consistent academic excellence with an 8.91 CGPA.",
      "Active participant in technical symposiums, AI hackathons, and collaborative engineering projects."
    ]
  },
  {
    degree: "Intermediate (MPC: Mathematics, Physics, Chemistry)",
    institution: "Narayana Junior College",
    period: "2022 – 2024",
    status: "Completed",
    metricType: "Percentage",
    score: "96.4%",
    scoreSubtext: "State Board of Intermediate Education",
    icon: "BookMarked",
    details: [
      "Graduated with Distinction in Mathematics, Physics, and Chemistry stream.",
      "Secured an outstanding 96.4% aggregate across board examinations.",
      "Developed rigorous analytical and quantitative problem-solving foundations."
    ]
  },
  {
    degree: "Secondary School Certificate (SSC)",
    institution: "Gowtham Model School",
    period: "2022",
    status: "Completed",
    metricType: "Percentage",
    score: "93%",
    scoreSubtext: "Board of Secondary Education",
    icon: "Award",
    details: [
      "Graduated with 93% aggregate marks.",
      "Recognized for academic excellence and participation in school science and computing initiatives."
    ]
  }
];

export const leadershipExperience = {
  title: "Project Manager – FarmProfit",
  organization: "FarmProfit Initiative",
  period: "Academic Project",
  badge: "Project Leadership",
  summary: "Served as Project Manager for the FarmProfit agriculture-oriented decision support platform, steering the project from conceptualization through milestone execution, technical planning, and team collaboration.",
  responsibilities: [
    {
      title: "Project Planning & Coordination",
      description: "Structured project phases, scoped functional requirements, and established delivery timelines to ensure timely completion of core deliverables."
    },
    {
      title: "Team Collaboration & Alignment",
      description: "Facilitated regular synchronization meetings, encouraged transparent communication, and aligned team members on shared goals."
    },
    {
      title: "Task Management & Delegation",
      description: "Broke down complex technical features into manageable tasks, delegated responsibilities according to team strengths, and monitored execution."
    },
    {
      title: "Project Progress Monitoring",
      description: "Tracked development milestones against scheduled roadmaps, resolved bottlenecks early, and ensured sustained forward momentum."
    },
    {
      title: "Feature Planning & Requirements Scoping",
      description: "Synthesized requirements for farming cost calculations, profit forecasting models, and interface usability to meet agricultural user needs."
    }
  ],
  quote: "Focused on bridging technical implementation with practical agricultural problem-solving through disciplined coordination and team empowerment."
};
