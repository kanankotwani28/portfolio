interface HeroProps {
  onNavigate: (tab: string) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <div className="brutalist-grid-2" style={{ alignItems: 'start', margin: '40px 0' }}>
      {/* Intro Column */}
      <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'inline-flex', gap: '8px' }}>
          <span className="brutalist-tag purple">AI &amp; DATA ENGINEER</span>
          <span className="brutalist-tag orange">SOFTWARE DEVELOPER</span>
        </div>

        <h1 style={{ fontSize: 'clamp(36px, 6vw, 68px)', fontWeight: 900, lineHeight: 0.9 }}>
          KANAN<br />
          <span style={{ color: 'var(--accent-purple)' }}>KOTWANI</span>
        </h1>

        <h2 style={{ fontSize: 'clamp(18px, 3vw, 24px)', borderBottom: '3px solid #000', paddingBottom: '10px' }}>
          BUILDING SCALABLE DATA ARCHITECTURES &amp; AI SOLUTIONS
        </h2>

        <p style={{ fontSize: '18px', color: 'var(--text-muted)' }}>
          I design high‑performance distributed systems, data pipelines and AI models. Skilled in
          Scala, Python, Go, Spark, and cloud data platforms.
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '10px' }}>
          <button className="brutalist-btn primary" onClick={() => onNavigate('projects')}>
            EXPLORE PROJECTS
          </button>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <img src="/girl-coding.png" alt="Girl coding" style={{ width: '100%', maxWidth: '340px', borderRadius: '12px', border: '3px solid var(--border-color)', boxShadow: '6px 6px 0 #000' }} />
      </div>
    </div>
  );
}
