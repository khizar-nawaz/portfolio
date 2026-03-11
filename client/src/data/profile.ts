import { Smartphone, Server, Brain, Layers, Code, Database, Globe, Cpu } from "lucide-react";

export const personalInfo = {
  name: "Khizar Nawaz",
  role: "Senior Flutter & Android Developer",
  shortBio: "I build scalable mobile apps, AI-powered tools, and high-performance digital products using Flutter, Android, and modern backend technologies.",
  email: "khizarnawaz393@gmail.com",
  location: "Pakistan",
  stats: [
    { label: "Years Experience", value: "5+" },
    { label: "Apps Built", value: "50+" },
    { label: "Users Reached", value: "1M+" },
    { label: "Clients Worldwide", value: "15+" },
  ]
};

export const techStack = [
  { name: "Flutter", icon: Smartphone },
  { name: "Dart", icon: Code },
  { name: "Android", icon: Cpu },
  { name: "Kotlin", icon: Code },
  { name: "Firebase", icon: Database },
  { name: "Supabase", icon: Server },
  { name: "OpenAI", icon: Brain },
  { name: "PostgreSQL", icon: Database },
];

export const arsenal = [
  {
    title: "Mobile Core",
    icon: Smartphone,
    skills: ["Flutter SDK", "Dart", "Android (Java/Kotlin)", "Material Design", "Cupertino UI", "Responsive Layouts"]
  },
  {
    title: "Backend & Infrastructure",
    icon: Server,
    skills: ["Firebase", "Supabase", "RESTful APIs", "GraphQL", "PostgreSQL", "Cloud Functions"]
  },
  {
    title: "AI Integration",
    icon: Brain,
    skills: ["OpenAI API", "NLP & Chatbots", "Speech-to-Text", "OCR Integration", "AI Summarization"]
  },
  {
    title: "Architecture",
    icon: Layers,
    skills: ["Provider", "Riverpod", "BLoC/GetX", "Clean Architecture", "MVVM", "CI/CD (GitHub Actions)"]
  }
];

export const processes = [
  {
    title: "Product Understanding",
    description: "Deep dive into requirements, target audience, and business goals to formulate a robust strategy."
  },
  {
    title: "Scalable Architecture",
    description: "Designing a clean, maintainable architecture using state management and modular principles."
  },
  {
    title: "Development & Integration",
    description: "Pixel-perfect UI development coupled with secure backend and AI feature integrations."
  },
  {
    title: "Optimization & Deployment",
    description: "Rigorous testing, performance profiling, and seamless deployment to App Store & Google Play."
  }
];

export const experiences = [
  {
    id: 1,
    role: "Freelance Flutter & Android Developer",
    company: "Remote",
    period: "Feb 2023 — Present",
    description: "Deliver full-cycle mobile applications from concept to deployment. Specializing in AI-integrated tools and high-performance apps."
  },
  {
    id: 2,
    role: "Mobile App Developer (Flutter & Android)",
    company: "The Sots",
    location: "Faisalabad, Pakistan",
    period: "Sep 2020 — Present",
    description: "Develop scalable mobile apps using Flutter, Kotlin, and Java. Lead architecture decisions and mentor junior developers."
  }
];
