// ============================================================
// portfolioData.js — Centralized configuration for Meda Sai Manoj's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Meda Sai Manoj",
  brandName: "Meda Sai Manoj",
  title: "SDE Intern · Backend & AI/ML Developer",
  location: "Guntur, Andhra Pradesh, India",
  phone: "+91-9294455455",
  email: "medasaimanoj@gmail.com",
  // Professional summary, verbatim from the resume.
  summary:
    "Software Development Engineer Intern with strong foundations in Java, Data Structures & Algorithms, Object-Oriented Programming, Backend Development, and Cloud Computing. Experienced in building scalable applications using REST APIs, databases, AI/ML, and modern software engineering practices. Passionate about designing reliable, high-performance software systems.",
  resumeUrl: "/Manoj_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/manoj00718",
  linkedin: "https://www.linkedin.com/in/meda-sai-manoj/",
  leetcode: "https://leetcode.com/u/saimanoj_07/",
};

// Shared "Hire Me" mail template, reused by the Navbar and Hero CTAs.
export const hiringMailto = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
  "Hiring Inquiry – Portfolio"
)}&body=${encodeURIComponent(
  `Hello ${personalInfo.name},\n\nI came across your portfolio and would like to discuss an opportunity with you.\n\nLooking forward to hearing from you.\nBest Regards,`
)}`;

export const heroContent = {
  greeting: "Hi, I'm Meda Sai Manoj",
  titleHighlight: "SDE Intern & Backend Developer",
  subtitle:
    "I build reliable backend systems and AI-powered solutions using Java, Kotlin, Python, FastAPI, React, and AWS.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  // Points at the on-page form rather than mailto: — a mailto only works if the
  // visitor has a desktop mail client configured, so it silently did nothing.
  ctaSecondary: { text: "Contact Me", href: "#contact" },
  ctaResume: { text: "Download Resume", href: personalInfo.resumeUrl },
};

export const aboutContent = {
  // Single greeting — the name lives here rather than in a second "Hi, my name is" line.
  heading: "Hello, I'm Meda Sai Manoj",
  // Rendered straight from the resume's professional summary.
  summary: personalInfo.summary,
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured engineering workflow that blends backend design, machine learning, and cloud-ready delivery.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "I begin by understanding the problem, constraints, and business goals to shape a strong technical direction.",
    },
    {
      number: "02",
      title: "Design",
      text: "I structure scalable APIs, data pipelines, and clean UI/UX decisions that support reliable application performance.",
    },
    {
      number: "03",
      title: "Develop",
      text: "I build software with Java, Kotlin, Python, FastAPI, React, and cloud-native tools while keeping maintainability in focus.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "I validate, optimize, and package solutions for real-world usage with an emphasis on reliability and speed.",
    },
  ],
  endText: "Ready to ship!",
};

// Skill categories mirror the "Technical Skills" table on the resume.
// NOTE: the percentage values are a visual proficiency indicator, not a
// resume-sourced metric — adjust them to taste.
export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "Java", level: 91 },
        { name: "Kotlin", level: 84 },
        { name: "Python", level: 90 },
        { name: "C", level: 82 },
        { name: "SQL", level: 86 },
        { name: "JavaScript", level: 84 },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "FastAPI", level: 88 },
        { name: "Node.js", level: 84 },
        { name: "Express.js", level: 82 },
        { name: "REST APIs", level: 90 },
      ],
    },
    {
      title: "Frontend",
      skills: [
        { name: "React.js", level: 88 },
        { name: "HTML", level: 91 },
        { name: "CSS", level: 87 },
        { name: "Jetpack Compose", level: 80 },
      ],
    },
    {
      title: "Cloud & DevOps",
      skills: [
        { name: "AWS", level: 86 },
        { name: "Docker", level: 82 },
        { name: "Git", level: 90 },
        { name: "GitHub", level: 90 },
        { name: "Gradle", level: 83 },
      ],
    },
    {
      title: "Databases",
      skills: [
        { name: "MongoDB", level: 84 },
        { name: "MySQL", level: 82 },
      ],
    },
    {
      title: "AI / ML",
      skills: [
        { name: "TensorFlow", level: 84 },
        { name: "Scikit-learn", level: 85 },
        { name: "PennyLane", level: 78 },
        { name: "NLP", level: 87 },
        { name: "CNN", level: 82 },
        { name: "RAG", level: 80 },
        { name: "FAISS", level: 79 },
      ],
    },
    {
      title: "Core CS",
      skills: [
        { name: "DSA", level: 90 },
        { name: "OOP", level: 90 },
        { name: "DBMS", level: 86 },
        { name: "OS", level: 84 },
        { name: "CN", level: 84 },
        { name: "SDLC", level: 86 },
        { name: "Agile", level: 84 },
      ],
    },
  ],
};

export const internshipsList = [
  {
    organization: "Xperi India",
    location: "Bengaluru, India",
    role: "Software Development Engineer Intern",
    duration: "Jul. 2026 – Present",
    highlights: [
      "Onboarding onto a unified, multi-module Android streaming platform powering TV and mobile experiences across multiple operator configurations.",
      "Configured the complete local development environment using Android Studio, GitHub Enterprise, JDK 17, and Gradle to build, debug, and run production-scale Android applications.",
      "Explored Kotlin and Jetpack Compose applications built on the MVVM pattern — ViewModels, repositories, use cases, and state-driven UI management.",
      "Investigated media playback, guide navigation, application lifecycle, and white-label customization workflows through code tracing and architecture analysis.",
      "Used breakpoints, Logcat, and runtime inspection to debug behaviour while collaborating with senior engineers through code walkthroughs.",
    ],
    tech: ["Kotlin", "Jetpack Compose", "MVVM", "Gradle", "Android Studio", "JDK 17", "Logcat", "GitHub Enterprise"],
  },
];

export const softSkillsList = [
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down technical problems and turning them into robust, scalable solutions." },
  { name: "Team Collaboration", icon: "🤝", desc: "Working effectively with engineers and stakeholders to deliver polished outcomes." },
  { name: "Communication", icon: "💬", desc: "Explaining complex engineering ideas clearly in technical and business conversations." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to learn new frameworks, tools, and development workflows in fast-moving environments." },
  { name: "Creativity", icon: "🎨", desc: "Combining product thinking with clean engineering to build practical, user-friendly experiences." },
  { name: "Time Management", icon: "⏰", desc: "Balancing rigorous coursework, internships, and project delivery with strong discipline." },
  { name: "Ownership", icon: "🚀", desc: "Taking accountability for project progress, quality, and performance-minded execution." },
  { name: "Learning Mindset", icon: "📚", desc: "Constantly exploring modern software engineering, AI, and cloud technologies to deepen impact." },
];

export const projects = [
  {
    id: "quiz-generation",
    number: "01",
    badge: "🚀 AI Project",
    title: "AI-Powered Quiz Question Generation System",
    description:
      "A backend service exposing REST APIs that generate quiz questions from uploaded documents using a modular RAG architecture. Built on a semantic retrieval pipeline of Sentence-BERT embeddings and FAISS vector search for efficient similarity search across document chunks, then containerized with Docker with ingestion, retrieval, and generation decoupled for reproducible deployment.",
    techTags: ["FastAPI", "Python", "FAISS", "Sentence-BERT", "Docker", "RAG"],
    links: { demo: null },
    isFlagship: true,
  },
  {
    id: "finance-manager",
    number: "02",
    badge: null,
    title: "Personal Finance Management System",
    description:
      "A full-stack MERN application for expense tracking, transaction management, and personalized financial insights. REST API workflows designed with Node.js and Express.js are backed by MongoDB for persistent user and transaction data, with reusable React.js components powering dashboards, budget views, and data-driven interactions.",
    techTags: ["React.js", "Node.js", "Express.js", "MongoDB", "MERN"],
    links: { demo: null },
    isFlagship: false,
  },
  {
    id: "retinal-vessel-segmentation",
    number: "03",
    badge: null,
    title: "Retinal Vessel Segmentation",
    description:
      "A computer vision pipeline using U-Net, TensorFlow, and OpenCV preprocessing to segment retinal blood vessels. Vessel enhancement and image-processing techniques were applied to support medical image analysis for retinal disease screening.",
    techTags: ["Python", "TensorFlow", "OpenCV", "U-Net", "CNN"],
    links: { demo: null },
    isFlagship: false,
  },
  {
    id: "quantum-ml-heart-disease",
    number: "04",
    badge: null,
    title: "Heart Disease Classification using Quantum ML",
    description:
      "Quantum Neural Network (QNN) and Quantum SVM (QSVM) models implemented with PennyLane to classify heart disease from clinical healthcare data. Quantum models were benchmarked against classical baselines — SVM and Random Forest — on Accuracy and F1-score to evaluate trade-offs in predictive performance.",
    techTags: ["Python", "PennyLane", "Scikit-learn", "Quantum ML"],
    links: { demo: null },
    isFlagship: false,
  },
];

// Every entry maps to a real document in /public/certificates.
export const certificates = {
  featured: [
    {
      name: "AWS Certified Solutions Architect – Associate",
      issuer: "Amazon Web Services",
      date: "Jul 2026",
      icon: "☁️",
      file: "/certificates/aws-solutions-architect-associate.pdf",
    },
    {
      name: "AWS Certified Machine Learning Engineer – Associate",
      issuer: "Amazon Web Services",
      date: "Jun 2026",
      icon: "🤖",
      file: "/certificates/aws-machine-learning-engineer-associate.pdf",
    },
    {
      name: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional",
      issuer: "Oracle University",
      date: "Oct 2025",
      icon: "🧠",
      file: "/certificates/oracle-oci-generative-ai-professional.pdf",
    },
    {
      name: "MongoDB Associate Database Administrator",
      issuer: "MongoDB University",
      date: "Jun 2026",
      icon: "🗄️",
      file: "/certificates/mongodb-associate-dba.pdf",
    },
    {
      name: "AWS Academy Graduate – Cloud Architecting",
      issuer: "AWS Academy · 60 hours",
      date: "Sep 2025",
      icon: "🏗️",
      file: "/certificates/aws-academy-cloud-architecting.pdf",
    },
    {
      name: "AWS Academy Graduate – Cloud Foundations",
      issuer: "AWS Academy · 20 hours",
      date: "Sep 2025",
      icon: "🌩️",
      file: "/certificates/aws-academy-cloud-foundations.pdf",
    },
    {
      name: "Full Stack Development with MERN",
      issuer: "Blackbucks Education × VIT-AP",
      date: "May 2025",
      icon: "🏅",
      file: "/certificates/blackbucks-mern-fullstack.pdf",
    },
    {
      name: "Quantum Fundamentals",
      issuer: "Amaravati Quantum Valley · Qubitech · WISER",
      date: "Mar 2026",
      icon: "⚛️",
      file: "/certificates/quantum-fundamentals.jpg",
    },
  ],
};

export const education = {
  degree: "B.Tech – Computer Science & Engineering (AI & ML)",
  institution: "VIT-AP University",
  location: "Amaravati, Andhra Pradesh",
  cgpa: "9.23/10.0",
  duration: "2023 – Present",
  school: {
    qualification: "Intermediate – MPC (Maths, Physics & Chemistry)",
    institution: "Bhashyam Junior College",
    location: "Guntur, Andhra Pradesh",
    score: "93.3%",
    duration: "2021 – 2023",
  },
};

export const footerContent = {
  taglines: [
    "Software Development Engineer Intern",
    "Java · Kotlin · Python · AI/ML",
    "Backend Engineering & Cloud Systems",
  ],
  credential: "B.Tech CSE (AI & ML) · CGPA 9.23",
  copyright: `© ${new Date().getFullYear()} Meda Sai Manoj | Built with React`,
};

// EmailJS Configuration — see .env.example for setup.
// Values come from .env (VITE_ prefixed) with the known service/public key as
// fallbacks so the site still builds without a .env file. Once
// VITE_EMAILJS_TEMPLATE_ID is set the form delivers straight to the inbox;
// until then it falls back to a prefilled mailto: draft (Contact.jsx).
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_w7336we",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "KIvVqKKjO5CIuCp0w",
};
