export type WindowId = "profile" | "works" | "contact" | "resume";

export interface SkillPill {
  name: string;
  tone: "peach" | "olive";
}

export interface SkillGroup {
  label: string;
  items: SkillPill[];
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
    github: "https://github.com/rohanyadav0309-ctrl",
    githubHandle: "github.com/rohanyadav0309-ctrl",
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
