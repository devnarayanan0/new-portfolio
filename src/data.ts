import { UserProfile } from "./types";

export const PRESETS: Record<string, UserProfile> = {
  developer: {
    name: "Dev Narayanan M",
    role: "Backend and AI Engineer",
    tagline: "Developing innovative solutions with a passion for exploration.",
    bio: "Backend and AI Engineer driven by cost-effective decision-making and optimized architecture, designing systems that balance performance, scalability, and cloud spend from day one.",
    email: "devnarayananmp@outlook.com",
    phone: "7200176502",
    portfolioUrl: "https://devnarayanan0.vercel.app",
    github: "github.com/devnarayanan0",
    linkedin: "linkedin.com/in/devnarayanan0",
    leetcode: "leetcode.com/u/devnarayanan0",
    twitter: "x.com/idevash_",
    calComUrl: "https://cal.com/devnarayanan0",
    education: [
      {
        institution: "Chennai Institute Of Technology",
        degree: "B.Tech in Information Technology",
        duration: "09/2024 – 09/2028",
        location: "Chennai, IN",
        details: "Cumulative GPA: 8.4 / 10"
      },
      {
        institution: "IIT Mandi",
        degree: "Minor in CSE & Advanced Technology",
        duration: "01/2025 – 01/2026",
        location: "Mandi, IN"
      }
    ],
    experience: [
      {
        company: "ARMB",
        role: "Backend Developer",
        duration: "04/2026 – Present",
        location: "Remote",
        link: "https://lnkd.in/p/gJV5YHBh",
        bullets: [
          "Architected and developed SkipIt, a service-based marketplace platform connecting Requesters and Service Providers, with profile management, address services, and request-lifecycle modules that streamlined booking operations by 35%.",
          "Engineered 20+ RESTful APIs using Java, Spring Boot, PostgreSQL, and JWT authentication while designing normalized database schemas and role-based access controls, improving API performance by 30% and accelerating feature delivery by 25% through reusable service-layer architecture, DTO-driven design, and clean separation of concerns."
        ]
      },
      {
        company: "Promantus Inc",
        role: "AI Engineer",
        duration: "04/2026 – 06/2026",
        location: "IITMRP",
        bullets: [
          "Built GenAI applications leveraging LLMs, multi-agent orchestration, and RAG (Retrieval-Augmented Generation) with LangChain and VectorDB integrations, improving response accuracy and relevance across multi-turn conversations.",
          "Optimized AI pipelines for embedding generation, vector retrieval, and model inference through prompt engineering and caching strategies, reducing processing time by 25% while improving scalability and reliability under production load."
        ]
      },
      {
        company: "Careerschool IT Solutions",
        role: "FullStack Developer",
        duration: "11/2025 – 12/2025",
        location: "Chennai",
        bullets: [
          "Implemented a full-stack school website using Express.js and PostgreSQL, designing RESTful APIs and relational schemas for admissions that let the institution accept, track, and manage applications online through a single, centralized platform."
        ]
      }
    ],
    skills: [
      {
        categoryName: "Programming Languages",
        skills: ["Java", "C", "C++", "Python", "JavaScript"]
      },
      {
        categoryName: "Systems & Concurrency",
        skills: ["Distributed Systems", "Multithreading", "Concurrency", "System Design"]
      },
      {
        categoryName: "Frameworks & Technologies",
        skills: ["Spring Boot", "Microservices", "REST APIs", "Express.js", "FastAPI", "PostgreSQL"]
      },
      {
        categoryName: "AI Engineering & ML",
        skills: ["LLMs", "Multi-Agent Systems", "MCP", "Pandas", "NumPy", "Deep Learning"]
      },
      {
        categoryName: "Cloud & DevOps",
        skills: ["Azure", "AWS", "Docker", "Jenkins", "GitHub Actions"]
      },
      {
        categoryName: "CS Fundamentals",
        skills: ["Data Structures", "Computer Networks", "Operating Systems", "DBMS", "OOPs"]
      }
    ],
    projects: [
      {
        title: "DevSync",
        category: "Backend Engine",
        tagline: "Spring Boot | React | Electron | PostgreSQL | Google Drive API | AWS S3",
        link: "https://devsync-landing.vercel.app/",
        linkLabel: "Visit Project Website",
        description: [
          "Architected a multi-cloud file synchronization platform integrating AWS S3 and Google Drive APIs, enabling bi-directional synchronization, folder mapping, and version tracking for 10,000+ files across distributed cloud and local environments.",
          "Developed a Spring Boot synchronization engine with PostgreSQL-backed state management, background workers, and scheduled sync jobs, reducing manual file operations by 80% while maintaining 99.9% reliability."
        ],
        tags: ["Spring Boot", "React", "Electron", "PostgreSQL", "Google Drive API", "AWS S3"],
        color: "#000000"
      },
      {
        title: "CHAR.A.I",
        category: "AI Engineering",
        tagline: "FastAPI | RAG | WhatsApp Cloud API | Meta LLM | Pinecone | PostgreSQL",
        link: "https://github.com/devnarayanan0/CHAR.A.I/blob/main/README.md",
        description: [
          "Architected and deployed a cloud-native Retrieval-Augmented Generation (RAG) platform on Azure App Services, integrating Meta Llama, Pinecone Vector DB, and Sentence Transformers to process and retrieve knowledge from 5,000+ document chunks with sub-second semantic search latency, enabling grounded and context-aware answers.",
          "Built an event-driven FastAPI backend with WhatsApp Cloud API, PostgreSQL, Azure Monitor, and Application Insights, enabling real-time AI document assistance and orchestration of 1,000+ user queries with +35% response relevance."
        ],
        tags: ["FastAPI", "RAG", "WhatsApp Cloud API", "Meta LLM", "Pinecone", "PostgreSQL"],
        color: "#000000"
      }
    ],
    certificates: [
      {
        name: "Azure Developer Associate (AZ-204)",
        issuer: "Microsoft",
        link: "https://learn.microsoft.com/api/credentials/share/en-gb/devnarayanan0/630CFBABC4C61C9F?sharingId=822E3AFDD9559FD0",
        details: "App development, deployment, storage, security, and integration"
      },
      {
        name: "Agentic AI Builder Associate",
        issuer: "Nebius",
        link: "https://www.credly.com/badges/7a81ec97-e75d-48f3-9fae-af22510c1cf9/public_url",
        details: "Agentic AI systems, LLM inference, MCP, RAG pipelines, and AI agents"
      },
      {
        name: "Claude Certified Architect (CCA)",
        issuer: "Anthropic",
        link: "https://verify.skilljar.com/c/psdund6jtece",
        details: "AI-assisted architecture, Claude integration, and AI workflows"
      },
      {
        name: "Azure Fundamentals (AZ-900)",
        issuer: "Microsoft",
        link: "https://learn.microsoft.com/api/credentials/share/en-gb/devnarayanan0/5848E0C62679DE5F?sharingId=822E3AFDD9559FD0",
        details: "Core Azure services, cloud concepts, security, pricing, and governance"
      },
      {
        name: "OCI 2025 Foundational Associate",
        issuer: "Oracle",
        link: "https://catalog-education.oracle.com/ords/certview/sharebadge?id=FC48E7D84EDDF9015222833B2599B3B865293BC12FA5B38039376DE4B35E5ADE",
        details: "Oracle Cloud Infrastructure core services, security, pricing, and support"
      },
      {
        name: "CyberOps Associate",
        issuer: "CISCO",
        link: "https://www.credly.com/badges/19c1719f-05d0-4bfa-9790-2207c9ad738d/public_url",
        details: "Security monitoring, threat detection, incident response, and SOC operations"
      }
    ],
    achievements: [
      {
        title: "Google Maps Platform Awards 2025 (1st, Sustainability)",
        details: "Built GEOSTORM, a calamity alert system.",
        link: "https://lnkd.in/p/gSKVS46s"
      },
      {
        title: "BuildFest '26 (1st out of 30 teams)",
        details: "Built a real-time product expanding customer use cases.",
        link: "https://www.linkedin.com/feed/update/urn:li:activity:7492926793075544064/"
      },
      {
        title: "Paytm Build for India AI Hackathon (Top 12)",
        details: "Selected among the top 12 at the Chennai edition, November 2026.",
        link: "https://lnkd.in/p/gTYCa8tp"
      },
      {
        title: "LeetCode (devnarayanan0)",
        details: "Solved 750+ algorithm problems, ranked Top 8% globally, peak rating 1835.",
        link: "https://leetcode.com/u/devnarayanan0"
      },
      {
        title: "MONAD Blitz (Finalist, 20/3,000+ teams)",
        details: "Built ADMON, an on-chain ad auction exchange, and reached the finals.",
        link: "https://www.linkedin.com/feed/update/urn:li:activity:7496552564876926976/"
      }
    ],
    volunteering: [
      {
        organization: "AWS Emerging Talent Community",
        role: "Member",
        details: "Engaged in cloud learning pathways and real-world AWS projects."
      }
    ]
  }
};