import type { ArchitectureDiagramId } from "../data/portfolio";

interface ArchitectureDiagramProps {
  diagramId: ArchitectureDiagramId;
}

interface FlowNode {
  id: string;
  title: string;
  detail: string;
}

function Arrow({ vertical = false }: { vertical?: boolean }) {
  return (
    <div
      className={
        vertical
          ? "flex h-8 items-center justify-center"
          : "flex h-8 w-8 shrink-0 items-center justify-center sm:h-auto sm:w-10"
      }
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        className={
          vertical
            ? "h-6 w-6 rotate-90 text-[var(--faint)]"
            : "h-6 w-6 text-[var(--faint)]"
        }
        fill="none"
      >
        <path
          d="M4 12h14M13 6l6 6-6 6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

function NodeCard({ node }: { node: FlowNode }) {
  return (
    <div className="min-w-0 flex-1 rounded-md border border-[var(--border)] bg-[var(--bg-elevated)] px-3 py-3">
      <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--faint)] uppercase">
        {node.id}
      </p>
      <p className="mt-1 text-sm font-medium tracking-tight text-[var(--fg)]">
        {node.title}
      </p>
      <p className="mt-1 font-mono text-[11px] leading-5 text-[var(--muted)]">
        {node.detail}
      </p>
    </div>
  );
}

function LinearFlow({ nodes }: { nodes: FlowNode[] }) {
  return (
    <div className="flex flex-col lg:flex-row lg:items-stretch">
      {nodes.map((node, index) => (
        <div
          key={node.id}
          className="flex flex-col lg:min-w-0 lg:flex-1 lg:flex-row lg:items-center"
        >
          <NodeCard node={node} />
          {index < nodes.length - 1 ? (
            <>
              <div className="lg:hidden">
                <Arrow vertical />
              </div>
              <div className="hidden lg:block">
                <Arrow />
              </div>
            </>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function WebhookDiagram() {
  const ingest: FlowNode[] = [
    {
      id: "01",
      title: "Producer",
      detail: "POST /events",
    },
    {
      id: "02",
      title: "Express API",
      detail: "Idempotency check",
    },
    {
      id: "03",
      title: "PostgreSQL + BullMQ",
      detail: "Redis queue",
    },
    {
      id: "04",
      title: "Delivery Worker",
      detail: "HMAC-SHA256 + 5s timeout",
    },
  ];

  return (
    <div className="space-y-6">
      <LinearFlow nodes={ingest} />
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-md border border-[var(--border)] p-4">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--faint)] uppercase">
            Success path
          </p>
          <div className="mt-3 flex flex-col">
            <NodeCard
              node={{
                id: "05a",
                title: "Subscriber",
                detail: "2xx Delivered",
              }}
            />
          </div>
        </div>
        <div className="rounded-md border border-[var(--border)] p-4">
          <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--faint)] uppercase">
            Failure path
          </p>
          <div className="mt-3 flex flex-col sm:flex-row sm:items-center">
            <NodeCard
              node={{
                id: "05b",
                title: "Exponential backoff",
                detail: "2s → 4s → 8s",
              }}
            />
            <div className="sm:hidden">
              <Arrow vertical />
            </div>
            <div className="hidden sm:block">
              <Arrow />
            </div>
            <NodeCard
              node={{
                id: "06",
                title: "FAILED_DLQ",
                detail: "Replayable",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function PipelineDiagram() {
  return (
    <LinearFlow
      nodes={[
        {
          id: "01",
          title: "Olist raw CSVs",
          detail: "orders, items, customers, products, payments",
        },
        {
          id: "02",
          title: "Python ETL",
          detail: "Extract, transform, validate",
        },
        {
          id: "03",
          title: "SQL Server staging",
          detail: "113,425 sales / 99,440 payments",
        },
        {
          id: "04",
          title: "Star schema",
          detail: "dw.fact_order_items + 4 dims",
        },
        {
          id: "05",
          title: "Power BI / Analytics",
          detail: "sql/02_analytics.sql + reporting",
        },
      ]}
    />
  );
}

function IndieCareDiagram() {
  return (
    <div className="space-y-6">
      <LinearFlow
        nodes={[
          {
            id: "01",
            title: "Web frontend",
            detail: "feature/v2-fullstack-platform",
          },
          {
            id: "02",
            title: "Cloudflare Workers",
            detail: "Hono API",
          },
          {
            id: "03",
            title: "Cloudflare D1 & R2",
            detail: "DB + media bucket",
          },
        ]}
      />
      <div className="rounded-md border border-[var(--border)] p-4">
        <p className="font-mono text-[10px] tracking-[0.14em] text-[var(--faint)] uppercase">
          CMS admin workflow
        </p>
        <div className="mt-3 flex flex-col sm:flex-row sm:items-center">
          <NodeCard
            node={{
              id: "04",
              title: "CMS Admin",
              detail: "Edit and publish page content",
            }}
          />
          <div className="sm:hidden">
            <Arrow vertical />
          </div>
          <div className="hidden sm:block">
            <Arrow />
          </div>
          <NodeCard
            node={{
              id: "05",
              title: "Cloudflare Workers",
              detail: "/api/admin/pages + /api/pages/:slug",
            }}
          />
          <div className="sm:hidden">
            <Arrow vertical />
          </div>
          <div className="hidden sm:block">
            <Arrow />
          </div>
          <NodeCard
            node={{
              id: "06",
              title: "Public frontend",
              detail: "Published CMS rehydration",
            }}
          />
        </div>
      </div>
    </div>
  );
}

const captions: Record<ArchitectureDiagramId, string> = {
  "webhook-delivery-engine":
    "Producer ingest, idempotent API write, queued delivery, then either a 2xx subscriber response or backoff into a replayable DLQ.",
  "ecommerce-data-pipeline":
    "Olist CSVs move through Python ETL into SQL Server staging, then a four-dimension star schema for analytics.",
  "indiecare-platform":
    "Public frontend traffic goes through Cloudflare Workers to D1 and R2. CMS admin publishes page content through the same Workers API. wrangler.toml binds D1 and R2.",
};

export function ArchitectureDiagram({ diagramId }: ArchitectureDiagramProps) {
  return (
    <figure className="overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5">
      <figcaption className="mb-5">
        <p className="max-w-3xl text-sm leading-6 text-[var(--muted)]">
          {captions[diagramId]}
        </p>
      </figcaption>
      {diagramId === "webhook-delivery-engine" ? <WebhookDiagram /> : null}
      {diagramId === "ecommerce-data-pipeline" ? <PipelineDiagram /> : null}
      {diagramId === "indiecare-platform" ? <IndieCareDiagram /> : null}
    </figure>
  );
}
