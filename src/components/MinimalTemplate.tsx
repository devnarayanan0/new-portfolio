import { useState, useEffect, useCallback } from "react";
import { UserProfile } from "../types";
import { motion, useScroll, useSpring } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  Github,
  Linkedin,
  Calendar,
  Code,
  Award,
  BookOpen,
  Briefcase,
  Phone,
  Cpu,
  ExternalLink,
  Shield,
  Layers,
  Sparkles,
  Trophy,
  Brain,
  Cloud,
  Database,
  Terminal,
  Server,
  GitBranch,
  Share2,
  Zap,
  Workflow,
  Bug,
  Binary,
  Network,
  Monitor,
  Boxes,
  Repeat,
  FastForward,
  Link,
  Leaf,
  Bolt,
  FileText,
  PanelLeft,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  LayoutGrid,
  SlidersHorizontal,
  X,
  ZoomIn
} from "lucide-react";

const SKILL_LOGOS: Record<string, string> = {
  "fastapi": "FastAPI.png",
  "typescript": "TypeScript.png",
  "jenkins": "Jenkins.png",
  "azure": "Azure.png",
  "c++": "C++.png",
  "github actions": "GitHub Actions.png",
  "go": "Go.png",
  "postgresql": "PostgreSQL.png",
  "numpy": "Numpy.png",
  "langchain": "LangChain.png",
  "javascript": "JavaScript.png",
  "keras": "Keras.png",
  "aws": "AWS.png",
  "gcp": "GCP.png",
  "java": "Java.png",
  "spring boot": "Spring Boot.png",
  "express.js": "Express.js.png",
  "pandas": "Pandas.png",
  "python": "Python.png",
  "kubernetes": "Kubernetes.png",
  "docker": "Docker.png",
  "tensorflow": "TensorFlow.png"
};

const GALLERY_PHOTOS = [
  {
    src: "/Gallery/Buildfest 26 Photo (4).JPG",
    title: "Buildfest '26 Hackathon",
    category: "HACKATHON SPRINT",
    caption: "36-hour continuous build cycle engineering cloud-native microservices and ML models."
  },
  {
    src: "/Gallery/Buildfest 26 Photo (8).JPG",
    title: "Buildfest '26 Stage Showcase",
    category: "DEMODAY PITCH",
    caption: "Presenting live architecture and system benchmarks before panel of industry evaluators."
  },
  {
    src: "/Gallery/DSC02904.JPG",
    title: "Winner - Google Maps Platform Awards 2025",
    category: "AWARD WINNER",
    caption: "Winner of the Google Maps Platform Awards 2025 for engineering high-impact geospatial and mapping solutions."
  },
  {
    src: "/Gallery/WhatsApp Image 2026-06-03 at 10.56.19.jpeg",
    title: "Intern @ Promantus Inc",
    category: "ML INTERNSHIP",
    caption: "Machine Learning Engineer Intern at Promantus Inc, building GenAI LLM architectures, multi-model agents, and automated MLOps pipelines at IITM Research Park."
  },
  {
    src: "/Gallery/WhatsApp Image 2026-06-03 at 10.56.22.jpeg",
    title: "IITM Research Park Ecosystem",
    category: "TECH ECOSYSTEM",
    caption: "Collaborating with deep-tech researchers and engineering mentors at IIT Madras Research Park."
  },
  {
    src: "/Gallery/WhatsApp Image 2026-08-08 at 20.28.41.jpeg",
    title: "Grootan Tech Showcase",
    category: "TECH SHOWCASE",
    caption: "Participating in advanced technical sprints, hackathon evaluations, and developer showcases."
  }
];

const NAV_SECTIONS = [
  { id: "about", label: "Summary", tag: "01" },
  { id: "education", label: "Education", tag: "02" },
  { id: "tech-stack", label: "Skills", tag: "03" },
  { id: "experience", label: "Professional Experience", tag: "04" },
  { id: "projects", label: "Projects", tag: "05" },
  { id: "certifications", label: "Certificates", tag: "06" },
  { id: "distinctions", label: "Achievements", tag: "07" },
  { id: "volunteering", label: "Volunteering", tag: "08" },
  { id: "gallery", label: "Gallery & Moments", tag: "09" },
  { id: "booking", label: "Meeting Engine", tag: "10" },
];

interface MinimalTemplateProps {
  profile: UserProfile;
}

export default function MinimalTemplate({ profile }: MinimalTemplateProps) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Sidebar & Section Tracker States
  const [activeSection, setActiveSection] = useState<string>("about");
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  // Gallery interactive states
  const [gallerySlide, setGallerySlide] = useState(0);
  const [isGalleryPaused, setIsGalleryPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const nextSlide = useCallback(() => {
    setGallerySlide((prev) => (prev + 1) % GALLERY_PHOTOS.length);
  }, []);

  const prevSlide = useCallback(() => {
    setGallerySlide((prev) => (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length);
  }, []);

  const nextLightbox = useCallback(() => {
    setLightboxIndex((prev) => (prev !== null ? (prev + 1) % GALLERY_PHOTOS.length : null));
  }, []);

  const prevLightbox = useCallback(() => {
    setLightboxIndex((prev) => (prev !== null ? (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length : null));
  }, []);

  // 2-second auto-advancing slideshow
  useEffect(() => {
    if (isGalleryPaused) return;
    const interval = setInterval(() => {
      setGallerySlide((prev) => (prev + 1) % GALLERY_PHOTOS.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isGalleryPaused]);

  // Track active section for Notion sidebar navigation
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 250;
      for (const section of NAV_SECTIONS) {
        const el = document.getElementById(section.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Keyboard navigation for Lightbox and Sidebar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex !== null) {
        if (e.key === "Escape") setLightboxIndex(null);
        if (e.key === "ArrowRight") nextLightbox();
        if (e.key === "ArrowLeft") prevLightbox();
        return;
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "n") {
        e.preventDefault();
        setIsSidebarOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isSidebarOpen) {
        setIsSidebarOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, nextLightbox, prevLightbox, isSidebarOpen]);

  // Render individual skill logo with realistic colored branding
  const renderSkillLogo = (skill: string) => {
    const s = skill.toLowerCase().trim();

    // Cloud & DevOps
    if (s.includes("azure")) {
      return (
        <svg className="w-3.5 h-3.5 shrink-0 text-sky-500" viewBox="0 0 24 24" fill="currentColor">
          <path d="M5.4 19L1.2 13.1H9.2L5.4 19ZM11.1 19L16.2 11.2H8.4L3.8 19H11.1ZM12.7 19H22.8L15.3 5L12.7 19Z" />
        </svg>
      );
    }
    if (s.includes("aws")) {
      return (
        <svg className="w-3.5 h-3.5 shrink-0 text-amber-500" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM11.23 15.65C9.72 15.65 8.78 14.86 8.78 13.56C8.78 12.06 10.05 11.28 12.33 11.24C12.33 11.24 13.43 11.23 13.8 11.22V10.65C13.8 9.87 13.11 9.38 12.03 9.38C10.97 9.38 10.08 9.77 9.54 10.15L8.93 8.75C9.8 8.1 11.14 7.65 12.64 7.65C14.73 7.65 15.93 8.68 15.93 10.64V15.5H13.93V14.5C13.2 15.28 12.09 15.65 11.23 15.65Z" />
        </svg>
      );
    }
    if (s.includes("docker")) {
      return (
        <svg className="w-3.5 h-3.5 shrink-0 text-cyan-500" viewBox="0 0 24 24" fill="currentColor">
          <path d="M13.983 8.871h-1.996v1.985h1.996V8.871zM13.983 6.327h-1.996v1.982h1.996V6.327zM16.485 8.871h-1.995v1.985h1.995V8.871zM16.485 6.327h-1.995v1.982h1.995V6.327zM11.478 8.871h-1.995v1.985h1.995V8.871zM11.478 6.327H9.483v1.982h1.995V6.327zM8.977 8.871H6.98v1.985h1.997V8.871zM13.983 3.78h-1.996V5.76h1.996V3.78zm10.016 8.121c-.326-.067-.624-.093-.913-.093-1.21 0-2.234.82-2.492 1.933a3.832 3.832 0 01-3.664-2.583h-1.53v2.83H1.417c-.12 1.15.54 2.22 1.63 2.62 1.09.4 2.3-.08 2.83-1.12.53 1.04 1.74 1.52 2.83 1.12 1.09-.4 1.75-1.47 1.63-2.62V13.8h2.008v1.982h2.518V13.8h1.22c.264 1.11 1.288 1.93 2.492 1.93.289 0 .587-.03.913-.1a3.87 3.87 0 001.272 2.146c1.196.953 2.921.905 4.07-.123a3.81 3.81 0 001.144-2.825c0-1.848-1.512-3.111-3.616-3.111z" />
        </svg>
      );
    }
    if (s.includes("kubernetes")) {
      return (
        <svg className="w-3.5 h-3.5 shrink-0 text-blue-500" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12.01 2.25L3.84 5.92L2.25 14.1L8.38 21.75L15.65 21.75L21.78 14.1L20.21 5.92L12.01 2.25ZM12.01 5L17.79 7.6L18.9 13.35L14.62 18.7H9.41L5.12 13.35L6.24 7.6L12.01 5ZM12.01 9.38A2.63 2.63 0 1 0 12.01 14.63A2.63 2.63 0 0 0 12.01 9.38Z" />
        </svg>
      );
    }
    if (s.includes("jenkins")) {
      return (
        <svg className="w-3.5 h-3.5 shrink-0 text-red-500" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13.83 17.22C13.56 17.38 13.25 17.5 12.92 17.5C12.19 17.5 11.62 17 11.5 16.21H12.92C13.06 16.21 13.19 16.14 13.26 16.03C13.34 15.92 13.34 15.77 13.27 15.66L11.5 13H14C14.55 13 15 12.55 15 12C15 11.45 14.55 11 14 11H11.5L13.27 8.34C13.34 8.23 13.34 8.08 13.26 7.97C13.19 7.86 13.06 7.79 12.92 7.79H11.5C11.62 7 12.19 6.5 12.92 6.5C13.25 6.5 13.56 6.62 13.83 6.78C14.07 6.92 14.38 6.84 14.52 6.6C14.66 6.36 14.58 6.05 14.34 5.91C13.92 5.66 13.44 5.5 12.92 5.5C11.5 5.5 10.43 6.46 10.11 7.79H9C8.45 7.79 8 8.24 8 8.79C8 9.34 8.45 9.79 9 9.79H10.02L8.52 12C8.36 12.24 8.36 12.56 8.52 12.8L10.02 15.01H9C8.45 15.01 8 15.46 8 16.01C8 16.56 8.45 17.01 9 17.01H10.11C10.43 18.34 11.5 19.3 12.92 19.3C13.44 19.3 13.92 19.14 14.34 18.89C14.58 18.75 14.66 18.44 14.52 18.2C14.38 17.96 14.07 17.88 13.83 17.22Z" />
        </svg>
      );
    }
    if (s.includes("github")) {
      return (
        <svg className="w-3.5 h-3.5 shrink-0 text-slate-800 group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.479C19.138 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
        </svg>
      );
    }

    // Languages
    if (s === "java") {
      return (
        <svg className="w-3.5 h-3.5 shrink-0 text-red-600" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM9 15.5C9 14.67 9.67 14 10.5 14H13.5C14.33 14 15 14.67 15 15.5V17H9V15.5ZM10.5 7.5C10.5 6.67 11.17 6 12 6C12.83 6 13.5 6.67 13.5 7.5V12H10.5V7.5Z" />
        </svg>
      );
    }
    if (s === "c++") {
      return (
        <span className="text-[8px] px-1 bg-blue-600 text-white font-black rounded font-mono shrink-0">C++</span>
      );
    }
    if (s === "python") {
      return (
        <svg className="w-3.5 h-3.5 shrink-0 text-sky-600" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2c-5.52 0-10 4.48-10 10s4.48 10 10 10 10-4.48 10-10-4.48-10-10-10zm-3 5.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5.67-1.5 1.5-1.5zm6 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
        </svg>
      );
    }
    if (s === "go") {
      return (
        <span className="text-[9px] text-cyan-500 font-extrabold tracking-tighter shrink-0 font-mono">GO</span>
      );
    }
    if (s === "javascript" || s === "js") {
      return (
        <span className="text-[8px] px-1 bg-yellow-400 text-black font-black rounded font-mono shrink-0">JS</span>
      );
    }
    if (s === "typescript" || s === "ts") {
      return (
        <span className="text-[8px] px-1 bg-blue-500 text-white font-black rounded font-mono shrink-0">TS</span>
      );
    }

    // Frameworks & Tech
    if (s.includes("spring boot")) {
      return <Leaf className="w-3.5 h-3.5 shrink-0 text-emerald-500" />;
    }
    if (s.includes("fastapi")) {
      return <Bolt className="w-3.5 h-3.5 shrink-0 text-teal-500" />;
    }
    if (s.includes("postgresql")) {
      return <Database className="w-3.5 h-3.5 shrink-0 text-sky-700" />;
    }
    if (s.includes("express.js") || s === "express") {
      return <Terminal className="w-3.5 h-3.5 shrink-0 text-neutral-600" />;
    }
    if (s.includes("microservices")) {
      return <GitBranch className="w-3.5 h-3.5 shrink-0 text-indigo-500" />;
    }
    if (s.includes("rest api")) {
      return <Share2 className="w-3.5 h-3.5 shrink-0 text-violet-500" />;
    }

    // AI/ML
    if (s.includes("llm")) {
      return <Brain className="w-3.5 h-3.5 shrink-0 text-pink-500" />;
    }
    if (s.includes("langchain")) {
      return <Link className="w-3.5 h-3.5 shrink-0 text-emerald-600" />;
    }
    if (s.includes("vectordb")) {
      return <Database className="w-3.5 h-3.5 shrink-0 text-indigo-600" />;
    }
    if (s.includes("tensorflow")) {
      return <Cpu className="w-3.5 h-3.5 shrink-0 text-amber-600" />;
    }
    if (s.includes("keras")) {
      return <Layers className="w-3.5 h-3.5 shrink-0 text-rose-600" />;
    }
    if (s.includes("pandas")) {
      return <Sparkles className="w-3.5 h-3.5 shrink-0 text-blue-400" />;
    }
    if (s.includes("numpy")) {
      return <Cpu className="w-3.5 h-3.5 shrink-0 text-teal-600" />;
    }

    // Systems & Concurrency
    if (s.includes("distributed")) {
      return <Server className="w-3.5 h-3.5 shrink-0 text-violet-600" />;
    }
    if (s.includes("threading") || s.includes("concurrency")) {
      return <Repeat className="w-3.5 h-3.5 shrink-0 text-orange-600" />;
    }
    if (s.includes("design")) {
      return <Workflow className="w-3.5 h-3.5 shrink-0 text-blue-500" />;
    }
    if (s.includes("debugging")) {
      return <Bug className="w-3.5 h-3.5 shrink-0 text-red-500" />;
    }

    // CS Fundamentals
    if (s.includes("structure")) {
      return <Binary className="w-3.5 h-3.5 shrink-0 text-teal-500" />;
    }
    if (s.includes("network")) {
      return <Network className="w-3.5 h-3.5 shrink-0 text-emerald-500" />;
    }
    if (s.includes("operating")) {
      return <Monitor className="w-3.5 h-3.5 shrink-0 text-indigo-500" />;
    }
    if (s.includes("dbms")) {
      return <Database className="w-3.5 h-3.5 shrink-0 text-cyan-600" />;
    }
    if (s.includes("oops")) {
      return <Boxes className="w-3.5 h-3.5 shrink-0 text-purple-500" />;
    }

    // Default fallbacks
    return <Sparkles className="w-3.5 h-3.5 shrink-0 text-yellow-500" />;
  };

  // Category Icon Mapper
  const getCategoryIcon = (name: string) => {
    const lower = name.toLowerCase();
    if (lower.includes("cloud") || lower.includes("devops")) {
      return <Cloud className="w-5 h-5 text-indigo-600" />;
    }
    if (lower.includes("ai") || lower.includes("ml") || lower.includes("machine")) {
      return <Brain className="w-5 h-5 text-pink-600" />;
    }
    if (lower.includes("framework") || lower.includes("technologies") || lower.includes("tech")) {
      return <Layers className="w-5 h-5 text-blue-600" />;
    }
    if (lower.includes("language") || lower.includes("programming")) {
      return <Code className="w-5 h-5 text-emerald-600" />;
    }
    if (lower.includes("system") || lower.includes("concurrency")) {
      return <Cpu className="w-5 h-5 text-orange-600" />;
    }
    if (lower.includes("fundamental") || lower.includes("cs")) {
      return <BookOpen className="w-5 h-5 text-teal-600" />;
    }
    return <Sparkles className="w-5 h-5 text-yellow-600" />;
  };

  return (
    <div className="relative min-h-screen bg-neutral-100 text-black font-sans antialiased overflow-x-hidden selection:bg-black selection:text-white p-4 md:p-8 flex flex-col items-center justify-center">
      {/* BACKGROUND FLOATING BRAND LOGOS */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Azure Logo */}
        <div className="absolute top-12 left-[10%] w-48 h-48 opacity-15 blur-[2px] animate-pulse transition-all duration-[6000ms]">
          <svg viewBox="0 0 24 24" fill="currentColor" className="text-sky-500 w-full h-full">
            <path d="M5.4 19L1.2 13.1H9.2L5.4 19ZM11.1 19L16.2 11.2H8.4L3.8 19H11.1ZM12.7 19H22.8L15.3 5L12.7 19Z" />
          </svg>
        </div>

        {/* AWS Logo */}
        <div className="absolute top-[25%] right-[8%] w-56 h-56 opacity-15 blur-[1px] animate-pulse transition-all duration-[8000ms]">
          <svg viewBox="0 0 24 24" fill="currentColor" className="text-amber-500 w-full h-full">
            <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM11.23 15.65C9.72 15.65 8.78 14.86 8.78 13.56C8.78 12.06 10.05 11.28 12.33 11.24C12.33 11.24 13.43 11.23 13.8 11.22V10.65C13.8 9.87 13.11 9.38 12.03 9.38C10.97 9.38 10.08 9.77 9.54 10.15L8.93 8.75C9.8 8.1 11.14 7.65 12.64 7.65C14.73 7.65 15.93 8.68 15.93 10.64V15.5H13.93V14.5C13.2 15.28 12.09 15.65 11.23 15.65Z" />
          </svg>
        </div>

        {/* Docker Logo */}
        <div className="absolute top-[45%] left-[5%] w-64 h-64 opacity-15 blur-[1px] animate-bounce duration-[12000ms]">
          <svg viewBox="0 0 24 24" fill="currentColor" className="text-cyan-500 w-full h-full">
            <path d="M13.983 8.871h-1.996v1.985h1.996V8.871zM13.983 6.327h-1.996v1.982h1.996V6.327zM16.485 8.871h-1.995v1.985h1.995V8.871zM16.485 6.327h-1.995v1.982h1.995V6.327zM11.478 8.871h-1.995v1.985h1.995V8.871zM11.478 6.327H9.483v1.982h1.995V6.327zM8.977 8.871H6.98v1.985h1.997V8.871zM13.983 3.78h-1.996V5.76h1.996V3.78zm10.016 8.121c-.326-.067-.624-.093-.913-.093-1.21 0-2.234.82-2.492 1.933a3.832 3.832 0 01-3.664-2.583h-1.53v2.83H1.417c-.12 1.15.54 2.22 1.63 2.62 1.09.4 2.3-.08 2.83-1.12.53 1.04 1.74 1.52 2.83 1.12 1.09-.4 1.75-1.47 1.63-2.62V13.8h2.008v1.982h2.518V13.8h1.22c.264 1.11 1.288 1.93 2.492 1.93.289 0 .587-.03.913-.1a3.87 3.87 0 001.272 2.146c1.196.953 2.921.905 4.07-.123a3.81 3.81 0 001.144-2.825c0-1.848-1.512-3.111-3.616-3.111z" />
          </svg>
        </div>

        {/* Kubernetes Logo */}
        <div className="absolute top-[60%] right-[10%] w-52 h-52 opacity-15 blur-[2px] animate-spin duration-[24000ms]">
          <svg viewBox="0 0 24 24" fill="currentColor" className="text-blue-500 w-full h-full">
            <path d="M12.01 2.25L3.84 5.92L2.25 14.1L8.38 21.75L15.65 21.75L21.78 14.1L20.21 5.92L12.01 2.25ZM12.01 5L17.79 7.6L18.9 13.35L14.62 18.7H9.41L5.12 13.35L6.24 7.6L12.01 5ZM12.01 9.38A2.63 2.63 0 1 0 12.01 14.63A2.63 2.63 0 0 0 12.01 9.38Z" />
          </svg>
        </div>

        {/* Spring Boot Logo */}
        <div className="absolute bottom-[15%] left-[8%] w-44 h-44 opacity-15 blur-[1px] animate-pulse">
          <svg viewBox="0 0 24 24" fill="currentColor" className="text-emerald-500 w-full h-full">
            <path d="M12 2C6.48 2 2 6.48 2 12c0 3.73 2.04 6.98 5.08 8.7l.1-.06c.55-.35.91-.97.91-1.67V17c0-1.1.9-2 2-2h4c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2h-2V4.5c0-.83-.67-1.5-1.5-1.5zM12 11c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2z" />
          </svg>
        </div>

        {/* LangChain (Chain Icon / Multi-nodes) */}
        <div className="absolute bottom-[28%] right-[15%] w-48 h-48 opacity-15 blur-[2px]">
          <svg viewBox="0 0 24 24" fill="currentColor" className="text-emerald-600 w-full h-full">
            <path d="M17 7h-4v2h4c1.65 0 3 1.35 3 3s-1.35 3-3 3h-4v2h4c2.76 0 5-2.24 5-5s-2.24-5-5-5zm-6 8H7c-1.65 0-3-1.35-3-3s1.35-3 3-3h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-2zm-3-4h8v2H8z" />
          </svg>
        </div>

        {/* Foundry (Anvil / Heavy Industry Hammer) */}
        <div className="absolute top-[40%] right-[40%] w-40 h-40 opacity-15 blur-[3px]">
          <svg viewBox="0 0 24 24" fill="currentColor" className="text-zinc-600 w-full h-full">
            <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 10h-4v4h-2v-4H7v-2h4V7h2v4h4v2z" />
          </svg>
        </div>
      </div>

      {/* Dynamic top scroll status */}
      <motion.div
        id="scroll-bar"
        className="fixed top-0 left-0 right-0 h-2 bg-black origin-left z-50"
        style={{ scaleX }}
      />

      {/* Floating Menu Button */}
      <button
        type="button"
        onClick={() => setIsSidebarOpen((prev) => !prev)}
        aria-label="Toggle Navigation Sidebar"
        className="fixed top-5 left-5 z-40 flex items-center gap-2 border-2 border-black bg-white/95 backdrop-blur-md px-3.5 py-2 text-xs font-mono font-black uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:bg-black hover:text-white transition-all cursor-pointer active:scale-95 rounded-xs"
        title="Toggle Quick Navigation (⌘N)"
      >
        <PanelLeft className="w-4 h-4" />
        <span className="hidden sm:inline">{isSidebarOpen ? "Close Menu" : "Menu"}</span>
        <span className="text-[10px] opacity-60 font-mono hidden md:inline">⌘N</span>
      </button>

      {/* Floating Non-Blocking Sidebar (Page remains completely scrollable & interactive) */}
      <div
        className={`fixed top-18 left-5 z-40 w-64 md:w-72 bg-white/98 backdrop-blur-2xl border-3 border-black p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rounded-xs transition-all duration-200 ${isSidebarOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-3 pointer-events-none"
          }`}
      >
        {/* Sidebar Header */}
        <div className="flex items-center justify-between pb-3 border-b-2 border-black">
          <div className="flex items-center gap-2">
            <img
              src="/dev.png"
              alt="Dev"
              className="w-5 h-5 object-contain rounded-xs border border-black bg-black"
              onError={(e) => {
                if (!e.currentTarget.src.endsWith('/DEV.png')) {
                  e.currentTarget.src = '/DEV.png';
                }
              }}
            />
            <span className="text-xs font-black font-mono uppercase tracking-wider text-black">Dev Narayanan</span>
          </div>
          <button
            type="button"
            onClick={() => setIsSidebarOpen(false)}
            aria-label="Close Menu"
            className="p-1 border border-black hover:bg-black hover:text-white transition-all cursor-pointer active:scale-90"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Navigation Jump Directory without emojis */}
        <div className="py-2 space-y-1">
          <div className="text-[9px] font-mono uppercase tracking-widest opacity-40 font-bold px-1 my-1">
            PAGE SECTIONS
          </div>
          <nav className="space-y-1 max-h-[calc(100vh-250px)] overflow-y-auto pr-1">
            {NAV_SECTIONS.map((sec) => {
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  className={`flex items-center justify-between px-2.5 py-1.5 rounded-xs text-xs font-mono font-bold uppercase transition-all duration-150 cursor-pointer active:scale-95 ${isActive
                      ? "bg-black text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,0.3)] translate-x-1"
                      : "text-neutral-800 hover:bg-black/10 hover:text-black hover:translate-x-0.5"
                    }`}
                >
                  <span>{sec.label}</span>
                  <span className={`text-[9px] ${isActive ? "text-white/70" : "text-neutral-400"}`}>
                    [{sec.tag}]
                  </span>
                </a>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="pt-3 border-t-2 border-black">
          <a
            href="/resume.pdf"
            download="Dev_Narayanan_Resume.pdf"
            className="flex items-center justify-center gap-2 border-2 border-black p-2 bg-black text-white hover:bg-white hover:text-black text-xs font-mono font-bold uppercase transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:scale-95 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>

      {/* Main geometric canvas frame wrapping everything with a highly glossy translucent glass effect */}
      <div className="w-full max-w-7xl border-8 border-black bg-white/70 backdrop-blur-3xl flex flex-col justify-between min-h-[calc(100vh-4rem)] relative z-10 shadow-[0_0_80px_rgba(0,0,0,0.15)] rounded-sm">

        {/* ================= HEADER SECTION ================= */}
        <header className="order-0 flex flex-col lg:flex-row justify-between items-start lg:items-end p-8 md:p-10 border-b-4 border-black gap-6 bg-white/40">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 border-2 border-black px-2.5 py-1 text-[10px] font-mono uppercase tracking-widest font-black bg-black text-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <span>DevAsh</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter leading-none uppercase">
              {profile.name}
            </h1>
            <p className="text-xs md:text-sm tracking-[0.25em] font-bold uppercase opacity-75 flex flex-wrap gap-2 items-center">
              <span>{profile.role}</span>
              <span className="opacity-40">&bull;</span>
              <span>CHENNAI</span>
            </p>
          </div>
        </header>

        {/* ================= INTRO & ABOUT SECTION ================= */}
        <section id="about" className="order-1 grid grid-cols-1 lg:grid-cols-12 border-b-4 border-black bg-white/40">
          {/* Left Column (Bio statement & details) */}
          <div className="lg:col-span-7 p-8 md:p-10 border-b border-black lg:border-b-0 lg:border-r border-black flex flex-col justify-center gap-6 bg-white/50">
            <div className="space-y-6">
              <div className="inline-block border border-black px-3 py-1 text-[10px] font-bold tracking-widest uppercase">
                Summary
              </div>

              <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
                {/* Profile Photo Frame */}
                <div className="relative group shrink-0">
                  <div className="absolute inset-0 bg-black translate-x-2 translate-y-2 group-hover:translate-x-1 group-hover:translate-y-1 transition-transform" />
                  <div className="relative w-36 h-36 border-4 border-black bg-neutral-200 overflow-hidden flex items-center justify-center">
                    <img
                      src="/avatar.jpeg"
                      alt="Dev Narayanan"
                      className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        const parent = e.currentTarget.parentElement;
                        if (parent) {
                          // Clean any existing placeholder first
                          const existing = parent.querySelector('.photo-placeholder');
                          if (!existing) {
                            const placeholder = document.createElement('div');
                            placeholder.className = "photo-placeholder flex flex-col items-center justify-center p-3 text-center h-full w-full font-mono text-[9px] font-black leading-tight gap-1.5 text-black/60";
                            placeholder.innerHTML = `
                              <svg class="w-6 h-6 text-black/40" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                              </svg>
                              <span>[PHOTO]</span>
                              <span class="opacity-75">Add your photo at<br/>/public/avatar.jpg</span>
                            `;
                            parent.appendChild(placeholder);
                          }
                        }
                      }}
                    />
                  </div>
                </div>

                <div className="space-y-4 flex-1">
                  <p className="text-sm md:text-base leading-relaxed opacity-90 font-medium">
                    {profile.bio}
                  </p>

                  {/* Action Buttons */}
                  <div className="pt-2 flex flex-wrap gap-4">
                    <a
                      href="#booking"
                      className="inline-flex items-center gap-2 border-4 border-black bg-black text-white px-6 py-3 text-xs font-mono font-black uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 active:scale-95 cursor-pointer"
                    >
                      Book A Session <Calendar className="w-4 h-4 ml-1" />
                    </a>
                    <a
                      href="/resume.pdf"
                      download="Dev_Narayanan_Resume.pdf"
                      className="inline-flex items-center gap-2 border-4 border-black bg-white text-black px-6 py-3 text-xs font-mono font-black uppercase tracking-wider hover:bg-black hover:text-white transition-all duration-200 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 active:scale-95 cursor-pointer"
                    >
                      Download Resume <FileText className="w-4 h-4 ml-1" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Digital Directories) */}
          <div className="lg:col-span-5 flex flex-col justify-center p-8 md:p-10 bg-white/30">
            <div className="space-y-4">
              <span className="text-[10px] font-mono uppercase tracking-widest opacity-50 font-bold block">
                Digital Directories
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-bold tracking-tight">
                {/* LinkedIn Button - LinkedIn Branded Theme */}
                <a
                  href={`https://${profile.linkedin}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 border-2 border-[#0A66C2] p-2.5 bg-[#0A66C2]/10 text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-all duration-200 cursor-pointer active:scale-95 shadow-[3px_3px_0px_0px_#0A66C2] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 group font-bold"
                >
                  <Linkedin className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />
                  <span>LinkedIn Profile</span>
                </a>

                {/* GitHub Button - GitHub Branded Theme */}
                <a
                  href={`https://${profile.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 border-2 border-[#181717] p-2.5 bg-[#181717] text-white hover:bg-white hover:text-[#181717] transition-all duration-200 cursor-pointer active:scale-95 shadow-[3px_3px_0px_0px_rgba(0,0,0,0.85)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 group font-bold"
                >
                  <Github className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />
                  <span>GitHub Profile</span>
                </a>

                <a
                  href={profile.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 border-2 border-black p-2.5 bg-white/90 text-black hover:bg-black hover:text-white transition-all duration-200 cursor-pointer active:scale-95 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 group"
                >
                  <ExternalLink className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />
                  <span>Portfolio</span>
                </a>

                {/* Email Button */}
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2.5 border-2 border-black p-2.5 bg-white/90 text-black hover:bg-black hover:text-white transition-all duration-200 cursor-pointer active:scale-95 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 group"
                >
                  <Mail className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />
                  <span className="truncate">{profile.email}</span>
                </a>

                {/* Phone Button */}
                <a
                  href={`tel:${profile.phone}`}
                  className="flex items-center gap-2.5 border-2 border-black p-2.5 bg-white/90 text-black hover:bg-black hover:text-white transition-all duration-200 cursor-pointer active:scale-95 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 group"
                >
                  <Phone className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />
                  <span>+91 {profile.phone}</span>
                </a>

                {/* X / Twitter Profile Button */}
                {profile.twitter && (
                  <a
                    href={`https://${profile.twitter}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2.5 border-2 border-black p-2.5 bg-white/90 text-black hover:bg-black hover:text-white transition-all duration-200 cursor-pointer active:scale-95 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 sm:col-span-2 group font-bold"
                  >
                    <svg className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    <span>X Profile</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ================= EDUCATION ================= */}
        <section id="education" className="order-2 p-8 md:p-10 border-b-4 border-black bg-white/40 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-black pb-6">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase opacity-50">
                Academic Background
              </span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none">
                EDUCATION
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {profile.education.map((education, idx) => (
              <div key={idx} className="border border-black p-6 bg-white/80 hover:bg-black hover:text-white transition-all duration-300 shadow-sm group">
                <div className="flex justify-between items-start gap-4 border-b border-black/10 group-hover:border-white/20 pb-3">
                  <span className="text-[10px] font-mono font-bold opacity-40">[{idx < 9 ? `0${idx + 1}` : idx + 1}]</span>
                  <span className="text-[10px] font-mono font-bold uppercase text-right">{education.duration}</span>
                </div>
                <h3 className="mt-4 text-lg font-black uppercase tracking-tight">{education.institution}</h3>
                <p className="mt-1 text-sm font-bold">{education.degree}</p>
                <p className="mt-3 text-xs font-mono opacity-70">{education.location}</p>
                {education.details && <p className="mt-2 text-xs font-mono opacity-70">{education.details}</p>}
              </div>
            ))}
          </div>
        </section>

        {/* ================= TECH STACK LAYOUT SECTION ================= */}
        <section id="tech-stack" className="order-3 p-8 md:p-10 border-b-4 border-black bg-white/40 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-black pb-6">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase opacity-50">
                Architectural Layers
              </span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none">
                SKILLS
              </h2>
            </div>
            <p className="text-xs max-w-sm leading-relaxed opacity-70 uppercase font-mono font-semibold">
              Programming languages, systems and concurrency, frameworks, AI and ML, cloud and DevOps, and computer science fundamentals.
            </p>
          </div>

          {/* Categorized Tech Stack Grid precisely ordered with icons */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {profile.skills.map((category, idx) => (
              <div
                key={idx}
                className="border border-black p-6 bg-white/80 group hover:bg-black hover:text-white transition-all duration-300 flex flex-col justify-between min-h-[240px] shadow-sm hover:shadow-md"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start border-b border-black group-hover:border-white pb-3 transition-colors">
                    <span className="text-[10px] font-mono font-bold opacity-65 group-hover:text-white">
                      [{idx < 9 ? `0${idx + 1}` : idx + 1}]
                    </span>
                    <div className="flex items-center gap-2 bg-black/5 group-hover:bg-white/10 p-1 rounded-md transition-colors">
                      {getCategoryIcon(category.categoryName)}
                    </div>
                  </div>

                  <h3 className="text-xl font-black tracking-tight uppercase group-hover:text-white flex items-center gap-2">
                    {category.categoryName}
                  </h3>
                </div>

                <div className="mt-6">
                  <ul className="grid grid-cols-2 gap-2">
                    {category.skills.map((skill, sIdx) => (
                      <li key={sIdx} className="flex items-center gap-2 text-[11px] font-mono font-bold border border-black/5 group-hover:border-white/10 bg-black/5 group-hover:bg-white/5 p-2 rounded transition-all">
                        <div className="flex items-center justify-center w-5 h-5 bg-white border border-black/10 rounded group-hover:border-white/20 shrink-0 shadow-sm text-black">
                          {SKILL_LOGOS[skill.toLowerCase()] ? (
                            <img
                              src={`/logos/${encodeURIComponent(SKILL_LOGOS[skill.toLowerCase()])}`}
                              alt={`${skill} logo`}
                              className="w-4 h-4 object-contain"
                            />
                          ) : renderSkillLogo(skill)}
                        </div>
                        <span className="truncate">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= EXPERIENCE TIMELINE SECTION ================= */}
        <section id="experience" className="order-4 border-b-4 border-black bg-white/40">
          <div className="grid grid-cols-1 lg:grid-cols-12">

            {/* Left Header Sidebar */}
            <div className="lg:col-span-4 p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-black flex flex-col justify-between bg-white/20">
              <div className="space-y-4">
                <div className="inline-block border border-black px-3 py-1 text-[10px] font-bold tracking-widest uppercase">
                  Service Records
                </div>
                <h2 className="text-4xl lg:text-5xl font-black tracking-tighter uppercase leading-[0.9]">
                  PROFESSIONAL<br />EXPERIENCE
                </h2>
                <p className="text-sm opacity-75 max-w-xs leading-relaxed">
                  Backend Developer at ARMB, AI Engineer at Promantus Inc, and FullStack Developer at Careerschool IT Solutions.
                </p>
              </div>

              <div className="hidden lg:block pt-12">
                <div className="w-full aspect-square border border-black/20 flex items-center justify-center relative overflow-hidden bg-white/50 backdrop-blur-md">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:16px_16px] opacity-10" />
                  <Briefcase className="w-12 h-12 text-black/60 z-10" />
                </div>
              </div>
            </div>

            {/* Right Timeline List */}
            <div className="lg:col-span-8 flex flex-col divide-y divide-black bg-white/50">
              {profile.experience.map((exp, idx) => (
                <div key={idx} className="p-8 md:p-10 group hover:bg-black hover:text-white transition-all duration-300">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-black/10 group-hover:border-white/20 pb-4 transition-colors">
                    <div>
                      <h3 className="text-2xl font-black uppercase tracking-tight group-hover:text-white">
                        {exp.link ? (
                          <a href={exp.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                            {exp.company}
                          </a>
                        ) : exp.company}
                      </h3>
                      <p className="text-xs font-mono uppercase tracking-widest opacity-60 group-hover:text-gray-300 font-bold">
                        {exp.role} &mdash; {exp.location}
                      </p>
                    </div>
                    <span className="text-xs font-mono font-bold bg-black text-white group-hover:bg-white group-hover:text-black border border-black px-3 py-1 uppercase shrink-0 transition-colors">
                      {exp.duration}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-4">
                    {exp.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-3 text-xs md:text-sm leading-relaxed font-medium">
                        <span className="font-mono text-black group-hover:text-white opacity-40 shrink-0 select-none">
                          &bull;
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ================= PROJECTS GRID SECTION ================= */}
        <section id="projects" className="order-5 p-8 md:p-10 border-b-4 border-black bg-white/40 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-black pb-6">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase opacity-50">
                Production Artifacts
              </span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none">
                PROJECTS
              </h2>
            </div>
            <p className="text-xs max-w-sm leading-relaxed opacity-70 uppercase font-mono font-semibold">
              DevSync and CHAR.A.I.
            </p>
          </div>

          {/* High-fidelity full columns projects */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {profile.projects.map((project, idx) => (
              <div
                key={idx}
                className="border-4 border-black p-8 bg-white/90 backdrop-blur-md flex flex-col justify-between group hover:bg-black hover:text-white transition-colors duration-300 min-h-[440px]"
              >
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <span className="text-[10px] font-mono font-bold uppercase border border-black group-hover:border-white px-2 py-0.5 bg-black text-white group-hover:bg-white group-hover:text-black transition-colors">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono opacity-50 font-bold">
                      [{idx < 9 ? `0${idx + 1}` : idx + 1}]
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-3xl font-black tracking-tight uppercase group-hover:text-white">
                        {project.title}
                      </h3>
                      {project.link && (
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} link`}
                          className="p-1.5 border-2 border-black group-hover:border-white bg-white text-black group-hover:bg-black group-hover:text-white transition-all hover:scale-110 active:scale-95 cursor-pointer shadow-sm shrink-0"
                          title={project.linkLabel ?? "Open project link"}
                        >
                          {project.linkLabel ? <ExternalLink className="w-4 h-4" /> : <Github className="w-4 h-4" />}
                        </a>
                      )}
                    </div>
                    <p className="text-xs font-mono uppercase tracking-widest font-black opacity-75 group-hover:text-gray-300">
                      {project.tagline}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-black/10 group-hover:border-white/20">
                    {project.description.map((bullet, bIdx) => (
                      <p key={bIdx} className="text-xs md:text-sm leading-relaxed opacity-85 group-hover:opacity-95 font-medium">
                        &bull; {bullet}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-black/10 group-hover:border-white/20 flex flex-col gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="text-[9px] font-mono font-bold uppercase border border-black group-hover:border-white px-2 py-0.5 bg-white text-black group-hover:bg-black group-hover:text-white transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {project.link && (
                    <div className="pt-2">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 border-2 border-black group-hover:border-white px-4 py-2 text-xs font-mono font-black uppercase bg-black text-white group-hover:bg-white group-hover:text-black transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] group-hover:shadow-[2px_2px_0px_0px_rgba(255,255,255,1)] active:scale-95 cursor-pointer"
                      >
                        {project.linkLabel ? <ExternalLink className="w-3.5 h-3.5" /> : <Github className="w-3.5 h-3.5" />}
                        <span>{project.linkLabel ?? "View Repository / README"}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= PROFESSIONAL CERTIFICATIONS ================= */}
        <section id="certifications" className="order-6 p-8 md:p-10 border-b-4 border-black bg-white/40 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-black pb-6">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase opacity-50">
                Certificates
              </span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none">
                CERTIFICATES
              </h2>
            </div>
            <p className="text-xs max-w-sm leading-relaxed opacity-70 uppercase font-mono font-semibold">
              Certified skills across app development, AI architecture, cloud services, and security operations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {profile.certificates.map((cert, idx) => (
              <div
                key={idx}
                className="border border-black p-5 bg-white/80 hover:bg-black hover:text-white transition-all duration-300 flex flex-col justify-between min-h-[140px] shadow-sm group"
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="space-y-2">
                    <span className="text-[10px] font-mono font-bold opacity-40">[{idx < 9 ? `0${idx + 1}` : idx + 1}]</span>
                    <h3 className="text-sm font-black uppercase tracking-tight">
                      {cert.link ? (
                        <a href={cert.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                          {cert.name}
                        </a>
                      ) : cert.name}
                    </h3>
                  </div>
                  <span className="text-[9px] font-mono font-black uppercase border border-black bg-black text-white px-2 py-0.5 group-hover:bg-white group-hover:text-black transition-colors shrink-0">
                    {cert.issuer}
                  </span>
                </div>
                {cert.details && (
                  <p className="mt-3 text-xs leading-relaxed opacity-75">{cert.details}</p>
                )}
                <div className="mt-4 flex items-center justify-between text-[10px] font-mono opacity-50 font-bold border-t border-black/10 pt-3 group-hover:border-white/20">
                  <span>VERIFIED ID STATUS</span>
                  <span className="text-emerald-600 font-extrabold">ACTIVE</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================= GALLERY & EVENT ARCHIVES SECTION ================= */}
        <section id="gallery" className="order-9 p-8 md:p-10 border-b-4 border-black bg-white/40 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-black pb-6">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase opacity-50">
                Visual Documentation
              </span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none">
                GALLERY & MOMENTS
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-2 border-2 border-black px-3 py-1.5 text-xs font-mono font-bold uppercase bg-black text-white shadow-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                2s Auto-Slide
              </span>
            </div>
          </div>

          {/* Adaptive Dynamic Canvas Slideshow (Sizes dynamically based on image) */}
          <div
            className="flex flex-col items-center justify-center space-y-4"
            onMouseEnter={() => setIsGalleryPaused(true)}
            onMouseLeave={() => setIsGalleryPaused(false)}
          >
            <div className="relative border-4 border-black bg-black/95 p-2 md:p-3 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] rounded-xs w-full max-w-4xl mx-auto flex flex-col items-center justify-center transition-all duration-300">

              {/* Photo Image Display - Natural dynamic sizing */}
              <div className="relative w-full flex items-center justify-center min-h-[300px] max-h-[600px] overflow-hidden rounded-xs bg-neutral-900">
                <img
                  key={gallerySlide}
                  src={encodeURI(GALLERY_PHOTOS[gallerySlide].src)}
                  alt={GALLERY_PHOTOS[gallerySlide].title}
                  className="max-h-[540px] w-auto max-w-full object-contain transition-all duration-500 select-none cursor-pointer"
                  onClick={() => setLightboxIndex(gallerySlide)}
                  loading="lazy"
                />

                {/* Navigation Arrows */}
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label="Previous Photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 md:p-3 border-2 border-black bg-white/95 text-black hover:bg-black hover:text-white transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:scale-90 cursor-pointer rounded-xs z-20"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label="Next Photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 md:p-3 border-2 border-black bg-white/95 text-black hover:bg-black hover:text-white transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] active:scale-90 cursor-pointer rounded-xs z-20"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Top Badges */}
                <div className="absolute top-3 left-3 right-3 flex justify-between items-center pointer-events-none z-10">
                  <span className="pointer-events-auto border-2 border-black px-2.5 py-1 text-[10px] font-mono font-black uppercase bg-black text-white shadow-sm">
                    {GALLERY_PHOTOS[gallerySlide].category}
                  </span>
                  <span className="pointer-events-auto border-2 border-black px-2.5 py-1 text-[10px] font-mono font-black bg-white text-black shadow-sm">
                    [ {gallerySlide + 1 < 10 ? `0${gallerySlide + 1}` : gallerySlide + 1} / 0{GALLERY_PHOTOS.length} ]
                  </span>
                </div>
              </div>

              {/* Bottom Caption Bar */}
              <div className="w-full bg-black text-white pt-3 pb-1 px-2 md:px-3 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                <div>
                  <h3 className="text-sm md:text-base font-black uppercase tracking-tight">
                    {GALLERY_PHOTOS[gallerySlide].title}
                  </h3>
                  <p className="text-xs font-mono opacity-80 mt-0.5">
                    {GALLERY_PHOTOS[gallerySlide].caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(gallerySlide)}
                  className="inline-flex items-center gap-1.5 border-2 border-white/60 bg-white/10 hover:bg-white hover:text-black px-3.5 py-1.5 text-xs font-mono font-bold uppercase transition-all duration-200 cursor-pointer active:scale-95 shrink-0"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Full View</span>
                </button>
              </div>

            </div>
          </div>
        </section>

        {/* ================= HONORS & ACHIEVEMENTS SECTION ================= */}
        <section id="distinctions" className="order-7 p-8 md:p-10 border-b-4 border-black bg-white/40 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-black pb-6">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase opacity-50">
                Achievements
              </span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none">
                ACHIEVEMENTS
              </h2>
            </div>
            <p className="text-xs max-w-sm leading-relaxed opacity-70 uppercase font-mono font-semibold">
              Awards, hackathon results, and competitive programming milestones.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {profile.achievements.map((ach, idx) => (
              <div key={idx} className="border border-black p-6 bg-white/80 hover:bg-black hover:text-white transition-all duration-300 flex flex-col justify-between min-h-[180px]">
                <div className="space-y-3">
                  <div className="flex justify-between items-center border-b border-black/10 pb-2">
                    <Trophy className="w-4 h-4 text-black group-hover:text-white" />
                    {ach.date && (
                      <span className="text-[10px] font-mono font-bold opacity-60 uppercase">
                        {ach.date}
                      </span>
                    )}
                  </div>
                  <h4 className="text-sm font-black uppercase tracking-tight leading-tight">
                    {ach.link ? (
                      <a href={ach.link} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        {ach.title}
                      </a>
                    ) : ach.title}
                  </h4>
                  <p className="text-xs leading-relaxed opacity-75">
                    {ach.details}
                  </p>
                </div>
                <div className="text-[10px] font-mono opacity-30 mt-4 uppercase">
                  Verified Event [{idx + 1}]
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="volunteering" className="order-8 p-8 md:p-10 border-b-4 border-black bg-white/40 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-black pb-6">
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold tracking-widest uppercase opacity-50">
                Community
              </span>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter uppercase leading-none">
                VOLUNTEERING
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {profile.volunteering.map((item, idx) => (
              <div key={idx} className="border border-black p-6 bg-white/80 hover:bg-black hover:text-white transition-all duration-300 shadow-sm">
                <h3 className="text-lg font-black uppercase tracking-tight">{item.organization}</h3>
                <p className="mt-2 text-xs font-mono font-bold uppercase opacity-60">{item.role}</p>
                <p className="mt-4 text-sm leading-relaxed opacity-80">{item.details}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ================= CAL.COM MEETING SCHEDULER SECTION ================= */}
        <section id="booking" className="order-10 grid grid-cols-1 lg:grid-cols-12 border-b border-black bg-white/45 backdrop-blur-md">
          {/* Info Side with streamlined layout */}
          <div className="lg:col-span-5 p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-black flex flex-col justify-between bg-white/30">
            <div className="space-y-6">
              <div className="inline-block border border-black px-3 py-1 text-[10px] font-bold tracking-widest uppercase bg-white">
                MEETING ENGINE
              </div>
              <h2 className="text-4xl lg:text-5xl font-black tracking-tighter uppercase leading-[0.95]">
                BOOK A<br />SESSION INSTANTLY
              </h2>
              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <a
                  href={profile.calComUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border-2 border-black px-5 py-2.5 font-mono text-xs font-black uppercase bg-black text-white hover:bg-white hover:text-black transition-all duration-200 shadow-[3px_3px_0px_rgba(0,0,0,1)] hover:shadow-none active:scale-95 cursor-pointer hover:translate-x-0.5 hover:translate-y-0.5"
                >
                  Open External Terminal <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center justify-center gap-2 border-2 border-black px-5 py-2.5 font-mono text-xs font-black uppercase bg-white text-black hover:bg-black hover:text-white transition-all duration-200 shadow-[3px_3px_0px_rgba(0,0,0,1)] hover:shadow-none active:scale-95 cursor-pointer hover:translate-x-0.5 hover:translate-y-0.5"
                >
                  Navigate to Summary &uarr;
                </a>
              </div>
            </div>

            <div className="pt-12 text-[10px] font-mono opacity-30 uppercase tracking-widest">
              Cal.com Scheduling Terminal
            </div>
          </div>

          {/* Interactive Scheduler Embed */}
          <div className="lg:col-span-7 p-4 bg-white/50 flex items-center justify-center min-h-[550px]">
            <div className="w-full h-full border-4 border-black p-2 bg-white/95">
              <iframe
                src={`${profile.calComUrl}?embed=true`}
                className="w-full h-[520px] bg-white"
                title="Cal.com Booking Widget"
                style={{ border: "none" }}
              />
            </div>
          </div>
        </section>

        {/* ================= FOOTER ================= */}
        <footer className="order-11 flex flex-col md:flex-row items-start md:items-center justify-between p-8 md:p-10 min-h-[6rem] gap-6 bg-white/40 border-t-4 border-black">
          <div className="text-[10px] font-bold tracking-[0.2em] uppercase">
            Available for collaboration &mdash; {profile.email} &bull; +91 {profile.phone}
          </div>
          <div className="flex items-center gap-8">
            <div className="flex gap-2">
              <div className="w-3.5 h-3.5 rounded-full border-2 border-black bg-black transition-transform hover:scale-110" />
              <div className="w-3.5 h-3.5 rounded-full border-2 border-black transition-transform hover:scale-110" />
              <div className="w-3.5 h-3.5 rounded-full border-2 border-black transition-transform hover:scale-110" />
            </div>
            <div className="text-[10px] font-mono opacity-60 font-bold">
              13.0827&deg; N, 80.2707&deg; E
            </div>
          </div>
        </footer>

      </div>

      {/* ================= FULLSCREEN LIGHTBOX MODAL ================= */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col items-center justify-between p-4 md:p-8 select-none"
          onClick={() => setLightboxIndex(null)}
        >
          {/* Modal Header */}
          <div
            className="w-full max-w-6xl flex justify-between items-center border-b-2 border-white/20 pb-4 text-white z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="border border-white/40 px-2 py-0.5 text-[10px] font-mono font-bold uppercase bg-white/10">
                {GALLERY_PHOTOS[lightboxIndex].category}
              </span>
              <span className="text-xs font-mono opacity-70">
                [ {lightboxIndex + 1 < 10 ? `0${lightboxIndex + 1}` : lightboxIndex + 1} / 0{GALLERY_PHOTOS.length} ]
              </span>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close Lightbox"
              className="p-2 border-2 border-white bg-white text-black hover:bg-transparent hover:text-white transition-all cursor-pointer active:scale-90"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Image Display Stage */}
          <div
            className="relative w-full max-w-6xl flex-1 flex items-center justify-center my-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={encodeURI(GALLERY_PHOTOS[lightboxIndex].src)}
              alt={GALLERY_PHOTOS[lightboxIndex].title}
              className="max-w-full max-h-[75vh] object-contain border-4 border-white/10 shadow-2xl"
            />

            {/* Prev / Next Modal Buttons */}
            <button
              type="button"
              onClick={prevLightbox}
              aria-label="Previous"
              className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 p-3 border-2 border-white bg-black/80 text-white hover:bg-white hover:text-black transition-all active:scale-90 cursor-pointer shadow-lg"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              type="button"
              onClick={nextLightbox}
              aria-label="Next"
              className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 p-3 border-2 border-white bg-black/80 text-white hover:bg-white hover:text-black transition-all active:scale-90 cursor-pointer shadow-lg"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Modal Caption Footer */}
          <div
            className="w-full max-w-6xl border-t-2 border-white/20 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center text-white gap-2 z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="text-base md:text-lg font-black uppercase">
                {GALLERY_PHOTOS[lightboxIndex].title}
              </h3>
              <p className="text-xs font-mono opacity-70">
                {GALLERY_PHOTOS[lightboxIndex].caption}
              </p>
            </div>
            <div className="text-[10px] font-mono opacity-50 uppercase tracking-widest">
              Press ESC or Click Outside to Close &bull; Use Arrow Keys &larr; &rarr;
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
