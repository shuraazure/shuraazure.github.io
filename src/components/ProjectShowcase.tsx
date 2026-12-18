import { ArrowUpRight } from 'lucide-react';
import { SHOWCASE_SLIDES, type ShowcaseSlideData } from '../data/showcase';

function ShowcaseVisualFrame({ visual, accent }: { visual: ShowcaseSlideData['visual']; accent: string }) {
  return (
    <div
      style={{
        width: '100%',
        maxWidth: '820px',
        aspectRatio: '16 / 9',
        margin: '0 auto',
        background: 'rgba(11, 8, 22, 0.92)',
        border: `1px solid ${accent}66`,
        boxShadow: `0 32px 90px rgba(0,0,0,0.75), 0 0 60px ${accent}1a`,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Window Chrome */}
      <div
        style={{
          height: '32px',
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          background: 'rgba(255,255,255,0.03)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 14px',
          fontSize: '10px',
          color: 'var(--text-muted)',
        }}
      >
        <div style={{ display: 'flex', gap: '6px' }}>
          <span style={{ width: '8px', height: '8px', borderRadius: '99px', background: '#ef4444' }} />
          <span style={{ width: '8px', height: '8px', borderRadius: '99px', background: '#f59e0b' }} />
          <span style={{ width: '8px', height: '8px', borderRadius: '99px', background: '#22c55e' }} />
        </div>
        <span style={{ color: accent, letterSpacing: '0.12em' }}>
          {visual.toUpperCase()}.APP // LIVE TELEMETRY
        </span>
        <span>60FPS</span>
      </div>

      {/* Visual Body */}
      <div style={{ flex: 1, padding: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {visual === 'supplyradar' && (
          <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '20px', alignItems: 'center' }}>
            <svg viewBox="0 0 260 200" style={{ width: '100%', maxHeight: '280px' }} aria-hidden="true">
              {[35, 65, 95].map((r) => (
                <circle key={r} cx="130" cy="100" r={r} fill="none" stroke="rgba(242,183,5,0.28)" strokeWidth="1" />
              ))}
              <line x1="20" y1="100" x2="240" y2="100" stroke="rgba(242,183,5,0.18)" strokeWidth="1" />
              <line x1="130" y1="10" x2="130" y2="190" stroke="rgba(242,183,5,0.18)" strokeWidth="1" />
              {[
                { x: 92, y: 74, c: '#4ade80' },
                { x: 170, y: 68, c: '#f2b705' },
                { x: 156, y: 138, c: '#ef4444' },
                { x: 84, y: 128, c: '#4ade80' },
                { x: 130, y: 42, c: '#38bdf8' },
              ].map((n, i) => (
                <g key={i}>
                  <line x1="130" y1="100" x2={n.x} y2={n.y} stroke={n.c} strokeWidth="0.9" opacity="0.6" />
                  <circle cx={n.x} cy={n.y} r="5.5" fill={n.c} />
                  <circle cx={n.x} cy={n.y} r="10" fill="none" stroke={n.c} opacity="0.35" />
                </g>
              ))}
              <circle cx="130" cy="100" r="7" fill="#ffd966" />
            </svg>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontSize: '11px' }}>
              {[
                { k: 'NODES TRACKED', v: '200+ SUPPLIERS', c: '#f2b705' },
                { k: 'DEFICIT ISOLATED', v: '10,053 MT', c: '#ef4444' },
                { k: 'OTIF SLA LIFT', v: '78.4% → 92.6%', c: '#4ade80' },
                { k: 'REVENUE GUARDED', v: '$1.2M+ EXPORT', c: '#ffd966' },
              ].map((s) => (
                <div key={s.k} style={{ borderLeft: `2px solid ${s.c}`, paddingLeft: '12px' }}>
                  <div style={{ color: '#8f8a80', fontSize: '9px', letterSpacing: '0.12em' }}>{s.k}</div>
                  <div style={{ color: s.c, fontSize: '16px', fontFamily: 'var(--font-pixel)' }}>{s.v}</div>
                </div>
              ))}
            </div>
          </div>
        )}

        {visual === 'nebius' && (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '20px', padding: '0 12px' }}>
            <div style={{ fontSize: '10px', color: '#4ade80', letterSpacing: '0.14em' }}>
              4,000-TOKEN MULTI-STEP REACT AGENT TRACE
            </div>
            {[
              { name: 'LEGACY CHAT API (30 TOK/S)', w: '100%', time: '133s · STALLS', color: '#ef4444' },
              { name: 'STANDARD OPEN WEIGHTS (80 TOK/S)', w: '42%', time: '50s · SLUGGISH', color: '#f59e0b' },
              { name: 'NEBIUS TOKEN FACTORY (250+ TOK/S)', w: '13%', time: '16s · REAL-TIME', color: '#4ade80' },
            ].map((bar) => (
              <div key={bar.name}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10.5px', marginBottom: '6px' }}>
                  <span style={{ color: '#ede9e0' }}>{bar.name}</span>
                  <span style={{ color: bar.color, fontWeight: 700 }}>{bar.time}</span>
                </div>
                <div style={{ height: '16px', background: 'rgba(255,255,255,0.06)', overflow: 'hidden' }}>
                  <div style={{ width: bar.w, height: '100%', background: bar.color, boxShadow: `0 0 14px ${bar.color}66` }} />
                </div>
              </div>
            ))}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginTop: '10px', fontSize: '11px' }}>
              <div style={miniStatBox}><div style={{ color: '#4ade80', fontWeight: 700 }}>&gt;80%</div><div>PREFIX KV HIT</div></div>
              <div style={miniStatBox}><div style={{ color: '#ffd966', fontWeight: 700 }}>&lt;0.6s</div><div>TTFT P50</div></div>
              <div style={miniStatBox}><div style={{ color: '#38bdf8', fontWeight: 700 }}>700B+</div><div>DAILY TOK SCALE</div></div>
            </div>
          </div>
        )}

        {visual === 'cineanalytics' && (
          <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', alignItems: 'center' }}>
              {[
                { tier: 'BRONZE', desc: 'ADLS Gen2 + Auto Loader (cloudFiles)', color: '#cd7f32' },
                { tier: 'SILVER', desc: 'Delta MERGE INTO · SCD Type 2', color: '#cbd5e1' },
                { tier: 'GOLD', desc: 'Z-Order Star Schema → Tableau KPIs', color: '#ffd966' },
              ].map((t) => (
                <div
                  key={t.tier}
                  style={{
                    border: `1px solid ${t.color}`,
                    background: 'rgba(255,255,255,0.03)',
                    padding: '22px 16px',
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '16px', color: t.color, marginBottom: '8px' }}>
                    {t.tier}
                  </div>
                  <div style={{ fontSize: '10.5px', color: '#e2e8f0', lineHeight: 1.5 }}>{t.desc}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-around', fontSize: '12px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '16px' }}>
              <span><strong style={{ color: '#38bdf8' }}>10M+</strong> ROWS</span>
              <span><strong style={{ color: '#4ade80' }}>-62%</strong> QUERY LATENCY</span>
              <span><strong style={{ color: '#ffd966' }}>100%</strong> AUTOMATED</span>
            </div>
          </div>
        )}

        {visual === 'arbitrage' && (
          <div style={{ width: '100%', fontFamily: 'var(--font-mono)', fontSize: '11.5px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ color: '#e06c50', fontSize: '10px', letterSpacing: '0.14em' }}>
              DTM PULSE DAEMON // 1,400+ UNSTRUCTURED QUOTES PARSED
            </div>
            {[
              { q: 'LOT_8842 · RAW GRADE A · SECONDARY MKT', dtm: '-28.4% BELOW FMV', status: 'ALERT SENT (42s)' },
              { q: 'LOT_8857 · BULK PALLET · VENDOR_WEST', dtm: '-24.1% BELOW FMV', status: 'ALERT SENT (61s)' },
              { q: 'LOT_8891 · EXPORT GRADE · SPOT MARKET', dtm: '-31.0% BELOW FMV', status: 'ALERT SENT (84s)' },
            ].map((row) => (
              <div
                key={row.q}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '8px',
                  padding: '12px 14px',
                  background: 'rgba(255,255,255,0.04)',
                  borderLeft: '3px solid #e06c50',
                }}
              >
                <span style={{ color: '#ede9e0' }}>{row.q}</span>
                <span style={{ color: '#4ade80', fontWeight: 700 }}>{row.dtm}</span>
                <span style={{ color: '#ffd966' }}>{row.status}</span>
              </div>
            ))}
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '12px', fontSize: '11px', color: '#9a958d' }}>
              <span>EXTRACTION PRECISION: <strong style={{ color: '#fff' }}>97.4%</strong></span>
              <span>LATENCY: <strong style={{ color: '#4ade80' }}>4h+ → &lt;90s</strong></span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const miniStatBox: React.CSSProperties = {
  border: '1px solid rgba(255,255,255,0.1)',
  background: 'rgba(255,255,255,0.03)',
  padding: '10px',
  textAlign: 'center',
  fontSize: '10px',
  color: '#cbd5e1',
};

export function ProjectShowcaseStage({
  slide,
  activeIndex,
  onSelectIndex,
}: {
  slide: ShowcaseSlideData;
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
}) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '64px 36px 54px',
        position: 'relative',
      }}
    >
      {/* Tag + GitHub link */}
      <div
        style={{
          fontSize: '10px',
          letterSpacing: '0.18em',
          color: slide.accent,
          marginBottom: '18px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '14px',
        }}
      >
        <span>{slide.tag}</span>
        {slide.githubUrl && (
          <a
            href={slide.githubUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              border: `1px solid ${slide.accent}`,
              padding: '2px 8px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
            }}
          >
            SOURCE <ArrowUpRight size={11} />
          </a>
        )}
      </div>

      {/* Wide Elevated UI Preview */}
      <ShowcaseVisualFrame visual={slide.visual} accent={slide.accent} />

      {/* Restrained Editorial Punchline */}
      <div style={{ marginTop: '28px', textAlign: 'center', maxWidth: '820px' }}>
        <div
          style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: 'clamp(14px, 2vw, 21px)',
            color: '#e9d5ff',
            marginBottom: '10px',
          }}
        >
          {slide.headlinePrefix}{' '}
          <span
            style={{
              background: '#f5efe2',
              color: '#1b0d33',
              padding: '2px 9px',
              display: 'inline-block',
              marginTop: '4px',
            }}
          >
            {slide.highlightPill}
          </span>
        </div>
        <p style={{ margin: '8px auto 0', maxWidth: '56ch', fontSize: '12.5px', lineHeight: 1.65, color: '#d8b4fe' }}>
          {slide.story}
        </p>
      </div>

      {/* Slide Switcher Dots */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '22px' }}>
        {SHOWCASE_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => onSelectIndex(idx)}
            aria-label={`View ${s.id}`}
            style={{
              width: idx === activeIndex ? '28px' : '10px',
              height: '6px',
              background: idx === activeIndex ? slide.accent : 'rgba(255,255,255,0.22)',
              border: 'none',
              padding: 0,
              transition: 'width 0.2s ease, background-color 0.2s ease',
            }}
          />
        ))}
      </div>
    </div>
  );
}
