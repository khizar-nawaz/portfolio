export type ProjectCategory = "All" | "AI" | "Mobile" | "Government" | "Tools" | "SaaS";

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  description: string;
  tech: string[];
  liveDemo?: string;
  image: string;
}

export const projects: Project[] = [
  {
    id: "ai-art",
    title: "AI Art Generator & Chatbot",
    category: "AI",
    description: "A comprehensive AI application allowing users to generate stunning art and converse with an intelligent chatbot.",
    tech: ["Flutter", "OpenAI API", "Image Gen API"],
    liveDemo: "https://play.google.com/store/apps/details?id=com.ai.artgenerator.chatbot",
    // tech abstract background
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80&fit=crop"
  },
  {
    id: "hed-kp",
    title: "HED KP",
    category: "Government",
    description: "Official Higher Education Department app for Khyber Pakhtunkhwa, streamlining administrative and student processes.",
    tech: ["Flutter", "Gov APIs", "Secure Auth"],
    liveDemo: "https://play.google.com/store/apps/details?id=pk.gov.kp.hed",
    // architecture/building abstract
    image: "https://images.unsplash.com/photo-1541888048227-0cd81c2f16d7?w=800&q=80&fit=crop"
  },
  {
    id: "meeting-notes",
    title: "Meeting Notes - Audio to Text",
    category: "Tools",
    description: "Productivity utility that converts spoken meetings into summarized, structured text using advanced NLP.",
    tech: ["Flutter", "Speech-to-Text", "AI Summarization"],
    liveDemo: "https://play.google.com/store/apps/details?id=com.voice.totext.meetingnotes",
    // meeting/typing
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80&fit=crop"
  },
  {
    id: "ai-chat-translator",
    title: "AI Chat & Language Translator",
    category: "AI",
    description: "Multilingual AI communication tool breaking down language barriers with real-time translation.",
    tech: ["Flutter", "NLP APIs", "Translation APIs"],
    liveDemo: "https://play.google.com/store/apps/details?id=all.language.traslate.languagetraslator",
    // global communication
    image: "https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?w=800&q=80&fit=crop"
  },
  {
    id: "mansooba",
    title: "Mansooba-e-Amal",
    category: "Government",
    description: "Citizen engagement platform facilitating connection between the public and government programs.",
    tech: ["Flutter", "Government APIs"],
    liveDemo: "https://play.google.com/store/apps/details?id=com.engagement.citizenportal",
    // community
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80&fit=crop"
  },
  {
    id: "video-downloader",
    title: "All Video Downloader HD",
    category: "Mobile",
    description: "High-performance utility application designed for downloading and managing video media.",
    tech: ["Flutter", "Android Media APIs"],
    liveDemo: "https://play.google.com/store/apps/details?id=com.storysaver.hdvideodownloader.all.video.downloader",
    // media/video abstract
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80&fit=crop"
  },
  {
    id: "math-solver",
    title: "AI Study Helper – Math Solver",
    category: "AI",
    description: "Educational AI assistant utilizing OCR technology to read, interpret, and solve mathematical problems.",
    tech: ["Flutter", "OCR", "AI Problem Solving"],
    liveDemo: "https://play.google.com/store/apps/details?id=com.photo.math.solver.homework.helper",
    // math/education
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80&fit=crop"
  },
  {
    id: "team-tracking",
    title: "Team Tracking",
    category: "Mobile",
    description: "Enterprise workforce tracking platform with precise GPS monitoring and route logging.",
    tech: ["Flutter", "Google Maps SDK", "Realtime Location"],
    liveDemo: "https://play.google.com/store/apps/details?id=business.ecorp.teamtracking",
    // maps/location
    image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80&fit=crop"
  },
  {
    id: "office-attendance",
    title: "Office Attendance System",
    category: "SaaS",
    description: "Cross-platform attendance management solution incorporating geolocation-based check-ins.",
    tech: ["Flutter", "Flutter Web", "Supabase"],
    // office abstract
    image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=800&q=80&fit=crop"
  }
];
