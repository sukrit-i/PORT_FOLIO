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

export type ArchitectureDiagramId =
  | "webhook-delivery-engine"
  | "ecommerce-data-pipeline"
  | "indiecare-platform";

export interface EngineeringDecision {
  title: string;
  detail: string;
}

export interface ReferenceTable {
  title: string;
  caption: string;
  columns: string[];
  rows: string[][];
}

export interface ScopeCallout {
  title: string;
  team: string;
  mine: string[];
}

export interface CaseStudy {
  slug: string;
  title: string;
  category: string;
  tagline: string;
  repoUrl: string;
  contribution?: string;
  stack: string[];
  overview: string;
  problem: string[];
  scopeCallout?: ScopeCallout;
  diagramId: ArchitectureDiagramId;
  decisions: EngineeringDecision[];
  reference: ReferenceTable;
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
      tagline:
        "Accept events asynchronously, enforce idempotency in PostgreSQL, sign payloads, and retry failed deliveries into a replayable dead-letter queue.",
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
      problem: [
        "Webhook producers need a fast, reliable ingest path. If the API waits on the subscriber, producer latency tracks subscriber response time, timeouts, and outages.",
        "The engine accepts POST /events, persists the event in PostgreSQL, enqueues a webhook-deliveries job on BullMQ/Redis, and returns 202 Accepted without waiting for delivery.",
        "Scope covers idempotent ingest, HMAC-SHA256 signing, bounded delivery timeouts, exponential backoff, delivery-attempt recording, and a replayable FAILED_DLQ path.",
      ],
      diagramId: "webhook-delivery-engine",
      decisions: [
        {
          title: "Async decoupling (202 Accepted)",
          detail:
            "POST /events persists the event and enqueues delivery, then returns 202 without waiting for the subscriber. Ingestion latency stays independent of subscriber response time.",
        },
        {
          title: "DB-enforced idempotency",
          detail:
            "events.idempotency_key is UNIQUE. A repeated key raises PostgreSQL unique violation 23505; the API returns the existing event with 200 and { deduplicated: true } and does not enqueue a second job.",
        },
        {
          title: "HMAC-SHA256 payload signing",
          detail:
            "The worker signs the exact JSON body with the endpoint secret and sends X-Webhook-Signature: sha256=<hex>, along with X-Webhook-Event-Id and X-Webhook-Event-Type.",
        },
        {
          title: "Bounded timeouts and exponential backoff",
          detail:
            "Each delivery uses AbortSignal.timeout(DELIVERY_TIMEOUT_MS), default 5000. Non-2xx responses, timeouts, and network errors throw so BullMQ retries with exponential backoff (2s → 4s → 8s after the first three failures when four attempts are configured).",
        },
        {
          title: "DLQ replayability",
          detail:
            "After the configured attempts are exhausted, the worker sets events.status = 'FAILED_DLQ'. GET /dlq lists those events, and POST /dlq/:id/replay resets the event to PENDING and enqueues it again.",
        },
      ],
      reference: {
        title: "API reference",
        caption:
          "Endpoints documented in the webhook-delivery-engine README. GET /endpoints is also implemented and returns the list without secrets.",
        columns: ["Method", "Path", "Success", "Other statuses"],
        rows: [
          [
            "GET",
            "/health",
            "200 when Postgres and Redis respond",
            "503 if either check fails",
          ],
          [
            "POST",
            "/endpoints",
            "201 with the created endpoint, including secret",
            "400 invalid JSON or body",
          ],
          [
            "POST",
            "/events",
            "202 { deduplicated: false, event }",
            "200 { deduplicated: true, event } on duplicate key; 400 missing Idempotency-Key or invalid body; 404 inactive or unknown endpoint",
          ],
          [
            "GET",
            "/events/:id",
            "200 { event, delivery_attempts }",
            "400 invalid UUID; 404 unknown event",
          ],
          [
            "GET",
            "/dlq",
            "200 events with status = FAILED_DLQ",
            "—",
          ],
          [
            "POST",
            "/dlq/:id/replay",
            "202 event reset to PENDING and re-enqueued",
            "400 invalid UUID; 404 unknown event; 409 event is not in the DLQ",
          ],
        ],
      },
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
      tagline:
        "Load Olist CSVs through a modular Python ETL pipeline into SQL Server EcommerceDW, then model a star schema for analytics.",
      repoUrl: "https://github.com/sukrit-i/Data-Pipeline",
      stack: ["Python", "Pandas", "SQL Server (EcommerceDW)", "T-SQL", "Power BI"],
      overview:
        "A modular Python ETL pipeline that stages e-commerce sales into SQL Server EcommerceDW, loads a star schema idempotently, and supports verified repeat-customer analysis.",
      problem: [
        "Olist order, item, customer, product, and payment CSVs need a repeatable path into a warehouse that can answer monthly revenue, category, delivery-delay, payment, and repeat-customer questions.",
        "main.py runs extract, transform, validate, and staging load. sql/01_star_schema.sql builds the dw star schema from the staging tables. sql/02_analytics.sql queries that schema. Power BI is the reporting layer.",
        "Scope covers staging-to-warehouse separation, customer identity across orders, idempotent warehouse loads, and verified data-quality checks on the processed CSVs and SQL Server tables.",
      ],
      diagramId: "ecommerce-data-pipeline",
      decisions: [
        {
          title: "Staging-to-warehouse separation",
          detail:
            "Python writes cleaned files into staging.ecommerce_sales and staging.payment_summary. The star schema is built afterward in SQL Server from those staging tables, so warehouse modeling stays independent of the CSV load.",
        },
        {
          title: "dim_customers keyed on customer_unique_id",
          detail:
            "In this extract, customer_id is unique per order. customer_unique_id identifies the same customer across orders, which is the key used for the repeat-customer query. Dimension attributes are taken from the latest order for that customer_unique_id.",
        },
        {
          title: "Idempotent warehouse loads",
          detail:
            "Dimension tables are populated with MERGE. dw.fact_order_items inserts only rows whose order_item_bk is not already present (INSERT ... WHERE NOT EXISTS). Re-running sql/01_star_schema.sql does not duplicate fact rows and keeps 113,425 rows.",
        },
        {
          title: "Environment-based database configuration",
          detail:
            "Copy .env.example to .env and set DB_SERVER, DB_NAME, DB_DRIVER, DB_USER, and DB_PASSWORD. src/load_sql.py reads those values with python-dotenv. Empty DB_USER and DB_PASSWORD use Windows Authentication (Trusted_Connection=yes).",
        },
      ],
      reference: {
        title: "Verified output & data quality",
        caption:
          "Figures checked against the processed CSVs, src/validate.py, and a SQL Server load of the staging and warehouse tables.",
        columns: ["Object", "Verified result"],
        rows: [
          [
            "staging.ecommerce_sales",
            "113,425 order-item rows × 29 columns, including 775 orders with no items. 0 null order_id / customer_id values. 0 duplicate rows.",
          ],
          [
            "staging.payment_summary",
            "99,440 order-level rows × 3 columns (order_id, total_payment_value, payment_installments). 0 null order_id values. 0 duplicate rows.",
          ],
          [
            "dw.fact_order_items",
            "Re-running sql/01_star_schema.sql keeps 113,425 rows. Grain is one row per staging.ecommerce_sales record, joined to dw.dim_customers, dw.dim_products, dw.dim_date, and dw.dim_payments.",
          ],
          [
            "Repeat customer rate",
            "sql/02_analytics.sql reports 3.12% (2,997 of 96,096 unique customers).",
          ],
        ],
      },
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
      tagline:
        "Team product contribution on the IndieCare website: homepage, navigation, and core pages, plus Cloudflare go-live coordination and end-to-end testing support.",
      repoUrl: "https://github.com/sukrit-i/indiecare-website",
      contribution: "Team product contribution",
      stack: ["Web Frontend", "Cloudflare Workers", "Cloudflare D1 / R2"],
      overview:
        "Team product contribution on the IndieCare website: homepage, navigation, and core website pages on feature/v2-fullstack-platform, plus Cloudflare go-live coordination and end-to-end testing support.",
      problem: [
        "IndieCare is a team product: a public website, a Cloudflare Workers API, and an internal CMS admin portal. The engineering problem is shipping a usable public site and coordinating go-live while keeping personal contribution scoped.",
        "On feature/v2-fullstack-platform the repository is organized as frontend (Next.js App Router), backend (Cloudflare Workers + Hono + D1 + R2), and admin (Next.js CMS). The public frontend hydrates published CMS page data from the Workers API.",
        "Personal scope is limited to homepage, navigation, and core website pages on that branch, plus Cloudflare go-live coordination and end-to-end testing support.",
      ],
      scopeCallout: {
        title: "Team Product / My Scope",
        team: "IndieCare is a team product. The platform includes the public website, Cloudflare Workers API, D1 and R2 storage, and the CMS admin workflow. Those platform pieces are team scope.",
        mine: [
          "Homepage, navigation, and core website pages on feature/v2-fullstack-platform",
          "Cloudflare go-live coordination",
          "End-to-end testing support",
        ],
      },
      diagramId: "indiecare-platform",
      decisions: [
        {
          title: "Keep contribution scoped to the public website",
          detail:
            "Work on feature/v2-fullstack-platform covered homepage, navigation, and core website pages. Backend APIs, CMS admin, and storage bindings remain team / platform scope.",
        },
        {
          title: "Coordinate Cloudflare go-live",
          detail:
            "Scope included Cloudflare go-live coordination for the IndieCare site. Workers, D1, and R2 implementation remain team / platform scope.",
        },
        {
          title: "Support end-to-end testing",
          detail:
            "End-to-end testing support was part of the contribution, used to check the public pages after implementation and go-live coordination.",
        },
      ],
      reference: {
        title: "Contributions vs. team scope",
        caption:
          "Personal contribution is limited to the items in My scope. Platform architecture on feature/v2-fullstack-platform is listed as team scope.",
        columns: ["Area", "Scope", "Notes"],
        rows: [
          [
            "Homepage, navigation, and core website pages",
            "My scope",
            "Implemented on feature/v2-fullstack-platform.",
          ],
          [
            "Cloudflare go-live coordination",
            "My scope",
            "Go-live coordination for the IndieCare site.",
          ],
          [
            "End-to-end testing support",
            "My scope",
            "Testing support across the public website contribution.",
          ],
          [
            "Public web frontend (Next.js App Router)",
            "Team / platform",
            "Repository frontend pillar; personal work is the homepage, navigation, and core pages.",
          ],
          [
            "Cloudflare Workers API (Hono)",
            "Team / platform",
            "backend/ serves auth, inquiry, CMS page, and admin APIs.",
          ],
          [
            "Cloudflare D1 and R2",
            "Team / platform",
            "wrangler.toml binds D1 database DB and R2 bucket BUCKET.",
          ],
          [
            "CMS Admin workflow",
            "Team / platform",
            "admin/ is the Next.js CMS portal that edits and publishes page content through the Workers API.",
          ],
        ],
      },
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
