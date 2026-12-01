export type WindowId = "profile" | "works" | "contact" | "resume";

export interface SkillPill {
  name: string;
  tone: "peach" | "olive";
}

export interface SkillGroup {
  label: string;
  items: SkillPill[];
}

export type ProjectFilterCategory =
  | "ai-ml"
  | "full-stack"
  | "frontend"
  | "systems-db";

export interface PortfolioProject {
  slug: string;
  name: string;
  category: string;
  filterCategory: ProjectFilterCategory;
  description: string;
  techStack: string[];
  image: string;
  githubUrl: string;
  liveUrl?: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    fullName: "Rohan Yadav",
    shortHandle: "ROHAN",
    profession: "Aspiring Software Developer",
    location: "Maharashtra, India",
    degree: "Bachelor of Technology / Bachelor of Engineering (B.Tech / B.E.)",
    shortDegree: "B.Tech / B.E.",
    branch: "Computer Engineering",
    academicYear: "Third Year",
    college: "Dnyanshree Institute of Engineering and Technology",
    tagline:
      "Passionate about Technology, Driven by Innovation, and Building the Future with Code.",
    introParagraphs: [
      "Hello! I'm Rohan Yadav, a third-year Computer Engineering student passionate about Software Development, Artificial Intelligence, Machine Learning, and Full-Stack Web Development.",
      "I enjoy building innovative applications, exploring modern technologies, and solving real-world problems through programming.",
      "My goal is to become a skilled software engineer and develop intelligent, user-friendly applications that make a positive impact.",
    ],
  },
  links: {
    github: "https://github.com/SOUL-OF-ROHAN",
    githubHandle: "github.com/SOUL-OF-ROHAN",
    linkedin: "https://www.linkedin.com/in/rohan-yadav-portfolio",
    linkedinHandle: "linkedin.com/in/rohan-yadav-portfolio",
  },
  skillGroups: [
    {
      label: "Programming Languages",
      items: [
        { name: "Python", tone: "peach" },
        { name: "C", tone: "olive" },
        { name: "Java", tone: "olive" },
        { name: "JavaScript", tone: "peach" },
        { name: "TypeScript", tone: "peach" },
      ],
    },
    {
      label: "Frontend Development",
      items: [
        { name: "HTML", tone: "olive" },
        { name: "CSS", tone: "peach" },
        { name: "React.js", tone: "peach" },
        { name: "Next.js", tone: "olive" },
        { name: "Tailwind CSS", tone: "peach" },
      ],
    },
    {
      label: "Backend & Database",
      items: [
        { name: "Supabase", tone: "olive" },
        { name: "PostgreSQL", tone: "peach" },
        { name: "SQLite", tone: "olive" },
      ],
    },
    {
      label: "AI & Machine Learning",
      items: [
        { name: "Artificial Intelligence", tone: "peach" },
        { name: "Machine Learning Fundamentals", tone: "olive" },
        { name: "Google Gemini API", tone: "peach" },
        { name: "AI API Integration", tone: "olive" },
      ],
    },
  ] as SkillGroup[],
  tools: [
    { name: "Git", subtitle: "Version Control", accent: "#E05B3C" },
    { name: "GitHub", subtitle: "Collaboration", accent: "#3F434A" },
    { name: "Vitest", subtitle: "Unit Testing", accent: "#6E9F18" },
    { name: "Playwright", subtitle: "E2E Testing", accent: "#2EAD33" },
    { name: "Zod", subtitle: "Schema Validation", accent: "#3E63DD" },
    { name: "Next.js", subtitle: "Full-Stack", accent: "#2D2D2A" },
    { name: "Gemini API", subtitle: "AI Models", accent: "#4E8DF5" },
    { name: "Supabase", subtitle: "Postgres BaaS", accent: "#3ECF8E" },
  ],
  featuredProject: {
    name: "CareerVector AI",
    category: "AI-Powered Career Development Platform",
    description:
      "CareerVector AI is an intelligent career guidance platform designed to help individuals discover suitable career opportunities, analyze their skills, identify skill gaps, and create personalized learning roadmaps using Artificial Intelligence.",
    image: "/projects/careervector-ai.png",
    githubUrl: "https://github.com/SOUL-OF-ROHAN/CareerVector-AI",
    liveUrl: "https://rohan-careervector-ai.netlify.app",
    features: [
      "AI-Powered Career Recommendations",
      "Career DNA Analysis",
      "Skill Gap Analysis",
      "Personalized Learning Roadmaps",
      "AI Career Mentor",
      "Career Readiness Scoring",
    ],
    techStack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Google Gemini API",
      "Supabase",
      "PostgreSQL",
    ],
  },
  projects: [
    {
      slug: "careervector-ai",
      name: "CareerVector AI",
      category: "AI & Full-Stack",
      filterCategory: "ai-ml",
      description:
        "End-to-end AI Career Intelligence Engine featuring Career DNA analysis, skill-gap detection, adaptive roadmaps, and readiness scoring.",
      techStack: ["Next.js", "TypeScript", "Gemini API", "Supabase"],
      image: "/projects/careervector-ai.png",
      githubUrl: "https://github.com/SOUL-OF-ROHAN/CareerVector-AI",
      liveUrl: "https://rohan-careervector-ai.netlify.app",
    },
    {
      slug: "inveniq",
      name: "InvenIQ — B2B Travel Risk Engine",
      category: "AI & Optimization",
      filterCategory: "ai-ml",
      description:
        "Stochastic B2B travel inventory optimization platform combining LightGBM quantile forecasting, CVaR risk controls, and HiGHS MILP solving.",
      techStack: ["Next.js 14", "FastAPI", "LightGBM", "SciPy HiGHS"],
      image: "/projects/inveniq.png",
      githubUrl: "https://github.com/SOUL-OF-ROHAN/inveniq",
      liveUrl: "https://rohan-inveniq.netlify.app",
    },
    {
      slug: "placement-intelligence",
      name: "Placement Intelligence Platform",
      category: "AI & Full-Stack",
      filterCategory: "ai-ml",
      description:
        "Student placement prediction and career readiness platform powered by XGBoost, Scikit-Learn, SHAP explainability, and a 7-stage recruitment funnel.",
      techStack: ["Next.js 14", "FastAPI", "XGBoost", "SHAP"],
      image: "/projects/placement-intelligence.png",
      githubUrl: "https://github.com/SOUL-OF-ROHAN/placement-intelligence-platform",
      liveUrl: "https://rohan-placement-intelligence.netlify.app",
    },
    {
      slug: "toc-fractal-visualizer",
      name: "TOC & Burning Ship Fractal Visualizer",
      category: "Algorithms & UI",
      filterCategory: "frontend",
      description:
        "Interactive visualizer bridging Theory of Computation (Thue-Morse automaton) with Burning Ship escape-time fractal geometry.",
      techStack: ["React 19", "TypeScript", "Vite", "FastAPI"],
      image: "/projects/toc-fractal-visualizer.png",
      githubUrl: "https://github.com/SOUL-OF-ROHAN/toc-fractal-visualizer",
      liveUrl: "https://rohan-toc-fractal-visualizer.netlify.app",
    },
    {
      slug: "cybersecurity-mini-soc",
      name: "Mini SOC & Intrusion Detection",
      category: "Security & Full-Stack",
      filterCategory: "full-stack",
      description:
        "Security Operations Center dashboard for triaging Suricata IDS alerts, investigating traffic, and auditing incident statuses.",
      techStack: ["FastAPI", "PostgreSQL", "HTML5/JS", "Docker"],
      image: "/projects/cybersecurity-mini-soc.png",
      githubUrl: "https://github.com/SOUL-OF-ROHAN/cybersecurity-mini-soc",
      liveUrl: "https://rohan-cybersecurity-mini-soc.netlify.app",
    },
    {
      slug: "pro-image-gallery",
      name: "Lumina Pro Image Gallery",
      category: "Frontend & UI",
      filterCategory: "frontend",
      description:
        "Zero-dependency, WCAG 2.1 AA accessible masonry & grid photo gallery with debounced search, favorites, and interactive lightbox.",
      techStack: ["HTML5", "CSS3", "Vanilla JS", "Accessibility"],
      image: "/projects/pro-image-gallery.png",
      githubUrl: "https://github.com/SOUL-OF-ROHAN/pro-image-gallery",
      liveUrl: "https://rohan-pro-image-gallery.netlify.app",
    },
    {
      slug: "smart-scientific-calculator",
      name: "Smart Scientific Calculator",
      category: "Frontend & UI",
      filterCategory: "frontend",
      description:
        "High-precision scientific calculator with a safe recursive-descent expression parser (zero eval), memory registers, and 4 themes.",
      techStack: ["HTML5", "CSS3", "Vanilla JS", "Python Tests"],
      image: "/projects/smart-scientific-calculator.png",
      githubUrl: "https://github.com/SOUL-OF-ROHAN/smart-scientific-calculator",
      liveUrl: "https://rohan-scientific-calculator.netlify.app",
    },
    {
      slug: "soniq-pro-music-player",
      name: "SONIQ PRO Studio Music Player",
      category: "Frontend & Audio",
      filterCategory: "frontend",
      description:
        "Web Audio API studio music player featuring a live canvas spectrum visualizer, smart queue, search, and local audio import.",
      techStack: ["HTML5", "CSS3", "Web Audio API", "JavaScript"],
      image: "/projects/soniq-pro-music-player.png",
      githubUrl: "https://github.com/SOUL-OF-ROHAN/soniq-pro-music-player",
      liveUrl: "https://rohan-soniq-music-player.netlify.app",
    },
    {
      slug: "developer-portfolio",
      name: "Developer Portfolio (Dark Gold)",
      category: "Frontend & UI",
      filterCategory: "frontend",
      description:
        "Recruiter-focused responsive developer portfolio showcasing verified certifications, skills, resume downloads, and project case studies.",
      techStack: ["HTML5", "CSS3", "Vanilla JS", "Netlify"],
      image: "/projects/developer-portfolio.png",
      githubUrl: "https://github.com/SOUL-OF-ROHAN/developer-portfolio",
      liveUrl: "https://rohan-yadav-portfolio-0ae4ad94.netlify.app",
    },
    {
      slug: "smart-food-order-automation",
      name: "Smart Food Order Automation",
      category: "Full-Stack Web",
      filterCategory: "full-stack",
      description:
        "Industrial catering order intake, WhatsApp message parser, companion validation, kitchen production planning, and Excel reporting.",
      techStack: ["Python", "Flask", "SQLite", "OpenPyXL"],
      image: "/projects/smart-food-order-automation.png",
      githubUrl: "https://github.com/SOUL-OF-ROHAN/smart-food-order-automation",
    },
    {
      slug: "aegisscan-ml",
      name: "AegisScan-ML Hybrid DAST",
      category: "Security & ML",
      filterCategory: "ai-ml",
      description:
        "Dynamic web vulnerability scanner combining active SQLi/XSS probing with XGBoost/Scikit-Learn false-positive filtering.",
      techStack: ["Python", "Flask", "XGBoost", "Scikit-Learn"],
      image: "/projects/aegisscan-ml.png",
      githubUrl: "https://github.com/SOUL-OF-ROHAN/aegisscan-ml",
    },
    {
      slug: "sales-prediction",
      name: "Sales Prediction & MMM Pipeline",
      category: "Machine Learning",
      filterCategory: "ai-ml",
      description:
        "Marketing Mix Modeling pipeline benchmarking OLS Linear Regression and Random Forest across multi-channel advertising spend.",
      techStack: ["Python", "Scikit-Learn", "Pandas", "Seaborn"],
      image: "/projects/sales-prediction.png",
      githubUrl: "https://github.com/SOUL-OF-ROHAN/sales-prediction",
    },
    {
      slug: "fertilizer-management-system",
      name: "Fertilizer Management System",
      category: "Java Desktop & SQL",
      filterCategory: "systems-db",
      description:
        "Desktop inventory, customer management, low-stock alerts, and automated sales billing app built with Core Java Swing and JDBC.",
      techStack: ["Java", "Java Swing", "JDBC", "MySQL"],
      image: "/projects/fertilizer-management-system.png",
      githubUrl: "https://github.com/SOUL-OF-ROHAN/fertilizer-management-system",
    },
    {
      slug: "enterprise-ecommerce-database",
      name: "Enterprise E-Commerce DBMS",
      category: "Database Architecture",
      filterCategory: "systems-db",
      description:
        "3NF enterprise e-commerce relational architecture with PostgreSQL 16, PL/pgSQL stored procedures, row-level locking, and Prisma ORM.",
      techStack: ["PostgreSQL 16", "PL/pgSQL", "Prisma", "TypeScript"],
      image: "/projects/enterprise-ecommerce-database.png",
      githubUrl: "https://github.com/SOUL-OF-ROHAN/enterprise-ecommerce-database",
    },
  ] as PortfolioProject[],
  careerInterests: [
    "Artificial Intelligence",
    "Machine Learning",
    "Full-Stack Web Development",
    "Software Engineering",
    "Web Application Development",
    "Problem Solving",
    "Building Innovative AI Applications",
  ],
  professionalGoals: [
    "Become a professional Software Engineer.",
    "Improve programming and problem-solving skills.",
    "Build innovative AI and ML applications.",
    "Gain practical industry experience.",
    "Contribute to real-world software development projects.",
    "Continuously learn emerging technologies.",
  ],
};
