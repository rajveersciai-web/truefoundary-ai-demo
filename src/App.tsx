import { useState } from 'react';
import { Activity, ArrowRight, BookOpen, ChartNoAxesCombined, CircleCheck, Layers, Sparkles } from 'lucide-react';
import { COMPANY_CONFIG } from './companyConfig';
import { SupernovaSpace3D } from './components/SupernovaSpace3D';
import './App.css';

const cardStyle: React.CSSProperties = {
  background: 'rgba(10, 11, 16, 0.78)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '20px',
  padding: '1.5rem',
  backdropFilter: 'blur(18px)',
};

const mutedTextStyle: React.CSSProperties = {
  color: 'var(--text-secondary)',
  lineHeight: 1.6,
};

export function App() {
  const [selectedPresetIndex, setSelectedPresetIndex] = useState(0);
  const [query, setQuery] = useState(COMPANY_CONFIG.presets[0]?.query ?? '');
  const [isExecutingQuery, setIsExecutingQuery] = useState(false);
  const [simulatorValues, setSimulatorValues] = useState([
    COMPANY_CONFIG.simulator.slider1Default,
    COMPANY_CONFIG.simulator.slider2Default,
    COMPANY_CONFIG.simulator.slider3Default,
  ]);
  const selectedPreset = COMPANY_CONFIG.presets[selectedPresetIndex];
  const simulatorSliders = [
    {
      label: COMPANY_CONFIG.simulator.slider1Label,
      max: COMPANY_CONFIG.simulator.slider1Max,
      value: simulatorValues[0],
    },
    {
      label: COMPANY_CONFIG.simulator.slider2Label,
      max: COMPANY_CONFIG.simulator.slider2Max,
      value: simulatorValues[1],
    },
    {
      label: COMPANY_CONFIG.simulator.slider3Label,
      max: COMPANY_CONFIG.simulator.slider3Max,
      value: simulatorValues[2],
    },
  ];

  const executeQuery = () => {
    setIsExecutingQuery(true);
    window.setTimeout(() => setIsExecutingQuery(false), 1200);
  };

  const selectPreset = (index: number) => {
    setSelectedPresetIndex(index);
    setQuery(COMPANY_CONFIG.presets[index].query);
  };

  return (
    <div className="app-root" style={{ minHeight: '100vh', position: 'relative' }}>
      <SupernovaSpace3D />
      <nav
        className="navbar"
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 10,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '1rem',
          padding: '1rem clamp(1rem, 4vw, 3rem)',
          background: 'rgba(10, 11, 16, 0.72)',
          backdropFilter: 'blur(18px)',
        }}
      >
        <a href="#overview" className="nav-brand" style={{ color: '#fff', textDecoration: 'none' }}>
          <Sparkles size={20} />
          <span>{COMPANY_CONFIG.brandName}</span>
        </a>
        <div className="nav-links" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {COMPANY_CONFIG.stagePills.map((stage, index) => (
            <a key={stage} className="nav-btn" href={`#stage-${index + 1}`}>
              {stage}
            </a>
          ))}
        </div>
        <span className="status-indicator">{COMPANY_CONFIG.stagePills[3]}</span>
      </nav>

      <main
        className="main-container"
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem',
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '2rem clamp(1rem, 4vw, 3rem) 4rem',
        }}
      >
        <section id="overview" style={{ ...cardStyle, textAlign: 'center', padding: 'clamp(2rem, 6vw, 5rem)' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              color: '#c084fc',
              marginBottom: '1rem',
            }}
          >
            <Sparkles size={16} />
            <span>{COMPANY_CONFIG.stagePills[0]}</span>
          </div>
          <h1 style={{ color: '#fff', fontSize: 'clamp(2rem, 5vw, 3.75rem)', lineHeight: 1.15, margin: '0 0 1rem' }}>
            {COMPANY_CONFIG.heroTitle}
          </h1>
          <p style={{ ...mutedTextStyle, maxWidth: '780px', margin: '0 auto' }}>{COMPANY_CONFIG.heroSubtitle}</p>
        </section>

        <section id="stage-1" style={cardStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Activity color="#38bdf8" />
            <h2 style={{ color: '#fff', margin: 0 }}>{COMPANY_CONFIG.stagePills[0]}</h2>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
            {COMPANY_CONFIG.presets.map((preset, index) => (
              <button
                key={preset.query}
                type="button"
                className="btn-secondary"
                aria-pressed={selectedPresetIndex === index}
                onClick={() => selectPreset(index)}
              >
                {preset.query}
              </button>
            ))}
          </div>
          <label htmlFor="gateway-query" style={{ display: 'block', color: '#fff', marginBottom: '0.5rem' }}>
            {selectedPreset?.query}
          </label>
          <textarea
            id="gateway-query"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            rows={3}
            style={{
              width: '100%',
              boxSizing: 'border-box',
              resize: 'vertical',
              color: '#fff',
              background: 'rgba(255, 255, 255, 0.04)',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              borderRadius: '12px',
              padding: '0.9rem',
              font: 'inherit',
            }}
          />
          <button
            type="button"
            className="btn-primary"
            onClick={executeQuery}
            disabled={isExecutingQuery || !selectedPreset}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.9rem' }}
          >
            {isExecutingQuery ? COMPANY_CONFIG.stagePills[0] : selectedPreset?.query}
            <ArrowRight size={16} />
          </button>

          {selectedPreset && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginTop: '1.5rem' }}>
              <article style={{ ...cardStyle, padding: '1.25rem' }}>
                <h3 style={{ color: '#fff', marginTop: 0 }}>{selectedPreset.query}</h3>
                <p style={mutedTextStyle}>{selectedPreset.synthesis}</p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', color: '#c084fc' }}>
                  <span>{selectedPreset.latencyMs} ms</span>
                  <span>{selectedPreset.confidencePct}%</span>
                  <span>{selectedPreset.tokensSaved}</span>
                </div>
              </article>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {selectedPreset.citations.map((citation) => (
                  <article key={citation.ref} style={{ ...cardStyle, padding: '1.25rem' }}>
                    <h3 style={{ color: '#fff', margin: '0 0 0.4rem' }}>{citation.title}</h3>
                    <p style={{ ...mutedTextStyle, margin: '0 0 0.4rem' }}>{citation.ref}</p>
                    <p style={{ ...mutedTextStyle, margin: '0 0 0.6rem' }}>{citation.detail}</p>
                    <span style={{ color: '#4ade80' }}>{citation.relevance}</span>
                  </article>
                ))}
              </div>
            </div>
          )}
        </section>

        <section id="stage-2" style={cardStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <BookOpen color="#38bdf8" />
            <h2 style={{ color: '#fff', margin: 0 }}>{COMPANY_CONFIG.stagePills[1]}</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
            {COMPANY_CONFIG.knowledgeChunks.map((chunk) => (
              <article key={chunk.title} style={cardStyle}>
                <span style={{ color: '#38bdf8' }}>{chunk.pillar}</span>
                <h3 style={{ color: '#fff' }}>{chunk.title}</h3>
                <p style={mutedTextStyle}>{chunk.content}</p>
                <span style={{ ...mutedTextStyle, fontSize: '0.9rem' }}>{chunk.category}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="stage-3" style={cardStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <Layers color="#4ade80" />
            <h2 style={{ color: '#fff', margin: 0 }}>{COMPANY_CONFIG.stagePills[2]}</h2>
          </div>
          <div style={{ display: 'grid', gap: '1.25rem' }}>
            {simulatorSliders.map((slider, index) => (
              <label key={slider.label} style={{ display: 'grid', gap: '0.5rem', color: '#fff' }}>
                <span>{slider.label}: {slider.value}</span>
                <input
                  type="range"
                  min={0}
                  max={slider.max}
                  value={slider.value}
                  onChange={(event) => {
                    const nextValues = [...simulatorValues];
                    nextValues[index] = Number(event.target.value);
                    setSimulatorValues(nextValues);
                  }}
                  aria-label={slider.label}
                />
              </label>
            ))}
          </div>
        </section>

        <section id="stage-4" style={cardStyle}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
            <ChartNoAxesCombined color="#c084fc" />
            <h2 style={{ color: '#fff', margin: 0 }}>{COMPANY_CONFIG.stagePills[3]}</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            {COMPANY_CONFIG.benchmarks.map((benchmark) => (
              <article key={benchmark.name} style={cardStyle}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  {benchmark.isWinner && <CircleCheck size={18} color="#4ade80" />}
                  <h3 style={{ color: '#fff', margin: 0 }}>{benchmark.name}</h3>
                </div>
                <p style={{ color: '#38bdf8' }}>{benchmark.latencyText}</p>
                <p style={{ color: '#c084fc' }}>{benchmark.precisionText}</p>
                <p style={mutedTextStyle}>{benchmark.note}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
