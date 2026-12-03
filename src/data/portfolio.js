// All portfolio content in one editable file.
// Single source of truth — content matches the resume exactly.

export const portfolioData = {
  profile: {
    name: "Mannepalli Harsha Priya",
    initials: "HP",
    roleLine: "B.Tech CSE (AI & ML) Student | Seeking Internship",
    valueStatement:
      "Third-year B.Tech CSE (AI & ML) student building end-to-end machine learning and deep learning applications, from data preparation and model training to web dashboards.",
    badge: "Open to AI/ML & Data Science internships",
    email: "harshapriyamannepalli@gmail.com",
    social: {
      github: "https://github.com/harshapriyamannepalli-cell",
      linkedin:
        "https://www.linkedin.com/in/harshapriya-mannepalli-00b3373b6",
    },
    photo: {
      webpSrc: "/profile.webp",
      fallbackSrc: "/profile.jpg",
      alt: "Portrait of Mannepalli Harsha Priya",
      width: 400,
      height: 400,
    },
    resumePath: "/resume.pdf",
  },

  about: {
    heading: "Applying Machine Learning to Real-World Problems",
    paragraphs: [
      "Third-year B.Tech CSE (AI & ML) student with hands-on experience building end-to-end machine learning and deep learning applications, from data preparation and model training to web dashboards.",
      "Seeking an AI/ML or Data Science internship to apply Python, scikit-learn and TensorFlow skills to real problems.",
    ],
  },

  skills: [
    {
      group: "Programming",
      accent: "indigo",
      items: ["Python", "C", "Java"],
    },
    {
      group: "Machine Learning",
      accent: "violet",
      items: [
        "Machine Learning",
        "Deep Learning (TensorFlow)",
        "Scikit-learn, Pandas, NumPy",
        "OpenCV",
      ],
    },
    {
      group: "Data and Databases",
      accent: "cyan",
      items: ["SQL & MySQL"],
    },
    {
      group: "Tools & Web",
      accent: "emerald",
      items: [
        "React.js & Flask",
        "Data Analysis (Tableau)",
        "Jupyter Notebook",
        "VS Code",
      ],
    },
  ],

  interests: [
    { label: "Artificial Intelligence (AI)", icon: "brain", accent: "indigo" },
    { label: "Machine Learning", icon: "cpu", accent: "violet" },
    { label: "Deep Learning", icon: "network", accent: "cyan" },
    { label: "Large Language Models (LLMs)", icon: "message", accent: "emerald" },
    { label: "AI Agents", icon: "bot", accent: "indigo" },
    { label: "Recommendation Systems", icon: "share", accent: "violet" },
    { label: "Backend Development", icon: "server", accent: "cyan" },
  ],

  projectsIntro:
    "Four projects spanning machine learning, deep learning computer vision, sustainability analytics, and agricultural decision support—each labeled with its development status.",
  // Featured Project A: PlacementIQ
  placementIQ: {
    id: "placementiq",
    shortLabel: "PlacementIQ",
    status: "Completed",
    statusTone: "emerald",
    title: "PlacementIQ, Placement Prediction & Career Guidance",
    domain: "Machine Learning, Predictive Analytics, Career Guidance",
    pipeline: [
      {
        step: "01",
        title: "Data",
        detail: "10,000-record synthetic dataset of student academic details and skills",
      },
      {
        step: "02",
        title: "Preprocessing",
        detail: "Imputation, scaling and one-hot encoding of features",
      },
      {
        step: "03",
        title: "5 Models",
        detail: "Compared 5 ML models on the same benchmark with cross-validation",
      },
      {
        step: "04",
        title: "Best Model",
        detail:
          "Logistic Regression reached 70.1% F1 and 0.771 ROC-AUC on a hold-out set",
      },
      {
        step: "05",
        title: "Dashboard",
        detail:
          "React dashboard with factor explanations, what-if simulator, improvement plans, CSV upload and prediction history",
      },
    ],
    bestModelName: "Logistic Regression",
    metrics: [
      { label: "F1 Score", value: 70.1, color: "emerald" },
      { label: "ROC-AUC", value: 77.1, color: "amber", sublabel: "0.771" },
    ],
    features: [
      {
        title: "Per-Student Factor Explanations",
        description: "Breaks down which factors drive each individual prediction.",
        icon: "SlidersHorizontal",
      },
      {
        title: "What-If Simulator",
        description: "Lets students test how changes shift predicted outcomes.",
        icon: "Sparkles",
      },
      {
        title: "Personalized Improvement Plans",
        description: "Generates tailored guidance on what to improve.",
        icon: "BookOpenCheck",
      },
      {
        title: "CSV Upload",
        description: "Upload structured student data for batch evaluation.",
        icon: "Upload",
      },
      {
        title: "Prediction History",
        description: "Stores past predictions for review and tracking.",
        icon: "History",
      },
    ],
    tech: ["Python", "Flask", "Scikit-learn", "React.js", "SQLite"],
    videoPath: "/portfolio/demo.mp4",
    // Populated automatically if files exist in public/portfolio/placementiq/
    screenshotCaptions: {
      dashboard: "Analytics Dashboard & Overview",
      dataset: "Dataset Explorer & Imputation Summary",
      model: "Model Training & Metrics",
      comparison: "5-Model Benchmark Comparison",
      predict: "Student Placement Prediction Result",
      "improvement-plan": "Personalized Improvement Plan",
    },
  },

  // Featured Project B: Image & Video Detector
  imageDetector: {
    id: "image-detector",
    shortLabel: "Image & Video Detector",
    status: "Completed",
    statusTone: "indigo",
    title: "Image & Video Detection and Verification System",
    domain: "AI, Deep Learning, Computer Vision",
    objective:
      "Classifies uploaded images and videos as REAL or AI-GENERATED with a confidence score.",
    whyItMatters:
      "Implements user authentication, detection history and database integration in a web interface to address AI-generated misinformation.",
    pipeline: [
      {
        step: "01",
        title: "Upload Image or Video",
        detail: "User submits an image or video through the web interface",
      },
      {
        step: "02",
        title: "Preprocess with OpenCV",
        detail: "Prepare visual input with OpenCV for the model",
      },
      {
        step: "03",
        title: "EfficientNetV2B0 Classification",
        detail: "TensorFlow deep learning model inference",
      },
      {
        step: "04",
        title: "REAL vs AI-GENERATED Result",
        detail: "Outputs authenticity label with a confidence score",
      },
      {
        step: "05",
        title: "History Stored in SQLite",
        detail: "User authentication and detection history stored in SQLite",
      },
    ],
    features: [
      "Image authenticity detection",
      "Video authenticity detection",
      "REAL vs AI-GENERATED classification",
      "Confidence score output",
      "User authentication",
      "Detection history tracking",
      "SQLite database integration",
    ],
    tech: [
      "Python",
      "TensorFlow",
      "EfficientNetV2B0",
      "OpenCV",
      "Flask",
      "React.js",
      "SQLite",
    ],
  },

  // Compact Cards: Projects 3 & 4
  compactProjects: [
    {
      id: "food-waste",
      shortLabel: "Food Waste ML",
      status: "In Progress",
      statusTone: "amber",
      title: "Food Waste Management and Reduction System",
      domain: "AI, Machine Learning, Data Analytics",
      objective:
        "Building a model to predict how much food to cook from historical data, to reduce waste and improve resource use.",
      coreIdeas: [
        "Food quantity prediction",
        "Food waste reduction",
        "Better resource utilization",
      ],
      whyItMatters:
        "Applies machine learning and data analytics to a real-world sustainability problem.",
      features: [
        "Predicts how much food to cook from historical data",
        "Reduces food waste",
        "Improves resource use",
      ],
      tech: ["Python", "Machine Learning", "Data Analytics"],
    },
    {
      id: "farm-profit",
      shortLabel: "FarmProfit",
      status: "Planning Stage",
      statusTone: "violet",
      role: "Project Lead",
      title: "FarmProfit, Agricultural Profit Decision Support",
      domain: "Agriculture Technology, Business Analytics, Decision Support",
      objective:
        "Leading the concept of a tool that helps farmers analyze cultivation costs, expected returns and profitability.",
      coreIdeas: [
        "Cultivation cost analysis",
        "Expected returns",
        "Profitability",
      ],
      whyItMatters:
        "Supports better farming decisions through cost and profit analysis.",
      features: [
        "Analyzes cultivation costs",
        "Estimates expected returns",
        "Assesses profitability",
      ],
      tech: [], // Not finalized — no technologies listed
    },
  ],

  education: [
    {
      degree: "B.Tech, Computer Science & Engineering (AI & ML)",
      institution: "Kalasalingam Academy of Research and Education",
      period: "2024 – 2028",
      score: "CGPA 8.92",
    },
    {
      degree: "Intermediate",
      institution: "Narayana Junior College",
      period: "2022 – 2024",
      score: "96.4%",
    },
    {
      degree: "Class X",
      institution: "Gowtham Model School",
      period: "2022",
      score: "93%",
    },
  ],

  certifications: [
    { title: "Data Analysis with Tableau", issuer: "Coursera" },
    {
      title: "Introduction to Machine Learning with R",
      issuer: "Simplilearn SkillUp",
    },
  ],

  contact: {
    heading: "Let's talk about internships",
    description:
      "I am actively seeking AI/ML and Data Science internship opportunities. Feel free to reach out directly via email.",
    email: "harshapriyamannepalli@gmail.com",
  },
};