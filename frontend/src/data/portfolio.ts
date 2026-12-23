export const LINKEDIN_PROFILE_URL =
  "https://www.linkedin.com/in/sukriti-sonam-pattnaik";

export const GITHUB_PROFILE_URL = "https://github.com/sukrit-i";

export const CONTACT_EMAIL = "sukritisonampattnaik@gmail.com";

export interface Profile {
  name: string;
  brand: string;
  headline: string;
  roleTag: string;
  intro: string;
  summary: string;
  about: [string, string];
  email: string;
  github: string;
  linkedin: string;
  education: {
    degree: string;
    institution: string;
    period: string;
  };
}

export interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  repoUrl: string;
  contribution?: string;
  stack: string[];
  overview: string;
  cardSummary: string;
  cardHighlights: string[];
  highlights: string[];
}

export interface ExperienceTrack {
  title: string;
  kind: "production" | "enterprise" | "labs" | "internship";
  points: string[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period?: string;
  kind: "production" | "enterprise" | "labs" | "internship";
  summary: string;
  points?: string[];
  tracks?: ExperienceTrack[];
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface PortfolioData {
  profile: Profile;
  caseStudies: CaseStudy[];
  experience: ExperienceItem[];
  skills: SkillGroup[];
}

export const portfolio: PortfolioData = {
  profile: {
    name: "Sukriti Sonam Pattnaik",
    brand: "sukriti.dev",
    headline:
      "Software Engineer — Backend Systems, Data Engineering & Applied AI",
    roleTag: "Software Engineer",
    intro:
      "Computer Science graduate (B.Tech, Lovely Professional University, 2022–2026) building reliable backend services, structured data pipelines, and web applications. Experienced across Node.js/TypeScript APIs, SQL data warehousing, cloud identity fundamentals (Azure / Entra ID), and production product delivery.",
    summary:
      "Computer Science graduate (B.Tech, Lovely Professional University, 2022–2026) building reliable backend services, structured data pipelines, and web applications. Experienced across Node.js/TypeScript APIs, SQL data warehousing, cloud identity fundamentals (Azure / Entra ID), and production product delivery.",
    about: [
      "Computer Science graduate (B.Tech, Lovely Professional University, 2022–2026) building reliable backend services, structured data pipelines, and web applications.",
      "Experienced across Node.js/TypeScript APIs, SQL data warehousing, cloud identity fundamentals (Azure / Entra ID), and production product delivery.",
    ],
    email: CONTACT_EMAIL,
    github: GITHUB_PROFILE_URL,
    linkedin: LINKEDIN_PROFILE_URL,
    education: {
      degree: "B.Tech, Computer Science",
      institution: "Lovely Professional University",
      period: "2022–2026",
    },
  },
  caseStudies: [
    {
      slug: "webhook-delivery-engine",
      title: "Fault-Tolerant Webhook Delivery & Event Engine",
      category: "Backend Systems",
      repoUrl: "https://github.com/sukrit-i/webhook-delivery-engine",
      stack: [
        "Node.js",
        "TypeScript",
        "Express",
        "BullMQ",
        "Redis",
        "PostgreSQL",
        "Zod",
        "Vitest",
        "Docker Compose",
      ],
      overview:
        "A Node.js and TypeScript webhook delivery engine that accepts events asynchronously, enforces idempotency in PostgreSQL, signs payloads, and retries failed deliveries into a replayable dead-letter queue.",
      cardSummary:
        "A Node.js and TypeScript webhook delivery engine that accepts events asynchronously and enforces idempotency in PostgreSQL. Failed deliveries retry with exponential backoff into a replayable dead-letter queue, with HMAC-SHA256 payload signing.",
      cardHighlights: [
        "202 Accepted async decoupling",
        "DB-enforced idempotency (23505 unique violation → 200 { deduplicated: true })",
        "HMAC-SHA256 payload signing (X-Webhook-Signature)",
        "Replayable FAILED_DLQ (GET /dlq, POST /dlq/:id/replay)",
      ],
      highlights: [
        "202 Accepted async decoupling",
        "DB-enforced idempotency (23505 unique violation → 200 { deduplicated: true })",
        "HMAC-SHA256 payload signing (X-Webhook-Signature)",
        "AbortSignal.timeout(5000)",
        "Exponential backoff (2s → 4s → 8s, 4 attempts)",
        "Replayable FAILED_DLQ (GET /dlq, POST /dlq/:id/replay)",
        "6 Vitest unit tests",
        "5-scenario demo script (npm run demo)",
      ],
    },
    {
      slug: "ecommerce-data-pipeline",
      title: "E-Commerce Analytics Data Engineering Pipeline",
      category: "Data Engineering",
      repoUrl: "https://github.com/sukrit-i/Data-Pipeline",
      stack: ["Python", "Pandas", "SQL Server (EcommerceDW)", "T-SQL", "Power BI"],
      overview:
        "A modular Python ETL pipeline that stages e-commerce sales into SQL Server EcommerceDW, loads a star schema idempotently, and supports verified repeat-customer analysis.",
      cardSummary:
        "A modular Python ETL pipeline that stages e-commerce sales into SQL Server EcommerceDW and loads a star schema idempotently. Re-runs keep 113,425 warehouse rows, with a verified 3.12% repeat customer rate.",
      cardHighlights: [
        "Modular ETL (extract → transform → validate → load_sql)",
        "Staging tables: ecommerce_sales 113,425 × 29, payment_summary 99,440 × 3, 0 null keys, 0 duplicates",
        "Idempotent MERGE / INSERT ... WHERE NOT EXISTS star schema loads (re-run keeps 113,425 rows)",
        "Verified 3.12% repeat customer rate (2,997 of 96,096 unique customers)",
      ],
      highlights: [
        "Modular ETL (extract → transform → validate → load_sql)",
        "Staging-to-warehouse separation (staging.ecommerce_sales 113,425 rows × 29 cols, staging.payment_summary 99,440 rows × 3 cols, 0 null keys, 0 duplicates)",
        "dw.dim_customers keyed on customer_unique_id",
        "Idempotent MERGE / INSERT ... WHERE NOT EXISTS star schema loads (re-run keeps 113,425 rows)",
        "Verified 3.12% repeat customer rate (2,997 of 96,096 unique customers)",
      ],
    },
    {
      slug: "indiecare-platform",
      title: "IndieCare Platform (Avexora AI)",
      category: "Team product contribution",
      repoUrl: "https://github.com/sukrit-i/indiecare-website",
      contribution: "Team product contribution",
      stack: ["Web Frontend", "Cloudflare Workers", "Cloudflare D1/KV"],
      overview:
        "Team product contribution on the IndieCare website: homepage, navigation, and core website pages on feature/v2-fullstack-platform, plus Cloudflare go-live coordination and end-to-end testing support.",
      cardSummary:
        "Team product contribution on the IndieCare website: homepage, navigation, and core website pages on feature/v2-fullstack-platform. Scope also included Cloudflare go-live coordination and end-to-end testing support.",
      cardHighlights: [
        "Homepage, navigation, and core website pages on feature/v2-fullstack-platform",
        "Cloudflare go-live coordination",
        "End-to-end testing support",
      ],
      highlights: [
        "Homepage, navigation, and core website pages on feature/v2-fullstack-platform",
        "Cloudflare go-live coordination",
        "End-to-end testing support",
      ],
    },
  ],
  experience: [
    {
      id: "avexora-ai",
      organization: "Avexora AI Pvt. Ltd.",
      role: "Software & Product Engineering Contributor",
      kind: "production",
      summary:
        "IndieCare web implementation and Cloudflare go-live, with additional work across AI workflow research, HRM testing, and technical hiring coordination.",
      points: [
        "IndieCare web implementation and Cloudflare go-live",
        "AI workflow/automation research including Gotenberg API, transcription/MOM, and Excel automation",
        "HRM role/workflow testing and technical hiring coordination",
      ],
    },
    {
      id: "cloud-identity-internship",
      organization: "Cloud / Identity Collaboration Internship",
      role: "Cloud / Identity Collaboration Intern",
      period: "Jan 2026 – Jun 2026",
      kind: "internship",
      summary:
        "Enterprise project assistance on pharmaceutical identity data, kept separate from hands-on Azure identity labs and protocol research.",
      tracks: [
        {
          title: "Enterprise Project Assistance",
          kind: "enterprise",
          points: ["Pharmaceutical on-prem/Azure duplicate-user resolution"],
        },
        {
          title: "Hands-On Labs & Research",
          kind: "labs",
          points: [
            "Azure IAM",
            "Microsoft Entra ID IdP",
            "OAuth 2.0, OIDC, and SAML labs",
            "App registration",
            "SCIM research",
          ],
        },
      ],
    },
    {
      id: "prov-international",
      organization: "ProV International",
      role: "AI / NLP Intern",
      period: "Jun 2024 – Jul 2024",
      kind: "internship",
      summary:
        "Python AI chatbot/virtual assistant prototype using NLP text processing, TF-IDF, entity extraction, REST API integration, and fallback handling.",
      points: [
        "Python AI chatbot/virtual assistant prototype",
        "NLP text processing, TF-IDF, and entity extraction",
        "REST API integration and fallback handling",
      ],
    },
  ],
  skills: [
    {
      id: "backend-systems",
      title: "Backend & Systems",
      items: [
        "Node.js",
        "Express",
        "TypeScript",
        "JavaScript",
        "Python",
        "REST APIs",
        "PostgreSQL",
        "BullMQ",
        "Redis",
        "Docker Compose",
        "Git",
      ],
    },
    {
      id: "data-engineering",
      title: "Data Engineering & Analytics",
      items: [
        "SQL Server (T-SQL)",
        "Star Schema Modeling",
        "Pandas",
        "ETL Pipelines",
        "Data Validation",
        "Power BI",
        "MySQL",
        "Excel",
      ],
    },
    {
      id: "frontend-web",
      title: "Frontend & Web",
      items: ["React", "Vite", "Tailwind CSS", "HTML/CSS"],
    },
    {
      id: "cloud-identity-ai",
      title: "Cloud, Identity & Applied AI",
      items: [
        "Microsoft Azure",
        "Entra ID",
        "OAuth 2.0 / OIDC",
        "SAML",
        "SCIM",
        "Cloudflare Workers",
        "NLP / TF-IDF",
        "LLM API Integration",
        "RAG Concepts",
      ],
    },
  ],
};

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return portfolio.caseStudies.find((study) => study.slug === slug);
}

export const VISIBLE_STACK_LIMIT = 6;
