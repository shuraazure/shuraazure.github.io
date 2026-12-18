import { useState } from 'react';
import { RotateCw } from 'lucide-react';
import { soundEngine } from '../utils/sound';

interface PosterItem {
  id: string;
  issue: string;
  title: string;
  subtitle: string;
  metric: string;
  bg: string;
  ink: string;
  accent: string;
  motif: 'rings' | 'bars' | 'grid' | 'diamond' | 'wave' | 'cross';
}

const POSTERS_LEFT: PosterItem[] = [
  {
    id: 'sentimentr',
    issue: 'SPEC // 01',
    title: 'SENTIMENTR',
    subtitle: 'HEURISTICS + LLM REASONING',
    metric: '91% SARC · IEEE 11502364',
    bg: '#141c2f',
    ink: '#f5efe2',
    accent: '#d8b16d',
    motif: 'rings',
  },
  {
    id: 'supplyradar',
    issue: 'SPEC // 03',
    title: 'SUPPLYRADAR',
    subtitle: '200+ VENDOR NODE TELEMETRY',
    metric: '$1.2M+ PROTECTED · 92.6% OTIF',
    bg: '#2b1815',
    ink: '#f7ece7',
    accent: '#e06c50',
    motif: 'cross',
  },
  {
    id: 'milp',
    issue: 'SPEC // 05',
    title: 'NETWORK MILP',
    subtitle: '150K+ SHIPMENT OPTIMIZER',
    metric: '-14.8% COST · 89% SPACE',
    bg: '#1f232b',
    ink: '#f0eee9',
    accent: '#4ade80',
    motif: 'grid',
  },
];

const POSTERS_RIGHT: PosterItem[] = [
  {
    id: 'nebius',
    issue: 'SPEC // 02',
    title: '250+ TOK/S',
    subtitle: 'NEBIUS TOKEN FACTORY',
    metric: '>80% KV HIT · <1S TTFT',
    bg: '#10241b',
    ink: '#ecfdf5',
    accent: '#4ade80',
    motif: 'bars',
  },
  {
    id: 'cineanalytics',
    issue: 'SPEC // 04',
    title: 'CINEANALYTICS',
    subtitle: 'DELTA SCD TYPE 2 LAKEHOUSE',
    metric: '10M+ ROWS · -62% LATENCY',
    bg: '#0d2638',
    ink: '#e0f2fe',
    accent: '#38bdf8',
    motif: 'diamond',
  },
  {
    id: 'arbitrage',
    issue: 'SPEC // 06',
    title: 'ARBITRAGE',
    subtitle: 'NLP QUOTE & DTM DAEMON',
    metric: '4H → <90S · 97.4% PREC',
    bg: '#27173b',
    ink: '#f5f3ff',
    accent: '#c084fc',
    motif: 'wave',
  },
];

function PosterArtwork({ motif, accent }: { motif: PosterItem['motif']; accent: string }) {
  return (
    <svg width="100%" height="96" viewBox="0 0 220 96" aria-hidden="true">
      {motif === 'rings' && (
        <>
          <circle cx="110" cy="48" r="36" fill="none" stroke={accent} strokeWidth="1.5" opacity="0.8" />
          <circle cx="110" cy="48" r="24" fill="none" stroke={accent} strokeWidth="1" opacity="0.55" />
          <circle cx="110" cy="48" r="12" fill={accent} opacity="0.9" />
          <line x1="16" y1="48" x2="204" y2="48" stroke={accent} strokeWidth="0.7" opacity="0.4" />
        </>
      )}
      {motif === 'bars' && (
        <>
          {[18, 34, 52, 74, 88, 66, 92, 58, 82, 42, 70].map((h, i) => (
            <rect
              key={i}
              x={16 + i * 18}
              y={90 - h * 0.8}
              width="11"
              height={h * 0.8}
              fill={accent}
              opacity={0.35 + (i % 3) * 0.25}
            />
          ))}
        </>
      )}
      {motif === 'cross' && (
        <>
          <circle cx="110" cy="48" r="34" fill="none" stroke={accent} strokeDasharray="3 4" strokeWidth="1.2" />
          <line x1="50" y1="48" x2="170" y2="48" stroke={accent} strokeWidth="1" />
          <line x1="110" y1="8" x2="110" y2="88" stroke={accent} strokeWidth="1" />
          <circle cx="84" cy="36" r="4" fill={accent} />
          <circle cx="138" cy="60" r="5" fill="#ffd966" />
          <line x1="84" y1="36" x2="138" y2="60" stroke="#ffd966" strokeWidth="1.2" />
        </>
      )}
      {motif === 'diamond' && (
        <>
          <polygon points="110,12 152,48 110,84 68,48" fill="none" stroke={accent} strokeWidth="1.6" />
          <polygon points="110,24 138,48 110,72 82,48" fill={accent} opacity="0.24" stroke={accent} strokeWidth="1" />
          <polygon points="110,36 124,48 110,60 96,48" fill={accent} opacity="0.8" />
        </>
      )}
      {motif === 'grid' && (
        <>
          {[0, 1, 2, 3, 4].map((r) =>
            [0, 1, 2, 3, 4, 5, 6, 7].map((c) => (
              <circle
                key={`${r}-${c}`}
                cx={28 + c * 23}
                cy={16 + r * 16}
                r={(r + c) % 3 === 0 ? 4.2 : 1.8}
                fill={accent}
                opacity={(r + c) % 2 === 0 ? 0.9 : 0.35}
              />
            ))
          )}
        </>
      )}
      {motif === 'wave' && (
        <>
          {[0, 1, 2, 3].map((k) => (
            <path
              key={k}
              d={`M10 ${48 + (k - 1.5) * 10} Q 60 ${14 + k * 8}, 110 ${48 + (k - 1.5) * 8} T 210 ${48 + (k - 1.5) * 10}`}
              fill="none"
              stroke={accent}
              strokeWidth={k === 1 ? 2 : 1}
              opacity={0.4 + k * 0.18}
            />
          ))}
        </>
      )}
    </svg>
  );
}

function MattePosterCard({ item }: { item: PosterItem }) {
  return (
    <div
      className="poster-matte"
      style={{
        padding: '12px',
        color: '#141414',
        display: 'flex',
        flexDirection: 'column',
        gap: '10px',
      }}
    >
      {/* Registration Swatch Bar */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '8px',
          letterSpacing: '0.14em',
          fontWeight: 700,
        }}
      >
        <span>{item.issue}</span>
        <div style={{ display: 'flex', gap: '3px' }}>
          <span style={{ width: '8px', height: '5px', background: '#111' }} />
          <span style={{ width: '8px', height: '5px', background: '#1a3f85' }} />
          <span style={{ width: '8px', height: '5px', background: '#dc2626' }} />
        </div>
      </div>

      {/* Inner Editorial Artwork */}
      <div
        style={{
          background: item.bg,
          color: item.ink,
          padding: '16px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
        }}
      >
        <div style={{ fontSize: '8px', letterSpacing: '0.18em', color: item.accent }}>
          CONTENTS // HARDIK RAWAT
        </div>
        <div
          style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: '18px',
            lineHeight: 1.05,
            color: item.ink,
          }}
        >
          {item.title}
        </div>
        <PosterArtwork motif={item.motif} accent={item.accent} />
        <div style={{ fontSize: '9px', letterSpacing: '0.08em', opacity: 0.85 }}>{item.subtitle}</div>
      </div>

      {/* Bottom Caption & Barcode */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '8.5px',
          fontWeight: 700,
          letterSpacing: '0.06em',
        }}
      >
        <span>{item.metric}</span>
        <span style={{ fontFamily: 'var(--font-mono)', letterSpacing: '-1.5px', fontSize: '10px' }}>
          ||| |||| | |||
        </span>
      </div>
    </div>
  );
}

export function PosterGallery({ scrollProgress }: { scrollProgress: number }) {
  const [swapped, setSwapped] = useState(false);

  const leftList = swapped ? POSTERS_RIGHT : POSTERS_LEFT;
  const rightList = swapped ? POSTERS_LEFT : POSTERS_RIGHT;

  const leftOffset = -scrollProgress * 220;
  const rightOffset = -180 + scrollProgress * 200;

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: '#09090b',
        overflow: 'hidden',
        padding: '0 22px',
      }}
    >
      {/* Two counter-scrolling columns */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '18px',
          height: '100%',
          alignItems: 'start',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            transform: `translateY(${leftOffset}px)`,
            transition: 'transform 0.08s linear',
            paddingTop: '48px',
          }}
        >
          {[...leftList, leftList[0]].map((p, i) => (
            <MattePosterCard key={`l-${p.id}-${i}`} item={p} />
          ))}
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            transform: `translateY(${rightOffset}px)`,
            transition: 'transform 0.08s linear',
            paddingTop: '10px',
          }}
        >
          {[...rightList, rightList[0]].map((p, i) => (
            <MattePosterCard key={`r-${p.id}-${i}`} item={p} />
          ))}
        </div>
      </div>

      {/* Top/Bottom soft fade vignettes */}
      <div
        style={{
          position: 'absolute',
          insetInline: 0,
          top: 0,
          height: '80px',
          background: 'linear-gradient(180deg, #09090b 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          insetInline: 0,
          bottom: 0,
          height: '90px',
          background: 'linear-gradient(0deg, #09090b 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      {/* Floating Glass SWITCH POSTERS Pill */}
      <button
        type="button"
        onClick={() => {
          soundEngine.playClick(640);
          setSwapped((v) => !v);
        }}
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '34px',
          transform: 'translateX(-50%)',
          background: 'rgba(12, 12, 14, 0.8)',
          backdropFilter: 'blur(8px)',
          border: '1px solid rgba(255,255,255,0.28)',
          color: '#f5efe2',
          padding: '8px 16px',
          borderRadius: '999px',
          fontSize: '10px',
          fontWeight: 700,
          letterSpacing: '0.14em',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '7px',
          zIndex: 4,
        }}
      >
        <RotateCw size={12} /> SWITCH POSTERS
      </button>
    </div>
  );
}
