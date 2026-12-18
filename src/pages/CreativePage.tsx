import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Volume2, VolumeX, ArrowDown, ArrowUpRight, FolderOpen, Sparkles } from 'lucide-react';
import {
  PROFILE,
  EXPERIENCE,
  FEATURED_PROJECTS,
  PUBLICATIONS,
  CERTIFICATIONS,
  POSTER_SLIDES,
} from '../data/profile';
import { soundEngine } from '../utils/sound';
import { AsciiCubeCanvas } from '../components/AsciiCubeCanvas';
import { SignalHeatmap } from '../components/SignalHeatmap';
import { TerminalModal } from '../components/TerminalModal';
import { DitherBeamCanvas } from '../components/DitherBeamCanvas';
import { DitherFooterScene } from '../components/DitherFooterScene';
import { CtrlDock } from '../components/CtrlDock';

const OS_CHAPTERS = [
  {
    id: 'SUPPLY_RADAR',
    code: '01 / SUPPLY_RADAR',
    title: 'NODE_RISK_ENGINE :: 200+ SUPPLIERS',
    accent: '#4ade80',
    stats: [
      '271,000+ MT multi-echelon transaction records modeled',
      '10,053 MT critical supply deficits isolated across 200+ nodes',
      '$1.2M+ export fulfillment revenue safeguarded via reallocation',
      'OTIF SLA compliance lifted from 78.4% → 92.6% (-31.8% TAT)',
    ],
  },
  {
    id: 'SUB_12MS_LAKEHOUSE',
    code: '02 / SUB_12MS_LAKEHOUSE',
    title: 'DUCKDB + AZURE BLOB + NEBIUS RAG',
    accent: '#38bdf8',
    stats: [
      'Serverless DuckDB queries over compressed Parquet in <12ms',
      'Automated weekly C-suite KPI briefings via Power Automate',
      '18+ hours/week manual reporting eliminated · -88% cloud compute',
      'Internal RAG & GenAI SQL engine powered by Nebius Token Factory',
    ],
  },
  {
    id: 'PLATT_&_CLIMATE',
    code: '03 / PLATT_&_CLIMATE',
    title: 'CALIBRATED CHURN + NOAA ONI LAG',
    accent: '#f2b705',
    stats: [
      'HistGradientBoostingClassifier with Platt calibration (90-day risk)',
      'WAPE ensemble demand error cut 34.2% → 18.7% (-16.4% buffer)',
      'Open-Meteo + NOAA ONI lag models predict yard halts 16 days ahead',
      '$340K+ idle labor and demurrage losses averted proactively',
    ],
  },
];

const JOURNEY_MILESTONES = [
  {
    year: '2022–26',
    tag: 'VIT // AI & ML',
    note: 'B.Tech CSE (AI & ML) · 8.41 GPA · Built optimization & lakehouse core.',
    rotate: '-3deg',
  },
  {
    year: '2026',
    tag: 'IEEE XPLORE',
    note: 'Published SentimentR (Doc 11502364): 91% accuracy on SARC benchmark.',
    rotate: '2.5deg',
  },
  {
    year: '2026',
    tag: 'VAIGHAI AGRO',
    note: '271K+ MT analyzed, 155K+ shipments, SupplyRadar protecting $1.2M+.',
    rotate: '-2deg',
  },
  {
    year: '2026',
    tag: 'DP-700 + NEBIUS',
    note: 'Microsoft Fabric Data Engineer & Credly Nebius Agentic AI Builder.',
    rotate: '3deg',
  },
];

export function CreativePage() {
  const [ctxPercent, setCtxPercent] = useState(0);
  const [soundOn, setSoundOn] = useState(() => soundEngine.isEnabled());
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [skipTvFilm, setSkipTvFilm] = useState(false);
  const [activeOsIdx, setActiveOsIdx] = useState(0);
  const [posterIdx, setPosterIdx] = useState(0);
  const [journeyOpen, setJourneyOpen] = useState(true);
  const [compacted, setCompacted] = useState(false);
  const [staticFlash, setStaticFlash] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100)));
      setCtxPercent(pct);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleToggleSound = (next: boolean) => {
    soundEngine.setEnabled(next);
    setSoundOn(next);
  };

  const triggerChannelHop = (id: string) => {
    soundEngine.playChannelStatic();
    setStaticFlash(true);
    window.setTimeout(() => setStaticFlash(false), 180);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const ctxColor =
    ctxPercent >= 88 ? '#e03e3e' : ctxPercent >= 62 ? '#f2b705' : '#4ade80';

  const currentOs = OS_CHAPTERS[activeOsIdx];
  const currentPoster = POSTER_SLIDES[posterIdx];

  return (
    <div style={{ position: 'relative', background: 'var(--bg-crt)', color: 'var(--text-main)' }}>
      {/* CRT Global Scanlines, Vignette & Grain */}
      <div
        className="crt-scanlines"
        style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 45, opacity: 0.42 }}
      />
      <div
        className="crt-vignette"
        style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 45 }}
      />
      <div
        className="crt-grain"
        style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 44, opacity: 0.35 }}
      />
      {staticFlash && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 70,
            pointerEvents: 'none',
            background:
              'repeating-linear-gradient(0deg, rgba(255,255,255,0.22) 0px, rgba(0,0,0,0.4) 3px)',
          }}
        />
      )}

      {/* Sticky Top CTX Context Progress Bar */}
      <div
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 55,
          background: 'rgba(13, 13, 13, 0.92)',
          backdropFilter: 'blur(6px)',
          borderBottom: '1px solid var(--hairline)',
          padding: '6px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          fontSize: '10px',
          letterSpacing: '0.1em',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ color: ctxColor, fontWeight: 700 }}>
            CTX {String(ctxPercent).padStart(3, '0')} / 100
          </span>
          <span style={{ color: 'var(--text-muted)' }}>
            · {ctxPercent >= 90 ? 'COMPACTING SYSTEM MEMORY...' : 'WORKING MEMORY'}
          </span>
        </div>

        <div
          style={{
            flex: 1,
            maxWidth: '320px',
            height: '5px',
            background: 'rgba(255,255,255,0.08)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${ctxPercent}%`,
              height: '100%',
              background: ctxColor,
              transition: 'width 0.1s linear, background-color 0.25s',
            }}
          />
        </div>
      </div>

      {/* ============================================================
          TOP BROADCAST HEADER & HERO
         ============================================================ */}
      <section style={{ borderBottom: '1px solid var(--hairline)' }}>
        {/* Header Bar */}
        <header
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            borderBottom: '1px solid var(--hairline)',
          }}
        >
          {/* Left Telemetry */}
          <div
            style={{
              padding: '12px 16px',
              borderRight: '1px solid var(--hairline)',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
            }}
          >
            <Link
              to="/"
              style={{
                background: 'var(--amber)',
                color: '#0d0d0d',
                fontFamily: 'var(--font-pixel)',
                fontWeight: 800,
                fontSize: '18px',
                padding: '6px 9px',
                flexShrink: 0,
              }}
            >
              {PROFILE.monogram}
            </Link>
            <div style={{ fontSize: '10px', lineHeight: 1.5, letterSpacing: '0.06em' }}>
              {PROFILE.heroTelemetry.map((row) => (
                <div key={row.label}>
                  <span style={{ color: 'var(--text-muted)' }}>{row.label}: </span>
                  <span style={{ color: row.label === 'UPLINK' ? 'var(--phosphor)' : '#eae6df' }}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Center Nav */}
          <nav
            style={{
              padding: '12px 16px',
              borderRight: '1px solid var(--hairline)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '20px',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.1em',
            }}
          >
            <Link
              to="/minimal"
              onClick={() => soundEngine.playClick()}
              style={{ color: '#eae6df', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              MINIMAL <ArrowUpRight size={13} />
            </Link>
            <Link
              to="/arcade"
              onClick={() => soundEngine.playChannelStatic()}
              style={{ color: 'var(--amber)' }}
            >
              ARCADE
            </Link>
            <button
              type="button"
              onClick={() => triggerChannelHop('footer-arcade')}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#eae6df',
                fontWeight: 700,
                fontSize: '12px',
                letterSpacing: '0.1em',
                padding: 0,
              }}
            >
              CONTACT
            </button>
          </nav>

          {/* Right Feature Card + ON AIR */}
          <div
            style={{
              padding: '12px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '10px',
            }}
          >
            <a
              href={PUBLICATIONS[0].url}
              target="_blank"
              rel="noreferrer"
              style={{
                background: 'rgba(242, 183, 5, 0.12)',
                border: '1px solid var(--amber)',
                padding: '6px 10px',
                fontSize: '10px',
                lineHeight: 1.4,
              }}
            >
              <div style={{ color: 'var(--amber)', fontWeight: 700 }}>
                PUBLISHED &amp; CERTIFIED
              </div>
              <div style={{ color: '#eae6df' }}>IEEE · DP-700 · NEBIUS ↗</div>
            </a>

            <div
              style={{
                background: 'rgba(224, 62, 62, 0.15)',
                border: '1px solid var(--crimson)',
                color: '#ff6b6b',
                padding: '4px 8px',
                fontSize: '10px',
                fontWeight: 700,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                flexShrink: 0,
              }}
            >
              <span
                className="animate-live"
                style={{
                  width: '7px',
                  height: '7px',
                  borderRadius: '999px',
                  background: '#ff4757',
                  display: 'inline-block',
                }}
              />
              ON AIR
            </div>
          </div>
        </header>

        {/* Scrolling Array Ticker */}
        <div
          style={{
            borderBottom: '1px solid var(--hairline)',
            background: '#111111',
            overflow: 'hidden',
            padding: '7px 0',
            fontSize: '11px',
            color: 'var(--amber)',
            letterSpacing: '0.1em',
          }}
        >
          <div className="ticker-track">
            <span style={{ paddingRight: '28px' }}>{PROFILE.tickerText}</span>
            <span style={{ paddingRight: '28px' }}>{PROFILE.tickerText}</span>
          </div>
        </div>

        {/* 3-Column Hero */}
        <div
          style={{
            maxWidth: '1320px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '20px',
            padding: '28px 20px 36px',
            alignItems: 'center',
          }}
        >
          {/* Left: Interactive Retro Macintosh -> HR-CODE Modal */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick(740);
                setTerminalOpen(true);
              }}
              style={{
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid var(--hairline)',
                padding: '18px 24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px',
                transition: 'border-color 0.2s, transform 0.2s',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--amber)';
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--hairline)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              {/* Pixel Retro Mac Illustration */}
              <svg width="110" height="126" viewBox="0 0 22 25" aria-label="Interactive retro terminal computer">
                <rect x="2" y="1" width="18" height="21" rx="1" fill="#d9cfc0" />
                <rect x="3" y="2" width="16" height="19" fill="#c7bba8" />
                <rect x="4" y="3" width="14" height="11" fill="#171717" />
                <rect x="5" y="4" width="12" height="9" fill="#132219" />
                <rect x="6" y="6" width="5" height="1" fill="#4ade80" />
                <rect x="6" y="8" width="8" height="1" fill="#f2b705" />
                <rect x="6" y="10" width="3" height="1" fill="#38bdf8" />
                <rect x="11" y="17" width="6" height="1" fill="#444" />
                <rect x="4" y="17" width="2" height="2" fill="#e06c50" />
                <rect x="3" y="22" width="16" height="2" fill="#9c907f" />
              </svg>
              <span
                style={{
                  background: 'var(--amber)',
                  color: '#0d0d0d',
                  fontSize: '10px',
                  fontWeight: 800,
                  padding: '4px 10px',
                  letterSpacing: '0.1em',
                }}
              >
                ◀ CLICK ME · OPEN HR-CODE
              </span>
            </button>
            <div style={{ fontSize: '10px', color: 'var(--text-muted)', textAlign: 'center' }}>
              LOCAL CLI SESSION · NO API COST
            </div>
          </div>

          {/* Center: Title + Bio Manifesto + GitHub Signal Log */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ fontSize: '10px', color: 'var(--amber)', letterSpacing: '0.14em' }}>
              ONE CHANNEL. ENGINEER OF RECORD.
            </div>

            <h1
              className="pixel-stripes"
              style={{
                margin: 0,
                fontFamily: 'var(--font-pixel)',
                fontSize: 'clamp(34px, 5vw, 56px)',
                lineHeight: 0.98,
                letterSpacing: '-0.02em',
              }}
            >
              HARDIK RAWAT
            </h1>

            <p
              style={{
                margin: 0,
                fontSize: '13px',
                lineHeight: 1.7,
                color: '#dfd9ce',
              }}
            >
              {PROFILE.bioManifesto}
            </p>

            <SignalHeatmap />
          </div>

          {/* Right: 3D ASCII Wireframe Cube + Audio + Tune In */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <AsciiCubeCanvas />

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="button"
                onClick={() => handleToggleSound(!soundOn)}
                style={{
                  flex: 1,
                  background: 'transparent',
                  border: '1px solid var(--hairline)',
                  color: soundOn ? 'var(--phosphor)' : 'var(--text-muted)',
                  padding: '10px 12px',
                  fontSize: '11px',
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                }}
              >
                {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
                {soundOn ? 'SOUND ON' : 'SOUND OFF'}
              </button>

              <button
                type="button"
                onClick={() => triggerChannelHop('ch-01')}
                style={{
                  flex: 1,
                  background: 'var(--amber)',
                  color: '#0d0d0d',
                  border: 'none',
                  padding: '10px 14px',
                  fontSize: '11px',
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                }}
              >
                TUNE IN <ArrowDown size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================
          CH 01 — TELEVISION TRANSMISSION & MOVEMENT I: HR-OS_v3.1
         ============================================================ */}
      <section
        id="ch-01"
        style={{
          padding: '48px 20px',
          background: 'linear-gradient(180deg, #161411 0%, #192634 100%)',
          borderBottom: '1px solid var(--hairline)',
        }}
      >
        <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '18px',
              flexWrap: 'wrap',
              gap: '10px',
            }}
          >
            <div style={{ fontSize: '11px', color: 'var(--amber)', letterSpacing: '0.12em' }}>
              CH 01 // MOVEMENT I · SPECIMEN 01 — {EXPERIENCE[0].company.toUpperCase()}
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playChannelStatic();
                setSkipTvFilm((v) => !v);
              }}
              style={{
                background: 'rgba(242,183,5,0.12)',
                border: '1px solid var(--amber)',
                color: 'var(--amber)',
                padding: '6px 12px',
                fontSize: '11px',
                fontWeight: 700,
              }}
            >
              {skipTvFilm ? '↺ SHOW CRT BEZEL' : '▸▸ SKIP THE FILM'}
            </button>
          </div>

          {/* Outer Retro Bronze TV Frame */}
          <div
            style={{
              background: skipTvFilm ? 'transparent' : '#3a2e22',
              border: skipTvFilm ? 'none' : '4px solid #594735',
              padding: skipTvFilm ? '0' : '18px',
              boxShadow: skipTvFilm ? 'none' : '0 24px 70px rgba(0,0,0,0.75)',
              display: 'grid',
              gridTemplateColumns: skipTvFilm ? '1fr' : '1fr 86px',
              gap: '16px',
            }}
          >
            {/* Slate Blue HR-OS_v3.1 Screen */}
            <div
              style={{
                background: 'var(--slate-os)',
                border: '2px solid rgba(56, 189, 248, 0.38)',
                overflow: 'hidden',
              }}
            >
              {/* OS Top Bar with subtle Devanagari accent */}
              <div
                style={{
                  background: '#13202e',
                  borderBottom: '1px solid rgba(56, 189, 248, 0.25)',
                  padding: '8px 14px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontSize: '11px',
                  flexWrap: 'wrap',
                  gap: '8px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: 'var(--phosphor)', fontWeight: 700 }}>HR-OS_v3.1</span>
                  <span
                    style={{
                      fontFamily: 'var(--font-devanagari)',
                      color: 'var(--cyan)',
                      fontSize: '12px',
                    }}
                  >
                    पोर्टफोलियो
                  </span>
                </div>
                <span style={{ color: 'var(--text-muted)' }}>
                  {EXPERIENCE[0].role} · {EXPERIENCE[0].period}
                </span>
              </div>

              {/* Left Chapter Rail + Main Telemetry */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                }}
              >
                {/* Chapter Rail */}
                <div
                  style={{
                    borderRight: '1px solid rgba(255,255,255,0.1)',
                    padding: '16px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px',
                    background: 'rgba(13, 21, 31, 0.45)',
                  }}
                >
                  <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginBottom: '4px' }}>
                    SELECT PRODUCTION MODULE
                  </div>
                  {OS_CHAPTERS.map((chap, idx) => {
                    const active = idx === activeOsIdx;
                    return (
                      <button
                        key={chap.id}
                        type="button"
                        onClick={() => {
                          soundEngine.playClick(580);
                          setActiveOsIdx(idx);
                        }}
                        style={{
                          textAlign: 'left',
                          padding: '10px 12px',
                          border: active
                            ? `1px solid ${chap.accent}`
                            : '1px solid rgba(255,255,255,0.1)',
                          background: active ? 'rgba(255,255,255,0.08)' : 'transparent',
                          color: active ? chap.accent : '#cbd5e1',
                          fontSize: '11px',
                          fontWeight: active ? 700 : 500,
                        }}
                      >
                        {active ? '▶ ' : '  '}
                        {chap.code}
                      </button>
                    );
                  })}
                </div>

                {/* Active Module Readout */}
                <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ fontSize: '11px', color: currentOs.accent, fontWeight: 700 }}>
                    {currentOs.title}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {currentOs.stats.map((line) => (
                      <div
                        key={line}
                        style={{
                          fontSize: '12px',
                          lineHeight: 1.55,
                          paddingLeft: '10px',
                          borderLeft: `2px solid ${currentOs.accent}`,
                          color: '#e2e8f0',
                        }}
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: '6px' }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '10px',
                        color: 'var(--phosphor)',
                        marginBottom: '4px',
                      }}
                    >
                      <span>OPERATIONAL SLA COMPLIANCE</span>
                      <span>92.6% OTIF</span>
                    </div>
                    <div style={{ height: '7px', background: 'rgba(255,255,255,0.1)' }}>
                      <div style={{ width: '92.6%', height: '100%', background: 'var(--phosphor)' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Dual Rotary TV Dials (shown when TV Bezel visible) */}
            {!skipTvFilm && (
              <div
                style={{
                  background: '#2c2219',
                  border: '1px solid #4a3b2c',
                  padding: '16px 10px',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '22px',
                }}
              >
                {[0, 1].map((dial) => (
                  <button
                    key={dial}
                    type="button"
                    title="Switch OS Channel"
                    onClick={() => {
                      soundEngine.playChannelStatic();
                      setActiveOsIdx((v) => (v + 1) % OS_CHAPTERS.length);
                    }}
                    style={{
                      width: '52px',
                      height: '52px',
                      borderRadius: '999px',
                      background: 'radial-gradient(circle, #44372b 0%, #1b1611 75%)',
                      border: '2px solid #7c6751',
                      position: 'relative',
                    }}
                  >
                    <span
                      style={{
                        position: 'absolute',
                        top: '6px',
                        left: '50%',
                        width: '3px',
                        height: '14px',
                        background: 'var(--amber)',
                        transform: `translateX(-50%) rotate(${activeOsIdx * 45 + dial * 25}deg)`,
                        transformOrigin: 'bottom center',
                      }}
                    />
                  </button>
                ))}
                <span style={{ fontSize: '9px', color: '#c4b39e', textAlign: 'center' }}>
                  CH DIAL
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================
          CH 02 — SPLIT POSTER ARCHIVE & COBALT BLUEPRINT
         ============================================================ */}
      <section
        id="ch-02"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          borderBottom: '1px solid var(--hairline)',
        }}
      >
        {/* Left: Poster Deck */}
        <div
          style={{
            background: '#161618',
            padding: '44px 24px',
            borderRight: '1px solid var(--hairline)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '20px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)', letterSpacing: '0.1em' }}>
              POSTER ARCHIVE // {posterIdx + 1} OF {POSTER_SLIDES.length}
            </span>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick(640);
                setPosterIdx((i) => (i + 1) % POSTER_SLIDES.length);
              }}
              style={{
                background: 'var(--amber)',
                color: '#0d0d0d',
                border: 'none',
                padding: '6px 12px',
                fontSize: '11px',
                fontWeight: 800,
              }}
            >
              SWITCH POSTERS ↻
            </button>
          </div>

          <div
            style={{
              background: currentPoster.bg,
              border: `2px solid ${currentPoster.accent}`,
              padding: '32px 24px',
              minHeight: '280px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 20px 50px rgba(0,0,0,0.55)',
            }}
          >
            <div style={{ fontSize: '10px', color: currentPoster.accent, letterSpacing: '0.14em' }}>
              {currentPoster.tag}
            </div>
            <div>
              <h3
                style={{
                  margin: '12px 0 10px',
                  fontFamily: 'var(--font-pixel)',
                  fontSize: 'clamp(28px, 4vw, 42px)',
                  color: '#fff',
                }}
              >
                {currentPoster.title}
              </h3>
              <p style={{ margin: 0, fontSize: '13px', color: '#e2e8f0', lineHeight: 1.55 }}>
                {currentPoster.subtitle}
              </p>
            </div>
            <div
              style={{
                marginTop: '20px',
                paddingTop: '12px',
                borderTop: '1px solid rgba(255,255,255,0.18)',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '11px',
                color: currentPoster.accent,
                fontWeight: 700,
                flexWrap: 'wrap',
                gap: '8px',
              }}
            >
              <span>{currentPoster.metric}</span>
              <span>{currentPoster.code}</span>
            </div>
          </div>

          {/* Poster selector pills */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {POSTER_SLIDES.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick(500);
                  setPosterIdx(idx);
                }}
                style={{
                  background: idx === posterIdx ? p.accent : 'transparent',
                  color: idx === posterIdx ? '#0d0d0d' : 'var(--text-muted)',
                  border: `1px solid ${idx === posterIdx ? p.accent : 'var(--hairline)'}`,
                  padding: '4px 8px',
                  fontSize: '10px',
                  fontWeight: 700,
                }}
              >
                {p.title}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Cobalt Blueprint Schematic */}
        <div
          className="blueprint-grid"
          style={{
            padding: '44px 28px',
            color: '#ffffff',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '22px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', opacity: 0.9 }}>
            <span>DIAGRAM_26-A // ARCHITECTURE</span>
            <span>SCALE 1:100</span>
          </div>

          <div>
            <h2
              style={{
                margin: '0 0 14px 0',
                fontFamily: 'var(--font-pixel)',
                fontSize: 'clamp(22px, 3.2vw, 34px)',
                lineHeight: 1.15,
              }}
            >
              I BUILD FULL-STACK SYSTEMS FROM FIRST PRINCIPLES.
            </h2>
            <p style={{ margin: 0, fontSize: '13px', lineHeight: 1.7, color: '#dbeafe' }}>
              Starting from {PROFILE.education.school} ({PROFILE.education.degree}, GPA{' '}
              {PROFILE.education.gpa}), I learned quickly that good models fail on bad infrastructure.
              Whether optimizing multi-echelon freight or squeezing latency out of agent loops, every
              layer from physical compute to UX matters.
            </p>
          </div>

          {/* Verified Credentials Schematic Box */}
          <div
            style={{
              border: '1px dashed rgba(255,255,255,0.55)',
              padding: '16px',
              background: 'rgba(6, 26, 64, 0.45)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              fontSize: '12px',
            }}
          >
            {CERTIFICATIONS.map((cert) => (
              <a
                key={cert.code}
                href={cert.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  borderBottom: '1px solid rgba(255,255,255,0.14)',
                  paddingBottom: '8px',
                  gap: '10px',
                }}
              >
                <span>
                  <strong>{cert.name}</strong> ({cert.code})
                </span>
                <span style={{ color: '#93c5fd', flexShrink: 0 }}>VERIFY ↗</span>
              </a>
            ))}
            <a
              href={PUBLICATIONS[0].url}
              target="_blank"
              rel="noreferrer"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '10px',
              }}
            >
              <span>
                <strong>IEEE Xplore:</strong> {PUBLICATIONS[0].title}
              </span>
              <span style={{ color: '#ffd447', flexShrink: 0 }}>91% SARC ↗</span>
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================
          CH 03 — MOVEMENT II: VIOLET SHOWCASE & JOURNEY.MD
         ============================================================ */}
      <section
        id="ch-03"
        className="violet-canvas"
        style={{
          padding: '56px 20px',
          borderBottom: '1px solid var(--hairline)',
        }}
      >
        <div style={{ maxWidth: '1220px', margin: '0 auto' }}>
          <div style={{ fontSize: '11px', color: '#e9d5ff', letterSpacing: '0.14em', marginBottom: '10px' }}>
            CH 03 // MOVEMENT II · SHIPPED SYSTEMS
          </div>
          <h2
            style={{
              margin: '0 0 28px 0',
              fontFamily: 'var(--font-pixel)',
              fontSize: 'clamp(28px, 4.5vw, 48px)',
              color: '#ffffff',
            }}
          >
            I BUILT AGENTIC &amp; DATA SYSTEMS.
          </h2>

          {/* Featured Project Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '18px',
              marginBottom: '40px',
            }}
          >
            {FEATURED_PROJECTS.map((proj) => (
              <article
                key={proj.slug}
                style={{
                  background: 'rgba(15, 10, 28, 0.85)',
                  border: `1px solid ${proj.accent}`,
                  padding: '20px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '14px',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontSize: '10px',
                      color: proj.accent,
                      marginBottom: '8px',
                    }}
                  >
                    <span>{proj.channelCode}</span>
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer">
                        GITHUB ↗
                      </a>
                    )}
                  </div>
                  <h3 style={{ margin: '0 0 8px', fontSize: '16px', color: '#ffffff' }}>
                    {proj.title}
                  </h3>
                  <p style={{ margin: 0, fontSize: '12px', color: '#d8b4fe', lineHeight: 1.55 }}>
                    {proj.summary}
                  </p>
                </div>

                <div>
                  <div
                    style={{
                      fontSize: '11px',
                      fontWeight: 700,
                      color: proj.accent,
                      marginBottom: '10px',
                    }}
                  >
                    {proj.metric}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          fontSize: '10px',
                          padding: '2px 7px',
                          background: 'rgba(255,255,255,0.07)',
                          color: '#f3e8ff',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Telemetry Symbol Streams */}
          <div
            style={{
              textAlign: 'center',
              fontSize: '12px',
              color: '#c084fc',
              letterSpacing: '0.28em',
              marginBottom: '26px',
              overflow: 'hidden',
              whiteSpace: 'nowrap',
            }}
          >
            10101010 ∿∿∿ ◇◇◇ 10101010 ∿∿∿ ◇◇◇ 10101010 ∿∿∿ ◇◇◇
          </div>

          <p
            style={{
              textAlign: 'center',
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(20px, 3vw, 30px)',
              color: '#ffffff',
              margin: '0 auto 32px',
              maxWidth: '720px',
            }}
          >
            and while making all of this, I started{' '}
            <span style={{ color: 'var(--amber)', fontStyle: 'italic' }}>falling in love</span> with
            making latency disappear.
          </p>

          {/* Tactile JOURNEY.MD Folder + Polaroid Milestones */}
          <div
            style={{
              maxWidth: '880px',
              margin: '0 auto',
              background: '#e8dcc8',
              color: '#1b1815',
              borderTop: '10px solid #e06c50',
              padding: '22px',
              boxShadow: '0 22px 60px rgba(0,0,0,0.6)',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                borderBottom: '1px solid rgba(0,0,0,0.15)',
                paddingBottom: '12px',
                marginBottom: journeyOpen ? '20px' : '0',
              }}
            >
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 800 }}>
                <FolderOpen size={18} color="#e06c50" />
                <span>JOURNEY.MD</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick(560);
                  setJourneyOpen((v) => !v);
                }}
                style={{
                  background: '#1b1815',
                  color: '#e8dcc8',
                  border: 'none',
                  padding: '5px 12px',
                  fontSize: '11px',
                  fontWeight: 700,
                }}
              >
                {journeyOpen ? '▾ CLOSE' : '▸ OPEN'}
              </button>
            </div>

            {journeyOpen && (
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
                  gap: '16px',
                }}
              >
                {JOURNEY_MILESTONES.map((m) => (
                  <div
                    key={m.tag}
                    style={{
                      background: '#ffffff',
                      padding: '12px 12px 16px',
                      boxShadow: '0 8px 18px rgba(0,0,0,0.18)',
                      transform: `rotate(${m.rotate})`,
                    }}
                  >
                    <div
                      style={{
                        background: '#141414',
                        color: 'var(--amber)',
                        padding: '18px 10px',
                        fontFamily: 'var(--font-pixel)',
                        fontSize: '11px',
                        marginBottom: '10px',
                        textAlign: 'center',
                      }}
                    >
                      {m.year}
                      <div style={{ color: '#fff', fontSize: '10px', marginTop: '4px' }}>{m.tag}</div>
                    </div>
                    <div style={{ fontSize: '11px', lineHeight: 1.5, color: '#27272a' }}>{m.note}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ============================================================
          CH 04 — MEMORY COMPACTION (CTX 097–100)
         ============================================================ */}
      <section
        id="ch-04"
        style={{
          padding: '64px 20px',
          background: compacted
            ? 'radial-gradient(circle at center, #e5e7eb 0%, #cbd5e1 100%)'
            : 'linear-gradient(180deg, #1b1f24 0%, #0f1419 100%)',
          color: compacted ? '#111827' : '#eae6df',
          borderBottom: '1px solid var(--hairline)',
          position: 'relative',
          overflow: 'hidden',
          transition: 'background 0.4s ease',
        }}
      >
        {/* Subtle floating signal tags */}
        <div
          style={{
            maxWidth: '920px',
            margin: '0 auto',
            textAlign: 'center',
            position: 'relative',
            zIndex: 2,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '11px',
              color: compacted ? '#0f172a' : '#4ade80',
              border: `1px solid ${compacted ? '#334155' : '#4ade80'}`,
              padding: '4px 10px',
              marginBottom: '20px',
            }}
          >
            <Sparkles size={13} />
            <span>CH 99 // CTX: COMPACTING SYSTEM MEMORY</span>
          </div>

          <div
            className={compacted ? '' : 'animate-vortex'}
            style={{
              width: '120px',
              height: '120px',
              margin: '0 auto 24px',
              borderRadius: '999px',
              border: compacted ? '3px solid #0f172a' : '2px dashed var(--amber)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-pixel)',
              fontSize: '18px',
              color: compacted ? '#0f172a' : '#4ade80',
              background: compacted
                ? 'rgba(15, 23, 42, 0.08)'
                : 'radial-gradient(circle, rgba(74,222,128,0.22), rgba(242,183,5,0.08), transparent)',
            }}
          >
            {compacted ? 'SIGNAL' : 'CTX 099'}
          </div>

          <h2
            style={{
              margin: '0 auto 14px',
              maxWidth: '680px',
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(22px, 3.6vw, 36px)',
              lineHeight: 1.25,
            }}
          >
            this might be a lot of metrics. so let&apos;s fix that with one clear signal.
          </h2>

          <p
            style={{
              margin: '0 auto 24px',
              maxWidth: '600px',
              fontSize: '12px',
              opacity: 0.85,
              lineHeight: 1.65,
            }}
          >
            92.6% OTIF · &lt;12ms DuckDB · 250+ tok/s Nebius Inference · 10M+ Lakehouse Rows ·
            $1.2M+ Protected · 91% IEEE SARC
          </p>

          <button
            type="button"
            onClick={() => {
              soundEngine.playChannelStatic();
              setCompacted((v) => !v);
            }}
            style={{
              background: compacted ? '#0f172a' : 'var(--amber)',
              color: compacted ? '#ffffff' : '#0d0d0d',
              border: 'none',
              padding: '10px 18px',
              fontWeight: 800,
              fontSize: '11px',
              letterSpacing: '0.08em',
            }}
          >
            {compacted ? '↺ RESTORE DARK CRT' : '⚡ COMPACT CONTEXT MEMORY'}
          </button>
        </div>
      </section>

      {/* ============================================================
          CH 05 — MOVEMENT III: DITHERED ENERGY SCOPE ("THE LESSON AND THE SIGNAL")
         ============================================================ */}
      <section
        id="ch-05"
        style={{
          padding: '56px 20px',
          background: '#08090c',
          borderBottom: '1px solid var(--hairline)',
        }}
      >
        <div style={{ maxWidth: '1020px', margin: '0 auto' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: '16px',
              flexWrap: 'wrap',
              gap: '10px',
            }}
          >
            <div>
              <div style={{ fontSize: '11px', color: 'var(--cyan)', letterSpacing: '0.12em' }}>
                CH 05 // MOVEMENT III · THE LESSON AND THE SIGNAL
              </div>
              <h2
                style={{
                  margin: '6px 0 0',
                  fontFamily: 'var(--font-serif)',
                  fontSize: 'clamp(22px, 3vw, 32px)',
                  color: '#ffffff',
                }}
              >
                turn raw operational noise into real-time signal.
              </h2>
            </div>
            <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
              HOVER OR CLICK SCOPE FOR OVERDRIVE
            </span>
          </div>

          <DitherBeamCanvas />
        </div>
      </section>

      {/* ============================================================
          CH 06 — DITHERED ARCADE FOOTER
         ============================================================ */}
      <footer
        id="footer-arcade"
        style={{
          position: 'relative',
          minHeight: '490px',
          padding: '48px 24px 86px',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <DitherFooterScene />

        <div
          style={{
            position: 'relative',
            zIndex: 5,
            maxWidth: '1220px',
            width: '100%',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '32px',
            alignItems: 'center',
          }}
        >
          {/* Left: Credits + Sleeping Pixel Cat ("Paws") */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            <div style={{ fontSize: '11px', lineHeight: 1.7 }}>
              <div style={{ color: '#ffd447', fontWeight: 700, letterSpacing: '0.1em' }}>
                WITH THANKS
              </div>
              <div style={{ color: '#f8fafc' }}>Vaighai Agro Products Ltd.</div>
              <div style={{ color: '#f8fafc' }}>VIT · IEEE Xplore · Nebius Academy</div>
            </div>

            {/* Pixel Orange Cat */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <svg width="56" height="40" viewBox="0 0 14 10" aria-hidden="true">
                <rect x="2" y="4" width="8" height="5" fill="#fb923c" />
                <rect x="8" y="2" width="4" height="4" fill="#fb923c" />
                <rect x="8" y="1" width="1" height="1" fill="#fb923c" />
                <rect x="11" y="1" width="1" height="1" fill="#fb923c" />
                <rect x="9" y="3" width="1" height="1" fill="#0f172a" />
                <rect x="11" y="3" width="1" height="1" fill="#0f172a" />
                <rect x="0" y="5" width="2" height="1" fill="#ea580c" />
                <rect x="1" y="4" width="1" height="1" fill="#ea580c" />
              </svg>
              <span style={{ fontSize: '10px', color: '#fde68a' }}>
                PAWS.SYS // ZZZ...
              </span>
            </div>
          </div>

          {/* Center: Interactive CH 06 ARCADE Cabinet */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => {
                soundEngine.playChannelStatic();
                navigate('/arcade');
              }}
              className="animate-float"
              style={{
                background: '#3d3325',
                border: '3px solid #ffd447',
                padding: '16px 22px',
                color: '#ffd447',
                textAlign: 'center',
                boxShadow: '0 18px 40px rgba(0,0,0,0.75)',
              }}
            >
              <div
                style={{
                  background: '#090d16',
                  border: '2px solid #94a3b8',
                  padding: '16px 20px',
                  marginBottom: '12px',
                  fontFamily: 'var(--font-pixel)',
                  fontSize: '13px',
                }}
              >
                CH 06 ARCADE
                <div style={{ fontSize: '10px', color: '#4ade80', marginTop: '6px' }}>
                  ▶ PLAY TOKEN ROUTER
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
                <span style={{ width: '10px', height: '10px', borderRadius: '999px', background: '#ef4444' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '999px', background: '#38bdf8' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '999px', background: '#4ade80' }} />
              </div>
            </button>
          </div>

          {/* Right: Staggered Bright Yellow Sign-Off Links */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: '7px',
              fontSize: '13px',
              fontWeight: 700,
            }}
          >
            {[
              { label: 'email', href: `mailto:${PROFILE.contacts.email}`, offset: '0px' },
              { label: 'github', href: PROFILE.contacts.github, offset: '24px' },
              { label: 'linkedin', href: PROFILE.contacts.linkedin, offset: '8px' },
              { label: 'ieee paper', href: PUBLICATIONS[0].url, offset: '32px' },
              { label: 'credly badge', href: CERTIFICATIONS[1].url, offset: '12px' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: '#fde047',
                  marginRight: item.offset,
                  textShadow: '0 0 12px rgba(253, 224, 71, 0.5)',
                }}
              >
                {item.label} ↗
              </a>
            ))}
            <Link
              to="/resume"
              style={{
                color: '#fde047',
                marginRight: '26px',
                textShadow: '0 0 12px rgba(253, 224, 71, 0.5)',
              }}
            >
              résumé ↗
            </Link>
            <Link
              to="/minimal"
              style={{
                color: '#fde047',
                marginRight: '6px',
                textShadow: '0 0 12px rgba(253, 224, 71, 0.5)',
              }}
            >
              /minimal →
            </Link>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#fde047',
                fontWeight: 700,
                fontSize: '13px',
                padding: 0,
                marginRight: '18px',
                textShadow: '0 0 12px rgba(253, 224, 71, 0.5)',
              }}
            >
              scroll to top ↑
            </button>
          </div>
        </div>

        {/* Bottom Display Signature */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            maxWidth: '1220px',
            width: '100%',
            margin: '36px auto 0',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <span style={{ fontSize: '11px', color: '#e2e8f0' }}>
            {PROFILE.contacts.phone} · {PROFILE.contacts.email}
          </span>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontWeight: 700,
              fontSize: 'clamp(28px, 5vw, 48px)',
              color: '#fde047',
              letterSpacing: '-0.03em',
              lineHeight: 1,
            }}
          >
            HARDIK RAWAT.
          </div>
        </div>
      </footer>

      {/* Bottom-Right Persistent Continued Indicator */}
      {ctxPercent < 96 && (
        <div
          style={{
            position: 'fixed',
            right: '16px',
            bottom: '16px',
            zIndex: 50,
            fontSize: '10px',
            color: 'var(--text-muted)',
            background: 'rgba(13, 13, 13, 0.85)',
            border: '1px solid var(--hairline)',
            padding: '4px 8px',
            letterSpacing: '0.1em',
            pointerEvents: 'none',
          }}
        >
          continued ︾
        </div>
      )}

      {/* Persistent Floating CTRL Menu */}
      <CtrlDock
        soundOn={soundOn}
        onToggleSound={handleToggleSound}
        onReachOut={() => triggerChannelHop('footer-arcade')}
      />

      {/* Interactive HR-CODE Local Terminal Modal */}
      <TerminalModal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </div>
  );
}
