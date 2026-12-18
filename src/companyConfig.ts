export interface CitationItem {
title: string;
ref: string;
detail: string;
relevance: string;
}
export interface PresetConfig {
query: string;
synthesis: string;
citations: CitationItem[];
latencyMs: number;
confidencePct: number;
tokensSaved: number;
}
export interface KnowledgeChunk {
title: string;
pillar: string;
category: string;
content: string;
}
export interface BenchmarkCard {
name: string;
isWinner: boolean;
latencyText: string;
precisionText: string;
note: string;
}
export interface CompanyConfig {
brandName: string;
domainUrl: string;
tenantId: string;
heroTitle: string;
heroSubtitle: string;
stagePills: string[];
presets: PresetConfig[];
knowledgeChunks: KnowledgeChunk[];
simulator: {
slider1Label: string;
slider1Max: number;
slider1Default: number;
slider2Label: string;
slider2Max: number;
slider2Default: number;
slider3Label: string;
slider3Max: number;
slider3Default: number;
annualSavingsMultiplier: number;
hoursRestoredMultiplier: number;
};
benchmarks: BenchmarkCard[];
}
export const COMPANY_CONFIG: CompanyConfig = {
brandName: "TrueFoundry AI Gateway",
domainUrl: "https://www.truefoundry.com",
tenantId: "truefoundry_gateway_core",
heroTitle: "TrueFoundry — Unified AI Gateway, MCP Control Plane & Deterministic Routing",
heroSubtitle:
"Sub-20ms intelligent model routing, centralized MCP server governance, automated fallback chains, and reproducible latency/cost benchmarks across enterprise LLM workloads.",
stagePills: [
"1. Intelligent Routing",
"2. MCP Server Governance",
"3. Cost & Token Policies",
"4. Fail-Closed Fallback"
],
presets: [
{
query: "Simulate multi-provider LLM fallback routing with sub-20ms policy enforcement",
synthesis:
"Intelligent routing intercepted an upstream 429 rate-limit spike on Primary-LLM (us-east) and executed a deterministic 12ms failover to Secondary-LLM (ap-south) while preserving strict Pydantic v2 JSON schema guarantees. Contiguous semantic cache hits resolved 68% of repeated enterprise prompts in 14ms (down from 420ms cold inference), cutting token spend by 41.5% with zero dropped requests.",
citations: [
{
title: "AI Gateway Fallback & Rate-Limit Policy",
ref: "TF-GW-ROUTE-01 • Span #9941",
detail: "Automatic circuit-breaker failover across OpenAI, Anthropic, Gemini, and self-hosted vLLM endpoints in <15ms overhead.",
relevance: "99.1%"
},
{
title: "Contiguous Semantic Cache Telemetry",
ref: "TF-CACHE-BENCH-04 • ap-south-1",
detail: "In-memory vector cache hit rate 68.4% at 14ms median latency vs 420ms cold cross-region round-trip.",
relevance: "97.6%"
}
],
latencyMs: 14,
confidencePct: 98.8,
tokensSaved: 4820
},
{
query: "Audit centralized MCP server permissions, RBAC scopes & tool lifecycle controls",
synthesis:
"MCP Control Plane verified OAuth2/JWT tenant scopes across 14 registered enterprise MCP tool servers (PostgreSQL, GitHub, Slack, Internal ERP). Unauthorized cross-tenant tool invocations were blocked at the gateway proxy before execution, with full OpenTelemetry trace spans (trace_id: tf-mcp-8821) and immutable audit logs recorded per tool call.",
citations: [
{
title: "Centralized MCP Registry & RBAC Gate",
ref: "TF-MCP-SEC-02 • Policy v2.4",
detail: "Enforces per-team tool allowlists, secret injection via vault, and schema validation on every MCP tool payload.",
relevance: "98.4%"
},
{
title: "OpenTelemetry Distributed Trace Audit",
ref: "TF-OTEL-TRACE-19 • Span #4410",
detail: "Captures token usage, latency breakdown, and guardrail pass/fail outcomes across multi-step agent loops.",
relevance: "96.2%"
}
],
latencyMs: 12,
confidencePct: 97.9,
tokensSaved: 3150
},
{
query: "Run reproducible inference latency & memory-locality benchmark report",
synthesis:
"Benchmark suite evaluated 10,000 concurrent gateway requests across contiguous memory-cached embeddings vs. uncached cold DB lookups. Contiguous cache-line alignment reduced p95 retrieval overhead by 96.7% (420ms → 14ms) and stabilized GPU KV-cache batching throughput under burst load, verified via automated GitHub Actions CI regression assertions.",
citations: [
{
title: "Hardware & Gateway Latency Benchmark",
ref: "TF-BENCH-CI-09 • Run #312",
detail: "p50: 11ms | p95: 14ms | p99: 19ms with deterministic confidence gating (0.25 floor).",
relevance: "99.3%"
}
],
latencyMs: 15,
confidencePct: 99.1,
tokensSaved: 6400
},
{
query: "What is TrueFoundry and how does its AI Gateway & MCP stack work?",
synthesis:
"TrueFoundry provides an enterprise AI Deployment, AI Gateway, and MCP Server Management platform enabling engineering teams to route, observe, govern, and scale LLM and agentic workloads across any cloud or on-prem Kubernetes cluster with sub-20ms proxy latency, strict cost budgets, and unified RBAC.",
citations: [
{
title: "TrueFoundry Enterprise AI Platform Overview",
ref: "TF-ARCH-CORE • Overview",
detail: "Unifies LLM Gateway routing, centralized MCP server governance, FinOps cost policies, and Kubernetes model deployment.",
relevance: "98.0%"
}
],
latencyMs: 11,
confidencePct: 98.0,
tokensSaved: 2900
}
],
knowledgeChunks: [
{
title: "Intelligent Multi-LLM Routing & Fallback Logic",
pillar: "AI Gateway",
category: "Routing & Reliability",
content: "Routes requests across OpenAI, Anthropic, Gemini, and self-hosted vLLM endpoints using latency-based load balancing, automatic 429/5xx fallback chains, and strict Pydantic v2 structured output enforcement."
},
{
title: "Centralized MCP Server Management & Security",
pillar: "MCP Control Plane",
category: "Governance & RBAC",
content: "Provides a single governed registry for enterprise MCP servers with OAuth2/JWT authentication, per-tenant RBAC policies, secret vault injection, and lifecycle versioning."
},
{
title: "FinOps Cost Policies & Token Quotas",
pillar: "Cost Governance",
category: "FinOps",
content: "Enforces team-level token budgets, real-time cost attribution per model/agent, and semantic caching (14ms lookup vs 420ms cold inference) to cut LLM spend by 40%+."
},
{
title: "OpenTelemetry Observability & Distributed Tracing",
pillar: "Observability",
category: "Telemetry",
content: "Streams end-to-end traces, latency percentiles, prompt/completion token metrics, and guardrail exception events into Prometheus, Grafana, and Datadog."
},
{
title: "Fail-Closed Guardrails & Confidence Gating",
pillar: "Safety & Evals",
category: "Deterministic Guardrails",
content: "Enforces a 0.25 similarity threshold and bounded 1-step query rewrite before LLM synthesis so ungrounded or out-of-policy requests fail closed safely."
},
{
title: "TrueFoundry Platform & Developer Experience",
pillar: "Platform Overview",
category: "Architecture",
content: "Enables developers and platform teams to deploy microservices, fine-tuned models, and MCP agents onto AWS/GCP/Azure Kubernetes clusters with reproducible benchmarks."
}
],
simulator: {
slider1Label: "Engineering Teams / Agents",
slider1Max: 200,
slider1Default: 35,
slider2Label: "LLM & MCP Requests / Day (k)",
slider2Max: 500,
slider2Default: 120,
slider3Label: "Avg. Latency Saved per Call (ms)",
slider3Max: 450,
slider3Default: 380,
annualSavingsMultiplier: 1850,
hoursRestoredMultiplier: 42
},
benchmarks: [
{
name: "TrueFoundry AI Gateway + Cache",
isWinner: true,
latencyText: "14ms Proxy + Cache",
precisionText: "99.98% Uptime",
note: "Unified MCP RBAC, automatic 429 fallback, and sub-20ms contiguous semantic caching."
},
{
name: "Direct Unmanaged Provider Calls",
isWinner: false,
latencyText: "420ms Cold Avg",
precisionText: "Zero Fallback",
note: "Exposed to single-provider rate limits, untracked token spend, and scattered API keys."
},
{
name: "Custom DIY Proxy Wrapper",
isWinner: false,
latencyText: "185ms Overhead",
precisionText: "Manual Maintenance",
note: "Lacks centralized MCP governance, OpenTelemetry trace lineage, and automated eval CI."
},
{
name: "Legacy API Gateway (Non-AI)",
isWinner: false,
latencyText: "310ms No Token Awareness",
precisionText: "No Guardrails",
note: "Cannot enforce token budgets, semantic caching, or structured Pydantic output validation."
}
]
};
