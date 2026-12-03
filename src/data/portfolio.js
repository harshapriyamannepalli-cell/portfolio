// All portfolio content in one editable file.
// Update text, statuses, metrics, or lists here without touching UI components.

export const portfolioData = {
  profile: {
    name: "Mannepalli Harsha Priya",
    initials: "HP",
    roleLine: "AI & ML Engineering Student",
    valueStatement:
      "I build end-to-end machine learning and computer vision systems that turn data into real-world decisions.",
    badge: "Open to AI/ML & Data Science internships",
    email: "harshapriyamannepalli@gmail.com",
    photo: {
      webpSrc: "/profile.webp",
      fallbackSrc: "/profile.jpg",
      alt: "Portrait of Mannepalli Harsha Priya",
      width: 400,
      height: 400,
    },
    resumePath: "/resume.pdf",
    heroStats: [
      { value: 4, suffix: "", label: "projects" },
      { value: 5, suffix: "", label: "ML models compared" },
      {
        value: 70.1,
        decimals: 1,
        suffix: "%",
        label: "F1 (PlacementIQ, synthetic dataset)",
      },
    ],
  },

  about: {
    heading: "Applying Machine Learning to Real-World Problems",
    paragraphs: [
      "I am a 3rd-year B.Tech Computer Science and Engineering (AI & ML) student at Kalasalingam Academy of Research and Education, maintaining an 8.91 CGPA.",
      "I am most interested in applying machine learning to real-world problems—building complete systems that connect data, models, and usable interfaces rather than stopping at a notebook.",
      "My project work spans computer vision for media authenticity, predictive analytics for student placement guidance, and decision-support concepts for sustainability and agriculture.",
    ],
  },

  skills: [
    {
      group: "Programming",
      accent: "indigo",
      items: ["Python (basics)"],
    },
    {
      group: "Machine Learning",
      accent: "violet",
      items: ["Machine Learning", "Data Analysis"],
    },
    {
      group: "Data and Databases",
      accent: "cyan",
      items: ["SQL", "MySQL"],
    },
    {
      group: "Tools",
      accent: "emerald",
      items: ["Jupyter Notebook", "VS Code", "Tableau"],
    },
  ],

  projectsIntro:
    "Four projects spanning machine learning, deep learning computer vision, sustainability analytics, and agricultural decision support—each labeled with its true development status.",

  // Featured Case Study A: PlacementIQ (Project 2)
  placementIQ: {
    id: "placementiq",
    shortLabel: "PlacementIQ",
    status: "Completed, continuously improving",
    statusTone: "emerald",
    title:
      "AI-Based Student Placement Prediction and Personalized Career Guidance System (PlacementIQ)",
    domain: "Machine Learning, Predictive Analytics, Career Guidance",
    problem:
      "Students preparing for campus placements often lack clear visibility into which academic or employability factors are holding them back and what concrete steps to prioritize next.",
    solution:
      "PlacementIQ predicts whether a student is likely to be placed from academic and employability factors, explains the contributing signals per student, and—when predicted Not Placed—generates a structured, actionable improvement plan.",
    datasetDisclosure: {
      headline: "Transparent Dataset Disclosure: 10,000-Record Synthetic Benchmark",
      summary:
        "PlacementIQ is trained and evaluated on a 10,000-record synthetic dataset (not real university placement records). Reported metrics are therefore illustrative, not a guarantee of real-world placement outcomes.",
      target: "placement_status",
      features: ["academic details", "skills"],
      notes: [
        "Synthetic data — not real placement records",
        "Results are illustrative",
      ],
    },
    pipeline: [
      {
        step: "01",
        title: "Data",
        detail: "10,000-record synthetic dataset of student academic details and skills",
      },
      {
        step: "02",
        title: "Preprocessing",
        detail: "Clean and encode academic and skill features for modeling",
      },
      {
        step: "03",
        title: "5 Models",
        detail: "Five classification models compared on the same benchmark",
      },
      {
        step: "04",
        title: "Best Model",
        detail:
          "Logistic Regression selected (accuracy 70.3%, F1 70.1%, ROC-AUC 0.771)",
      },
      {
        step: "05",
        title: "Guidance",
        detail:
          "Explains reasons and suggests books, skills, a 30/60/90-day plan and career roles",
      },
    ],
    bestModelName: "Logistic Regression",
    metrics: [
      { label: "Accuracy", value: 70.3, color: "indigo" },
      { label: "F1 Score", value: 70.1, color: "emerald" },
      { label: "ROC-AUC", value: 77.1, color: "amber", sublabel: "0.771" },
    ],
    features: [
      {
        title: "Placement Prediction",
        description:
          "Predicts whether a student will be placed from academic details and skills.",
        icon: "Target",
      },
      {
        title: "Reason Explanation",
        description: "Explains the reasons behind each individual prediction.",
        icon: "SlidersHorizontal",
      },
      {
        title: "Improvement Guidance",
        description:
          "Suggests what to improve: books, skills, and a 30/60/90-day plan.",
        icon: "BookOpenCheck",
      },
      {
        title: "Career Roles",
        description: "Recommends career roles a student can target.",
        icon: "Sparkles",
      },
    ],
    responsibleAI: [
      "Trained on a synthetic benchmark, so predictions are illustrative—not placement guarantees.",
      "Guidance focuses on actionable skills and study plans rather than fixed past marks.",
      "Model limitations are reported openly alongside the metrics.",
    ],
    whatILearned: [
      "Logistic Regression was the strongest of the 5 models on the synthetic dataset (accuracy 70.3%, F1 70.1%, ROC-AUC 0.771).",
      "Comparing multiple models on the same benchmark showed how accuracy, F1 and ROC-AUC can tell different stories.",
      "Packaging a scikit-learn model with Flask and React taught me end-to-end ML system design beyond notebooks.",
      "Honestly reporting a synthetic dataset's limitations matters as much as the metrics themselves.",
    ],
    tech: ["Python", "scikit-learn", "Flask", "React"],
    videoPath: "/portfolio/demo.mp4",
    // Populated automatically if files exist in public/portfolio/placementiq/
    screenshotCaptions: {
      dashboard: "Analytics Dashboard & Overview",
      dataset: "Dataset Explorer & Imputation Summary",
      model: "Model Training & Metrics",
      comparison: "5-Model Benchmark Comparison",
      predict: "Student Placement Prediction Result",
      "improvement-plan": "Personalized 30/60/90-Day Improvement Plan",
    },
  },

  // Featured Case Study B: Image & Video Detector (Project 1)
  imageDetector: {
    id: "image-detector",
    shortLabel: "Deepfake Detector",
    status: "Completed",
    statusTone: "indigo",
    title:
      "AI-Based Image and Video Detection and Verification System Using Deep Learning",
    domain: "AI, Deep Learning, Computer Vision",
    objective:
      "Identify whether an uploaded image or video contains REAL or AI-GENERATED visual content.",
    whyItMatters:
      "Addresses the growing problem of AI-generated visual content and digital misinformation by giving users a structured way to verify media authenticity and track verification history.",
    pipeline: [
      {
        step: "01",
        title: "Upload Image or Video",
        detail: "User submits image or video through the authenticated web interface",
      },
      {
        step: "02",
        title: "Preprocessing with OpenCV",
        detail: "Frame extraction, resizing, and normalization for model input",
      },
      {
        step: "03",
        title: "EfficientNetV2B0 Classification",
        detail: "TensorFlow deep learning inference on visual features",
      },
      {
        step: "04",
        title: "REAL vs AI-GENERATED Result",
        detail: "Outputs binary authenticity label with confidence score",
      },
      {
        step: "05",
        title: "History Stored in SQLite",
        detail: "Persists user authentication and detection history in SQLite",
      },
    ],
    features: [
      "Image authenticity detection",
      "Video authenticity detection",
      "REAL vs AI-GENERATED classification",
      "Confidence score output",
      "Detection history tracking",
      "User authentication",
      "SQLite database integration",
      "Responsive web interface",
    ],
    tech: [
      "Python",
      "TensorFlow",
      "EfficientNetV2B0",
      "Flask",
      "React.js",
      "SQLite",
      "OpenCV",
    ],
  },

  // Compact Cards: Projects 3 & 4
  compactProjects: [
    {
      id: "food-waste",
      shortLabel: "Food Waste ML",
      status: "In progress",
      statusTone: "amber",
      title:
        "AI-Based Food Waste Management and Reduction System Using Machine Learning",
      domain: "AI, Machine Learning, Data Analytics",
      objective:
        "Reduce food wastage by predicting how much food should be cooked, using historical data.",
      coreIdeas: [
        "Food quantity prediction",
        "Food waste reduction",
        "Data-driven food management",
        "Better resource utilization",
      ],
      whyItMatters:
        "Applies machine learning and data analytics to a real-world sustainability problem.",
      features: [
        "Predicts how much food should be cooked from historical data",
        "Reduces food waste and over-production",
        "Improves resource utilization in kitchens",
      ],
      tech: ["Python", "Machine Learning", "Data Analytics"],
    },
    {
      id: "farm-profit",
      shortLabel: "FarmProfit",
      status: "Concept / Planning",
      statusTone: "violet",
      role: "Project Manager / team lead",
      title:
        "FarmProfit – Smart Agricultural Cost and Profit Analysis and Decision Support System",
      domain: "Agriculture Technology, Business Analytics, Decision Support",
      objective:
        "Help farmers make better decisions using cultivation costs, expected returns, and profitability.",
      coreIdeas: [
        "Agricultural cost analysis",
        "Profit estimation",
        "Decision support",
        "Financial planning for farming",
      ],
      whyItMatters:
        "Applies structured technology and analytics to agricultural financial planning.",
      features: [
        "Analyzes cultivation costs and expected returns",
        "Estimates profitability to support decisions",
        "Supports financial planning for farming",
      ],
      tech: [], // Explicitly omitted per specification
    },
  ],

  education: [
    {
      degree: "B.Tech CSE-AIML",
      institution: "Kalasalingam Academy of Research and Education",
      period: "2024 – 2028",
      score: "CGPA 8.91",
      note: "3rd year • Artificial Intelligence & Machine Learning specialization",
    },
    {
      degree: "Intermediate (MPC)",
      institution: "Narayana Junior College",
      period: "2022 – 2024",
      score: "96.4%",
      note: "Mathematics, Physics, Chemistry",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institution: "Gowtham Model School",
      period: "2022",
      score: "93%",
      note: "Secondary education",
    },
  ],

  certification: {
    title: "Data Analysis with Tableau",
    issuer: "Coursera",
  },

  contact: {
    heading: "Let's talk about internships",
    description:
      "I am actively seeking AI/ML and Data Science internship opportunities. Feel free to reach out directly via email.",
    email: "harshapriyamannepalli@gmail.com",
  },
};
