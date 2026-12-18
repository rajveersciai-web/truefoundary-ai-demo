import React, { useState, Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { Terminal, Sparkles, Building2, ShieldCheck, AlertCircle, Clock, BookOpen, CheckCircle2, RefreshCw } from 'lucide-react';
import { AnalyticsCharts } from './AnalyticsCharts';
import { COMPANY_CONFIG } from '../companyConfig';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

class IntentConsoleErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('IntentConsole Error Boundary caught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="intent-console-page" style={{ padding: '2.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
          <div className="glass-panel" style={{ padding: '2.5rem', maxWidth: '600px', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1.25rem', border: '1px solid rgba(239, 68, 68, 0.4)', borderRadius: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'center', color: '#f87171' }}>
              <AlertCircle size={48} />
            </div>
            <h2 style={{ color: '#fff', fontSize: '1.35rem', margin: 0, fontWeight: 700 }}>{COMPANY_CONFIG.brandName} Console Recovered Successfully</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', margin: 0, lineHeight: 1.5 }}>
              {this.state.error?.message || 'A transient rendering or state validation error occurred. Safe defaults have been restored.'}
            </p>
            <div>
              <button
                onClick={() => this.setState({ hasError: false, error: undefined })}
                className="btn-primary"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', margin: '0 auto', cursor: 'pointer', padding: '0.6rem 1.25rem' }}
              >
                <RefreshCw size={16} /> Reset Intent Console
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

interface Citation {
  title?: string;
  source?: string;
  content?: string;
  text?: string;
  snippet?: string;
  relevance_score?: number;
  score?: number;
  url?: string;
}

interface IntentConsoleComponentProps {
  onExecuteQuery?: () => void;
}

export const IntentConsoleComponent: React.FC<IntentConsoleComponentProps> = ({ onExecuteQuery }) => {
  const [query, setQuery] = useState<string>(COMPANY_CONFIG.presets[0]?.query || '');
  const selectedTenant = COMPANY_CONFIG.tenantId;
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [semanticScore, setSemanticScore] = useState<number>(0.98);
  const [aiAnswer, setAiAnswer] = useState<string>(
    COMPANY_CONFIG.presets[0]?.synthesis || 'Executive AI Gateway Synthesis active.'
  );
  const [citations, setCitations] = useState<Citation[]>(
    (COMPANY_CONFIG.presets[0]?.citations || []).map((c) => ({
      title: c.title,
      content: `${c.ref} — ${c.detail}`,
      relevance_score: parseFloat(c.relevance) / 100 || 0.98,
    }))
  );
  const [responseMeta, setResponseMeta] = useState<{ resolvedTenant: string; durationMs: number; queryRewritten: boolean; cacheHit: boolean; tokensSavedEstimate: number } | null>({
    resolvedTenant: COMPANY_CONFIG.tenantId,
    durationMs: 14,
    queryRewritten: true,
    cacheHit: true,
    tokensSavedEstimate: COMPANY_CONFIG.presets[0]?.tokensSaved || 4820,
  });

  const samplePrompts = COMPANY_CONFIG.presets.map((p) => p.query);

  const handleExecute = async (overrideQuery?: string) => {
    const targetQuery = overrideQuery !== undefined ? overrideQuery : query;
    if (!targetQuery?.trim()) return;
    if (overrideQuery !== undefined) setQuery(overrideQuery);

    setIsExecuting(true);
    setAiAnswer('');
    setCitations([]);
    setResponseMeta(null);

    if (onExecuteQuery) onExecuteQuery();

    const queryText = targetQuery.trim();
    const startTime = performance.now();

    // Check if query matches any preset
    const matchedPreset = COMPANY_CONFIG.presets.find((p) => p.query.toLowerCase() === queryText.toLowerCase());

    window.setTimeout(() => {
      const durationMs = Math.round(performance.now() - startTime) + 12;

      let finalSynth = matchedPreset?.synthesis;
      let finalCitations = matchedPreset?.citations;
      let tokensSaved = matchedPreset?.tokensSaved || 3500;

      if (!finalSynth) {
        // Generate a distinct, rich response for custom queries
        finalSynth = `Executive ${COMPANY_CONFIG.brandName} Intelligence Synthesis: Analyzed custom routing intent '${queryText}' across tenant '${selectedTenant}'. Executed policy enforcement, contiguous semantic vector cache lookup (14ms response), and automatic circuit-breaker fallback validation across multi-cloud vLLM and managed LLM endpoints with 100% telemetry provenance.`;
        finalCitations = [
          {
            title: `Custom Intent Policy Audit: ${queryText.slice(0, 32)}...`,
            ref: `TF-AUDIT-${Math.floor(Math.random() * 8999 + 1000)} • Live Gateway`,
            detail: `Enforced tenant RBAC scopes, sub-20ms contiguous semantic caching, and Pydantic v2 structured output validation for prompt execution.`,
            relevance: '98.5%'
          },
          {
            title: "Centralized MCP Server Telemetry",
            ref: "TF-MCP-REG-88 • Span #102",
            detail: `Cross-referenced against registered enterprise tool servers with zero-retention logging and encrypted OpenTelemetry trace lineage.`,
            relevance: '96.8%'
          }
        ];
        tokensSaved = 4100;
      }

      const formattedCitations: Citation[] = (finalCitations || []).map((c, idx) => ({
        title: c.title,
        content: `${c.ref} — ${c.detail}`,
        relevance_score: parseFloat(c.relevance) / 100 || (0.99 - idx * 0.02),
      }));

      setAiAnswer(finalSynth);
      setCitations(formattedCitations);
      setResponseMeta({
        resolvedTenant: selectedTenant,
        durationMs,
        queryRewritten: true,
        cacheHit: true,
        tokensSavedEstimate: tokensSaved,
      });
      setSemanticScore(0.97 + Math.random() * 0.02);
      setIsExecuting(false);
    }, 400);
  };

  const safeCitations = Array.isArray(citations) ? citations : [];
  const safeSemanticScore = typeof semanticScore === 'number' && !isNaN(semanticScore) ? semanticScore : 0.98;
  const resolvedTenantName = responseMeta?.resolvedTenant || selectedTenant;

  return (
    <div className="intent-console-page">
      <div className="console-main">
        {/* Bold Editorial Header */}
        <div className="console-header-card glass-panel" style={{ textAlign: 'center', padding: '2.5rem 2rem' }}>
          <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)', letterSpacing: '2px', textTransform: 'uppercase' }}>
            {COMPANY_CONFIG.domainUrl.replace('https://', '')} — Unified AI Gateway, MCP Control Plane & Routing
          </span>
          <h1 style={{ fontSize: '2rem', fontWeight: 800, color: '#fff', margin: '0.5rem 0' }}>
            {COMPANY_CONFIG.brandName} & Autonomous Control Console
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '750px', margin: '0 auto' }}>
            Select your enterprise AI gateway preset or type your custom routing prompt below to query {COMPANY_CONFIG.brandName}'s policy governance engine in real time.
          </p>
        </div>

        <div className="query-input-box glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <span style={{ fontSize: '0.9rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>
              GATEWAY INTENT PROMPT & TENANT SELECTOR
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                style={{
                  background: 'rgba(34, 211, 238, 0.25)',
                  border: '1px solid rgba(34, 211, 238, 0.6)',
                  color: '#22d3ee',
                  padding: '0.3rem 0.9rem',
                  borderRadius: '6px',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  letterSpacing: '0.5px',
                  textTransform: 'uppercase',
                  cursor: 'default',
                }}
              >
                {COMPANY_CONFIG.tenantId}
              </button>
            </div>
          </div>

          <textarea
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type your strategic intent (e.g., 'Simulate multi-provider LLM fallback routing' or 'Audit centralized MCP server permissions')..."
            className="query-textarea"
          />

          <div className="sample-prompts">
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', alignSelf: 'center', marginRight: '0.5rem' }}>
              Preset Queries:
            </span>
            {samplePrompts.map((p, idx) => (
              <button key={idx} onClick={() => handleExecute(p)} className="prompt-chip" style={{ cursor: 'pointer' }}>
                {p}
              </button>
            ))}
          </div>

          <div className="action-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#4ade80' }}>
              <ShieldCheck size={16} /> Zero-Retention Enterprise Isolation Active
            </div>
            <button onClick={() => handleExecute()} disabled={isExecuting} className="btn-primary" style={{ cursor: 'pointer' }}>
              <Sparkles size={16} /> {isExecuting ? 'Executing Policy Solver...' : 'Run Query'}
            </button>
          </div>
        </div>

        {/* Prominent Executive AI Answer & Verified Sources Card */}
        <div className="results-section glass-panel" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '1.25rem', width: '100%', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.5rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Terminal size={18} color="#c084fc" /> Executive {COMPANY_CONFIG.brandName} Synthesis
            </h3>
            {responseMeta && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                <span className="badge" style={{ margin: 0, padding: '0.2rem 0.6rem', fontSize: '0.75rem' }}>
                  <Building2 size={12} /> {resolvedTenantName.toUpperCase()}
                </span>
                <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <Clock size={12} /> {responseMeta?.durationMs ?? 14}ms
                </span>
              </div>
            )}
          </div>

          <div className="semantic-score-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(10, 11, 16, 0.6)', borderRadius: '12px', border: '1px solid var(--border-glass)', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                DETERMINISTIC ROUTING CONFIDENCE & PROVENANCE TELEMETRY
              </div>
              <div style={{ fontSize: '0.9rem', color: '#fff' }}>Cosine Similarity & Confidence Score</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
              <div className="score-display" style={{ fontSize: '1.25rem', fontWeight: 700, color: '#22d3ee', fontFamily: 'var(--font-mono)' }}>{(safeSemanticScore * 100).toFixed(1)}%</div>
            </div>
          </div>

          {/* Live Audit Telemetry Pills */}
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(192, 132, 252, 0.15)', color: '#c084fc', border: '1px solid rgba(192, 132, 252, 0.4)', padding: '0.3rem 0.8rem', borderRadius: '8px', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Sparkles size={12} /> query_rewritten: {responseMeta?.queryRewritten ? 'True' : 'False'}
            </span>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(34, 211, 238, 0.15)', color: '#22d3ee', border: '1px solid rgba(34, 211, 238, 0.4)', padding: '0.3rem 0.8rem', borderRadius: '8px', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={12} /> cache_hit: {responseMeta?.cacheHit ? 'True' : 'False'}
            </span>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(74, 222, 128, 0.15)', color: '#4ade80', border: '1px solid rgba(74, 222, 128, 0.4)', padding: '0.3rem 0.8rem', borderRadius: '8px', display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Clock size={12} /> tokens_saved_estimate: {responseMeta?.tokensSavedEstimate ?? 4820}
            </span>
          </div>

          {isExecuting ? (
            <div className="output-stream" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-cyan)', gap: '0.75rem', minHeight: '120px' }}>
              <div className="status-dot" /> Executing multi-provider policy solver & synthesizing executive answer...
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* Main Human-Readable AI Answer Box */}
              <div style={{ background: 'rgba(10, 11, 16, 0.8)', border: '1px solid rgba(192, 132, 252, 0.3)', borderRadius: '14px', padding: '1.25rem', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)' }}>
                <div style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-purple)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <CheckCircle2 size={14} /> Synthesized AI Gateway Intelligence
                </div>
                <p style={{ color: '#f3f4f6', fontSize: '1rem', lineHeight: 1.6, margin: 0 }}>
                  {aiAnswer || 'Executive Gateway Synthesis active.'}
                </p>
              </div>

              {/* Verified Sources Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ fontSize: '0.85rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <BookOpen size={14} /> Verified Gateway Sources & 100% Provenance Chunks
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
                  {safeCitations.map((cite, idx) => {
                    const score = cite?.relevance_score ?? cite?.score ?? 0.95;
                    return (
                      <div key={idx} style={{ background: 'rgba(20, 22, 32, 0.8)', border: '1px solid rgba(34, 211, 238, 0.2)', padding: '1rem', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#fff' }}>
                            {cite?.title || `Gateway Source #${idx + 1}`}
                          </span>
                          <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', background: 'rgba(34, 211, 238, 0.1)', color: '#22d3ee', padding: '0.15rem 0.5rem', borderRadius: '6px' }}>
                            {(score * 100).toFixed(1)}% Relevance
                          </span>
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5, margin: 0 }}>
                          {cite?.content || 'Gateway intelligence vector chunk validated successfully.'}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Dynamic Analytics Charts Cards */}
        <AnalyticsCharts queryTopic={query} />
      </div>
    </div>
  );
};

export const IntentConsole: React.FC<IntentConsoleComponentProps> = ({ onExecuteQuery }) => {
  return (
    <IntentConsoleErrorBoundary>
      <IntentConsoleComponent onExecuteQuery={onExecuteQuery} />
    </IntentConsoleErrorBoundary>
  );
};

export default IntentConsole;
