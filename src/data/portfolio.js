export const personal = {
  name: "Yogesh K",
  role: "Full Stack Developer",
  tagline: "From concept to deployment.",
  subTagline: "I build full-stack products that work end to end - pixel to API.",
  email: "yogeshkumarkk49@gmail.com",
  phone: "9087703349",
  location: "Chennai, India",
  github: "https://github.com/Yogesh-kk49",
  linkedin: "https://www.linkedin.com/in/yogesh-k-9680852a5",
  about: `I'm a Full Stack Developer who obsesses over clean architecture and shipping real products. I work across the stack — from designing React frontends that feel native, to building FastAPI and Django backends that scale. I've built SaaS tools, CRMs, AI-powered systems, and workflow builders — not for practice, but because I wanted them to exist.`,
};

export const skills = [
  {
    category: "Frontend",
    icon: "◈",
    items: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS"],
  },
  {
    category: "Backend",
    icon: "◉",
    items: ["Django", "Django REST Framework", "FastAPI", "Node.js", "REST APIs", "JWT Auth"],
  },
  {
    category: "Database",
    icon: "◫",
    items: ["PostgreSQL", "MongoDB", "SQLite", "SQL"],
  },
  {
    category: "Tools & DevOps",
    icon: "◎",
    items: ["Git", "GitHub", "Postman", "Render", "Vercel"],
  },
  {
    category: "Core Concepts",
    icon: "◐",
    items: ["OOP", "API Design", "Machine Learning", "DAG Validation", "Role-Based Access"],
  },
];

export const projects = [
  {
    id: 1,
    title: "AI Engineering Studio",
    subtitle: "Full-Stack GitHub Repository Analyzer",
    description:
      "A full-stack platform that analyzes GitHub repositories end to end — architecture, code quality, security, dependencies, and health trends. Features a two-tier Basic/Deep Scan pipeline, async processing with Celery + Redis, and an AI chat assistant for querying the analyzed codebase.",
    tags: ["AI/ML", "Full Stack", "Analysis Platform"],
    tech: ["Django", "DRF", "React", "Celery", "Redis", "Docker", "Gemini AI"],
    features: [
      "Two-tier Basic (GitHub API) / Deep Scan (repo clone) analysis",
      "Async analysis pipeline with Celery + Redis and live progress tracking",
      "Architecture, quality, security & dependency scoring",
      "AI chat assistant (GeminiAgent) for repo-aware Q&A",
      "Dockerized with GitHub Actions CI",
    ],
    github: "https://github.com/Yogesh-kk49/AI-Engineering-Studio",
    demo: null,
    image: "public/Engineering studio.png",
    accent: "#38bdf8",
    featured: true,
  },
  {
    id: 2,
    title: "AI Plagiarism Detector",
    subtitle: "ML-Powered Content Analysis",
    description:
      "Detects plagiarism in text and code using TF-IDF vectorization and cosine similarity. Also flags AI-generated content with heuristic-based analysis. Supports multiple file formats and generates downloadable PDF reports.",
    tags: ["AI/ML", "Backend-Heavy", "Analysis Tool"],
    tech: ["Django", "DRF", "React", "Python", "TF-IDF", "ML"],
    features: [
      "Text + code plagiarism detection",
      "AI-generated content scoring",
      "Multi-language code analysis (Python, Java, C++)",
      "PDF/TXT file support",
      "Downloadable analysis reports",
    ],
    github: "https://github.com/Yogesh-kk49/AI_Plagiarism_Detection_system",
    demo: null,
    image: "/Screenshot 2026-04-14 211128.png",
    accent: "#f87171",
    featured: true,
  },
  {
    id: 3,
    title: "Pipeline Builder",
    subtitle: "Visual Workflow Automation",
    description:
      "A visual node-based pipeline system where users drag-and-drop nodes to build workflows. Backend validates DAG structure, prevents cycles, and executes pipelines in real time.",
    tags: ["Visual Tool", "Automation", "React + FastAPI"],
    tech: ["React", "FastAPI", "Zustand", "MongoDB"],
    features: [
      "Drag-and-drop visual node editor",
      "DAG validation (cycle detection)",
      "Pipeline save, load & reuse",
      "Real-time execution engine",
      "Modular, scalable node architecture",
    ],
    github: "https://github.com/Yogesh-kk49/Pipeline-Builder",
    demo: "https://pipeline-builder-frontend-nlm7.onrender.com",
    image: "/Screenshot 2026-04-22 172413.png",
    accent: "#c084fc",
    featured: true,
  },
  {
    id: 4,
    title: "CRM System",
    subtitle: "Customer Relationship Management",
    description:
      "A full-stack CRM with admin-controlled account provisioning, bi-directional messaging, document upload, and real-time activity tracking. Built for actual business workflows, not demos.",
    tags: ["CRM", "Business Tool", "Full Stack"],
    tech: ["Django", "JWT", "JavaScript", "HTML/CSS", "SQLite"],
    features: [
      "Admin & customer role separation",
      "Bi-directional messaging system",
      "Document upload & history tracking",
      "Business data submission & review",
      "Responsive admin dashboard",
    ],
    github: "https://github.com/Yogesh-kk49/Customer-Relationship-Model",
    demo: null,
    image: "/Screenshot 2026-04-28 171852.png",
    accent: "#34d399",
    featured: false,
  },
  {
    id: 5,
    title: "Mario Quiz Game",
    subtitle: "Browser-Based Interactive Quiz",
    description:
      "A Mario-themed interactive quiz game with score tracking, lives system, and multiple question levels. Fully deployed on GitHub Pages — playable right now in your browser.",
    tags: ["Game", "Frontend", "Live Demo"],
    tech: ["JavaScript", "HTML5", "CSS3", "GitHub Pages"],
    features: [
      "Mario-themed UI and animations",
      "Multiple question levels",
      "Score & lives tracking system",
      "Fully deployed — play it live",
      "Responsive across devices",
    ],
    github: "https://github.com/Yogesh-kk49/Mario-Quiz-Game",
    demo: "https://yogesh-kk49.github.io/Mario-Quiz-Game/",
    image: "/Screenshot 2026-04-29 121235.png",
    accent: "#fbbf24",
    featured: false,
  },
];

export const education = [
  {
    degree: "B.E. Computer Science & Engineering",
    institution: "Meenakshi College of Engineering",
    year: "2022 – 2026",
    grade: "CGPA: 8.1",
  },
];

export const certificates = [
  "NSIC: Full Stack Java Development With AI",
  "Udemy: Full Stack Web Development",
  "Hewlett Packard Enterprise: Django Framework",
];