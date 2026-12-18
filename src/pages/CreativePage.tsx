import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Volume2, VolumeX, ArrowDown, ArrowUpRight, FolderOpen } from 'lucide-react';
import {
  PROFILE,
  EXPERIENCE,
  PUBLICATIONS,
  CERTIFICATIONS,
} from '../data/profile';
import { soundEngine } from '../utils/sound';
import { CrtOverlay } from '../components/CrtOverlay';
import { AsciiCubeCanvas } from '../components/AsciiCubeCanvas';
import { SignalHeatmap } from '../components/SignalHeatmap';
import { TerminalModal } from '../components/TerminalModal';
import { PosterGallery } from '../components/PosterGallery';
import { ProjectShowcaseStage } from '../components/ProjectShowcase';
import { SHOWCASE_SLIDES } from '../data/showcase';
import { CrackVortexCanvas } from '../components/CrackVortexCanvas';
import { DitherBeamCanvas } from '../components/DitherBeamCanvas';
import { DitherFooterScene } from '../components/DitherFooterScene';
import { CtrlDock } from '../components/CtrlDock';

const OS_SPECIMENS = [
  {
    id: 'SUPPLY_RADAR',
    label: '01 / SUPPLY_RADAR',
    timecode: '00:18:05',
    before: 'Eventually, the ',
    hi1: '200+ vendor network',
    mid: ' ended up on the operating table. Using ',
    hi2: 'SupplyRadar',
    after:
      ', I tracked 271,000+ MT of multi-echelon records, isolated 10,053 MT of deficits, and safeguarded $1.2M+ in export revenue.',
    metric: 'OTIF SLA 78.4% → 92.6% · -31.8% TAT',
  },
  {
    id: 'SUB_12MS_LAKEHOUSE',
    label: '02 / DUCKDB_RAG',
    timecode: '00:21:51',
    before: 'Manual executive sheets burned ',
    hi1: '18+ hours every week',
    mid: '. I replaced them with ',
    hi2: 'DuckDB + Nebius RAG',
    after:
      ' — querying compressed Parquet in sub-12ms, cutting cloud compute costs by 88%, and adding AST-validated SQL answers.',
    metric: 'SUB-12MS P50 · -88% COMPUTE COST',
  },
  {
    id: 'PLATT_&_CLIMATE',
    label: '03 / PLATT_NOAA',
    timecode: '00:26:14',
    before: 'Unseen disruption causes ',
    hi1: 'silent fulfillment stalls',
    mid: '. Pairing ',
    hi2: 'Platt-calibrated risk + NOAA ONI',
    after:
      ' forecasts 90-day supplier drop-offs and outdoor drying yard halts 16 days ahead — averting $340K+ in demurrage.',
    metric: 'WAPE ERROR 34.2% → 18.7% · $340K+ SAVED',
  },
];

const POLAROID_STACK = [
  {
    src: '/art/polaroid-lab.jpg',
    caption: 'VIT AI & ML · 2022–26',
    sub: '8.41 GPA · Optimization & Systems',
    rot: '-7deg',
    offsetX: '-36%',
    offsetY: '-118px',
  },
  {
    src: '/art/polaroid-desk.jpg',
    caption: 'IEEE & VAIGHAI · 2026',
    sub: 'SentimentR 91% · 271K+ MT Live',
    rot: '1deg',
    offsetX: '0%',
    offsetY: '-148px',
  },
  {
    src: '/art/os-hand.jpg',
    caption: 'DP-700 & NEBIUS · 2026',
    sub: 'Lakehouse + 250 tok/s Agents',
    rot: '7deg',
    offsetX: '36%',
    offsetY: '-114px',
  },
];

function computeRunwayProgress(el: HTMLElement | null): number {
  if (!el) return 0;
  const rect = el.getBoundingClientRect();
  const total = rect.height - window.innerHeight;
  if (total <= 0) return 0;
  return Math.max(0, Math.min(1, -rect.top / total));
}

export function CreativePage() {
  const [ctxPercent, setCtxPercent] = useState(0);
  const [soundOn, setSoundOn] = useState(() => soundEngine.isEnabled());
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [staticFlash, setStaticFlash] = useState(false);
  const [activeOsIdx, setActiveOsIdx] = useState(0);
  const [folderOpen, setFolderOpen] = useState(true);

  const [p1, setP1] = useState(0); // TV -> OS zoom
  const [p2, setP2] = useState(0); // Poster Gallery counter-scroll
  const [p3, setP3] = useState(0); // Violet project showcase
  const [p5, setP5] = useState(0); // Crack -> Vortex

  const runway1Ref = useRef<HTMLDivElement | null>(null);
  const runway2Ref = useRef<HTMLDivElement | null>(null);
  const runway3Ref = useRef<HTMLDivElement | null>(null);
  const runway5Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const pct = maxScroll > 0 ? Math.max(0, Math.min(100, Math.round((window.scrollY / maxScroll) * 100))) : 0;
      setCtxPercent(pct);
      setP1(computeRunwayProgress(runway1Ref.current));
      setP2(computeRunwayProgress(runway2Ref.current));
      setP3(computeRunwayProgress(runway3Ref.current));
      setP5(computeRunwayProgress(runway5Ref.current));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleToggleSound = (next: boolean) => {
    soundEngine.setEnabled(next);
    setSoundOn(next);
  };

  const triggerChannelHop = (id: string) => {
    soundEngine.playChannelStatic();
    setStaticFlash(true);
    window.setTimeout(() => setStaticFlash(false), 160);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const skipTvIntro = () => {
    soundEngine.playChannelStatic();
    if (!runway1Ref.current) return;
    const targetY =
      window.scrollY +
      runway1Ref.current.getBoundingClientRect().top +
      (runway1Ref.current.offsetHeight - window.innerHeight) * 0.65;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  // Dynamic CTX Bar Color Temperature by Movement
  const phaseColor =
    ctxPercent >= 80 && ctxPercent < 90
      ? '#ef4444'
      : ctxPercent >= 90
        ? '#84cc16'
        : ctxPercent >= 50
          ? '#f2b705'
          : ctxPercent >= 26
            ? '#38bdf8'
            : '#4ade80';

  const phaseLabel =
    ctxPercent >= 90
      ? 'COMPACTING SYSTEM MEMORY'
      : ctxPercent >= 80
        ? 'BUFFER SATURATION WARNING'
        : ctxPercent >= 50
          ? 'MOVEMENT II // AGENTIC SYSTEMS'
          : ctxPercent >= 26
            ? 'CH 02 // BLUEPRINT ARCHIVE'
            : 'MOVEMENT I // HR-OS_v3.1';

  // Scene 1 TV zoom interpolation
  const inOs = p1 >= 0.42;
  const tvScale = 1 + Math.min(1, p1 / 0.44) * 1.45;
  const osOpacity = p1 < 0.28 ? 0 : Math.min(1, (p1 - 0.28) / 0.18);
  const currentOs = OS_SPECIMENS[activeOsIdx];

  // Scene 3 Project showcase index from scroll progress
  const activeProjectIdx = Math.min(
    SHOWCASE_SLIDES.length - 1,
    Math.floor(p3 * SHOWCASE_SLIDES.length)
  );

  const jumpToProjectSlide = (idx: number) => {
    soundEngine.playClick(620);
    if (!runway3Ref.current) return;
    const totalRunway = runway3Ref.current.offsetHeight - window.innerHeight;
    const targetP = (idx + 0.35) / SHOWCASE_SLIDES.length;
    const targetY =
      window.scrollY +
      runway3Ref.current.getBoundingClientRect().top +
      totalRunway * targetP;
    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  return (
    <div style={{ background: 'var(--bg-crt)', color: 'var(--text-main)', position: 'relative' }}>
      {/* Global Curved CRT Bezel, Grain, Scanlines & Architectural CTX Tube */}
      <CrtOverlay
        ctxPercent={ctxPercent}
        phaseLabel={phaseLabel}
        phaseColor={phaseColor}
        showCtxBar={ctxPercent >= 5}
        showContinued={ctxPercent < 94}
      />

      {staticFlash && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 95,
            pointerEvents: 'none',
            background:
              'repeating-linear-gradient(0deg, rgba(255,255,255,0.28) 0px, rgba(0,0,0,0.45) 3px)',
          }}
        />
      )}

      {/* =================================================================
          SCENE 0 — FULL-BLEED 100VH FLUSH HAIRLINE GRID HERO
         ================================================================= */}
      <section
        id="hero"
        style={{
          height: '100vh',
          minHeight: '720px',
          width: '100%',
          display: 'grid',
          gridTemplateRows: 'auto auto auto 1fr',
          background: '#0b0b0c',
          overflow: 'hidden',
          position: 'relative',
        }}
      >
        {/* Row 1: Flush 4-Column Hairline Top Bar */}
        <header
          style={{
            display: 'grid',
            gridTemplateColumns: '1.35fr 1fr 0.9fr 0.42fr',
            borderBottom: '1px solid var(--hairline)',
            minHeight: '68px',
          }}
        >
          {/* Col 1: Monogram + Telemetry */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              padding: '0 22px',
              borderRight: '1px solid var(--hairline)',
            }}
          >
            <Link
              to="/"
              style={{
                fontFamily: 'var(--font-pixel)',
                fontSize: '20px',
                color: '#d8b16d',
                border: '1px solid rgba(216,177,109,0.55)',
                padding: '6px 10px',
                lineHeight: 1,
                flexShrink: 0,
              }}
            >
              {PROFILE.monogram}
            </Link>
            <div style={{ fontSize: '9px', lineHeight: 1.48, letterSpacing: '0.1em' }}>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>BASE: </span>
                <span>VAIGHAI AGRO / NOIDA NCR</span>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>STATUS: </span>
                <span>COMPRESSING LATENCY</span>
              </div>
              <div>
                <span style={{ color: 'var(--text-muted)' }}>UPLINK: </span>
                <span style={{ color: 'var(--phosphor)' }}>GITHUB/SHURAAZURE · OK</span>
              </div>
            </div>
          </div>

          {/* Col 2: Centered Nav */}
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '24px',
              borderRight: '1px solid var(--hairline)',
              fontSize: '11px',
              letterSpacing: '0.14em',
              fontWeight: 700,
            }}
          >
            <Link to="/minimal" onClick={() => soundEngine.playClick()} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              MINIMAL <ArrowUpRight size={12} />
            </Link>
            <Link to="/arcade" onClick={() => soundEngine.playChannelStatic()} style={{ color: '#d8b16d' }}>
              ARCADE
            </Link>
            <button
              type="button"
              onClick={() => triggerChannelHop('footer-arcade')}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-main)',
                fontWeight: 700,
                fontSize: '11px',
                letterSpacing: '0.14em',
                padding: 0,
              }}
            >
              CONTACT
            </button>
          </nav>

          {/* Col 3: Solid Tan/Gold Full-Cell Feature Block */}
          <a
            href={PUBLICATIONS[0].url}
            target="_blank"
            rel="noreferrer"
            style={{
              background: '#d8b16d',
              color: '#111111',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              padding: '0 20px',
              borderRight: '1px solid var(--hairline)',
              transition: 'background 0.2s',
            }}
          >
            <div style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.14em', opacity: 0.78 }}>
              PUBLISHED &amp; CERTIFIED
            </div>
            <div style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.06em', marginTop: '2px' }}>
              IEEE · DP-700 · NEBIUS ↗
            </div>
          </a>

          {/* Col 4: ON AIR Pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '0 12px',
            }}
          >
            <div
              style={{
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                color: '#ff6b6b',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <span
                className="animate-live"
                style={{ width: '7px', height: '7px', borderRadius: '99px', background: '#ff4757' }}
              />
              ON AIR
            </div>
          </div>
        </header>

        {/* Row 2: Monumental Full-Width Single-Line Wordmark */}
        <div
          style={{
            borderBottom: '1px solid var(--hairline)',
            padding: '12px 18px 8px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
          }}
        >
          <h1
            className="hero-wordmark"
            style={{
              margin: 0,
              fontSize: 'clamp(2.8rem, 8.9vw, 128px)',
              letterSpacing: '0.015em',
              textAlign: 'center',
            }}
          >
            HARDIK RAWAT
          </h1>
        </div>

        {/* Row 3: Full-Bleed Hairline Ticker */}
        <div
          style={{
            borderBottom: '1px solid var(--hairline)',
            overflow: 'hidden',
            padding: '7px 0',
            fontSize: '10px',
            letterSpacing: '0.14em',
            color: 'rgba(216, 177, 109, 0.85)',
            background: '#0e0e10',
          }}
        >
          <div className="ticker-track">
            <span style={{ paddingRight: '32px' }}>{PROFILE.tickerText}</span>
            <span style={{ paddingRight: '32px' }}>{PROFILE.tickerText}</span>
          </div>
        </div>

        {/* Row 4: Seamless 3-Column Flush Hairline Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '32% 48% 20%',
            height: '100%',
            minHeight: 0,
          }}
        >
          {/* Left Col: Photorealistic Retro Mac Workstation + Side Badge */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick(740);
              setTerminalOpen(true);
            }}
            aria-label="Open HR-CODE interactive terminal"
            style={{
              background: '#0b0b0c',
              border: 'none',
              borderRight: '1px solid var(--hairline)',
              padding: '12px 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            <img
              src="/art/retro-mac.jpg"
              alt="Interactive vintage CRT terminal"
              className="blended-dark-art"
              style={{
                height: '100%',
                maxHeight: '410px',
                width: 'auto',
                maxWidth: '100%',
                objectFit: 'contain',
                transition: 'transform 0.35s ease',
                maskImage: 'radial-gradient(ellipse 68% 72% at 50% 54%, #000 56%, transparent 98%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 68% 72% at 50% 54%, #000 56%, transparent 98%)',
              }}
            />
            <span
              style={{
                position: 'absolute',
                right: '20px',
                top: '28%',
                background: '#d8b16d',
                color: '#0d0d0d',
                fontSize: '9px',
                fontWeight: 800,
                padding: '4px 8px',
                letterSpacing: '0.12em',
                boxShadow: '0 4px 16px rgba(0,0,0,0.75)',
              }}
            >
              ◀ CLICK ME
            </span>
            <span
              style={{
                position: 'absolute',
                top: '14px',
                left: '20px',
                fontSize: '9px',
                letterSpacing: '0.14em',
                color: 'var(--text-muted)',
              }}
            >
              HR-CODE v2.1 · LOCAL TERMINAL
            </span>
          </button>

          {/* Center Col: Editorial Statement + Unboxed 52-Week Signal Log */}
          <div
            style={{
              borderRight: '1px solid var(--hairline)',
              padding: '32px 34px 20px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '20px',
              minWidth: 0,
            }}
          >
            <div style={{ maxWidth: '46ch' }}>
              <div
                style={{
                  fontSize: '9px',
                  letterSpacing: '0.18em',
                  color: 'var(--text-muted)',
                  marginBottom: '16px',
                }}
              >
                ONE CHANNEL · ENGINEER OF RECORD
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: 'clamp(14px, 1.45vw, 18px)',
                  lineHeight: 1.65,
                  color: '#ded9cf',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                I build systems with{' '}
                <span style={{ color: '#ffd966' }}>precision</span> — moving{' '}
                <span style={{ color: '#d8b16d' }}>271,000+ MT</span> of real cargo, compressing
                3-day analytical bottlenecks into{' '}
                <span style={{ color: '#4ade80' }}>sub-12ms</span> queries, and keeping AI
                agents fast under production loads.
              </p>
            </div>

            <SignalHeatmap />
          </div>

          {/* Right Col: Sparse Vector Cube + Docked Audio Cell + Flush TUNE IN Cell */}
          <div
            style={{
              display: 'grid',
              gridTemplateRows: '1fr 48px 68px',
              height: '100%',
            }}
          >
            <div style={{ borderBottom: '1px solid var(--hairline)', minHeight: 0 }}>
              <AsciiCubeCanvas />
            </div>

            <button
              type="button"
              onClick={() => handleToggleSound(!soundOn)}
              style={{
                background: 'transparent',
                border: 'none',
                borderBottom: '1px solid var(--hairline)',
                color: soundOn ? 'var(--phosphor)' : 'var(--text-muted)',
                fontSize: '10.5px',
                fontWeight: 700,
                letterSpacing: '0.14em',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
              {soundOn ? 'SOUND ON' : 'SOUND OFF'}
            </button>

            <button
              type="button"
              onClick={() => triggerChannelHop('ch-01')}
              style={{
                background: '#d8b16d',
                border: 'none',
                color: '#0d0d0d',
                fontSize: '12px',
                fontWeight: 800,
                letterSpacing: '0.16em',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              TUNE IN <ArrowDown size={15} />
            </button>
          </div>
        </div>
      </section>

      {/* =================================================================
          SCENE 1 — MOVEMENT I: VINTAGE CRT TV → ZOOM INTO HR-OS_v3.1
         ================================================================= */}
      <div id="ch-01" ref={runway1Ref} className="pinned-runway" style={{ height: '240vh' }}>
        <div
          className="pinned-viewport"
          style={{ background: '#0b0b0d', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
        >
          {/* Phase A: Isolated Vintage Bronze/Walnut CRT TV */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${tvScale})`,
              opacity: Math.max(0, 1 - osOpacity * 1.15),
              transition: 'transform 0.06s linear',
              pointerEvents: inOs ? 'none' : 'auto',
            }}
          >
            <img
              src="/art/crt-tv.jpg"
              alt="Vintage portable CRT television"
              style={{
                width: 'min(80vw, 920px)',
                maxHeight: '64vh',
                objectFit: 'contain',
                display: 'block',
                maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, #000 68%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 80% 80% at 50% 50%, #000 68%, transparent 100%)',
              }}
            />
            <button
              type="button"
              onClick={skipTvIntro}
              style={{
                marginTop: '18px',
                marginBottom: '26px',
                background: 'rgba(13, 13, 15, 0.85)',
                border: '1px solid rgba(216,177,109,0.5)',
                color: '#d8b16d',
                padding: '8px 18px',
                fontSize: '10.5px',
                fontWeight: 700,
                letterSpacing: '0.16em',
              }}
            >
              ▸▸ SKIP THE FILM
            </button>
          </div>

          {/* Phase B: Full-Bleed HR-OS_v3.1 (exact aesthetic of final_step_117.png!) */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              opacity: osOpacity,
              pointerEvents: inOs ? 'auto' : 'none',
              background: '#172736',
            }}
          >
            <img
              src="/art/os-hand.jpg"
              alt="Atmospheric silhouetted hand touching geometric supply-chain network nodes"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
                opacity: 0.9,
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(90deg, rgba(16,28,40,0.4) 0%, rgba(16,28,40,0.28) 50%, rgba(11,18,27,0.72) 100%)',
              }}
            />

            {/* Top OS Bar */}
            <div
              style={{
                position: 'absolute',
                top: '58px',
                left: '34px',
                right: '34px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                fontSize: '10px',
                letterSpacing: '0.16em',
                color: 'rgba(226,232,240,0.78)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <span style={{ color: '#f87171', fontWeight: 700 }}>● REC</span>
                <span>SPECIMEN_0{activeOsIdx + 1} OF 03</span>
                <span style={{ fontFamily: 'var(--font-devanagari)', color: '#5eead4', fontSize: '12px' }}>
                  पोर्टफोलियो
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span>HR-OS_v3.1</span>
                <div style={{ display: 'flex', gap: '2px' }}>
                  {[0, 1, 2, 3, 4].map((b) => (
                    <span
                      key={b}
                      style={{
                        width: '7px',
                        height: '10px',
                        background: b < 4 ? '#4ade80' : 'rgba(255,255,255,0.2)',
                      }}
                    />
                  ))}
                </div>
                <span style={{ marginLeft: '10px' }}>PLAY ▸</span>
              </div>
            </div>

            {/* Right-Aligned Floating Editorial Prose (NO boxed card!) */}
            <div
              style={{
                position: 'absolute',
                right: 'clamp(28px, 6vw, 84px)',
                top: '30%',
                maxWidth: '470px',
                textAlign: 'right',
              }}
            >
              <div
                style={{
                  fontSize: '10px',
                  color: '#4ade80',
                  letterSpacing: '0.18em',
                  marginBottom: '12px',
                }}
              >
                {EXPERIENCE[0].company.toUpperCase()} · {EXPERIENCE[0].period.toUpperCase()}
              </div>
              <p
                style={{
                  margin: 0,
                  fontSize: 'clamp(17px, 1.85vw, 24px)',
                  lineHeight: 1.55,
                  color: '#f1f5f9',
                  fontFamily: 'var(--font-mono)',
                  textShadow: '0 2px 18px rgba(0,0,0,0.85)',
                }}
              >
                {currentOs.before}
                <span style={{ color: '#38bdf8', textShadow: '0 0 12px rgba(56,189,248,0.55)' }}>
                  {currentOs.hi1}
                </span>
                {currentOs.mid}
                <span style={{ color: '#ffd966', textShadow: '0 0 12px rgba(255,217,102,0.55)' }}>
                  {currentOs.hi2}
                </span>
                {currentOs.after}
              </p>
              <div
                style={{
                  marginTop: '18px',
                  fontSize: '11px',
                  color: '#4ade80',
                  letterSpacing: '0.14em',
                  fontWeight: 700,
                }}
              >
                {currentOs.metric}
              </div>
            </div>

            {/* Bottom-Left Specimen Switcher Rail */}
            <div
              style={{
                position: 'absolute',
                left: '34px',
                bottom: '68px',
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
              }}
            >
              {OS_SPECIMENS.map((spec, idx) => {
                const active = idx === activeOsIdx;
                return (
                  <button
                    key={spec.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick(600);
                      setActiveOsIdx(idx);
                    }}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      textAlign: 'left',
                      padding: '2px 0',
                      fontSize: '11px',
                      letterSpacing: '0.14em',
                      color: active ? '#4ade80' : 'rgba(226,232,240,0.42)',
                      fontWeight: active ? 700 : 400,
                    }}
                  >
                    {active ? '▶ ' : '  '}
                    {spec.label}
                  </button>
                );
              })}
            </div>

            {/* Bottom Edge Telemetry */}
            <div
              style={{
                position: 'absolute',
                bottom: '20px',
                left: '34px',
                right: '34px',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '10px',
                letterSpacing: '0.16em',
                color: 'rgba(148,163,184,0.8)',
              }}
            >
              <span>SYSTEM 001 · INITIATE SEQUENCE &gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;&gt;</span>
              <span style={{ color: '#4ade80', fontVariantNumeric: 'tabular-nums' }}>
                {currentOs.timecode}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================
          SCENE 2 — FULL-BLEED 50/50 POSTER GALLERY & COBALT BLUEPRINT
         ================================================================= */}
      <div id="ch-02" ref={runway2Ref} className="pinned-runway" style={{ height: '220vh' }}>
        <div
          className="pinned-viewport"
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}
        >
          {/* Left 50%: Counter-Scrolling Matte Poster Gallery */}
          <PosterGallery scrollProgress={p2} />

          {/* Right 50%: Full-Bleed Cobalt Blueprint Paper */}
          <div
            className="blueprint-paper"
            style={{
              height: '100%',
              padding: '64px 44px 48px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              color: '#ffffff',
              position: 'relative',
              borderLeft: '1px solid rgba(255,255,255,0.2)',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: '10px',
                  letterSpacing: '0.2em',
                  color: '#bfdbfe',
                  marginBottom: '18px',
                  paddingBottom: '10px',
                  borderBottom: '1px solid rgba(255,255,255,0.22)',
                  display: 'flex',
                  justifyContent: 'space-between',
                }}
              >
                <span>VIT VELLORE · 2022–2026</span>
                <span>GPA 8.41</span>
              </div>

              <h2
                style={{
                  margin: '0 0 28px 0',
                  fontFamily: 'var(--font-pixel)',
                  fontSize: 'clamp(22px, 2.7vw, 36px)',
                  lineHeight: 1.12,
                  color: '#ffffff',
                }}
              >
                I GOT INTO AI
                <br />
                THROUGH SYSTEMS.
              </h2>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.1fr 0.9fr',
                  gap: '24px',
                  alignItems: 'start',
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontSize: '12.5px',
                    lineHeight: 1.72,
                    color: '#dbeafe',
                    maxWidth: '34ch',
                  }}
                >
                  Everyone obsesses over prompts. I went the opposite direction — studying{' '}
                  <strong>how pipelines fail</strong>, how SQL scans slow to a crawl, and why
                  multi-step agents stall on 30 tok/s APIs.
                  <br />
                  <br />
                  Along the way: an <strong>IEEE Xplore paper</strong> (91% SARC), Microsoft{' '}
                  <strong>DP-700</strong>, and the Credly-verified{' '}
                  <strong>Nebius Agentic AI Builder</strong> credential.
                </p>

                {/* Genuine SVG DIAGRAM_26-A Schematic */}
                <div
                  style={{
                    border: '1px dashed rgba(255,255,255,0.48)',
                    padding: '12px',
                    background: 'rgba(10, 26, 62, 0.35)',
                  }}
                >
                  <div style={{ fontSize: '8px', letterSpacing: '0.16em', color: '#93c5fd', marginBottom: '6px' }}>
                    DIAGRAM_26-A // GRID REF
                  </div>
                  <svg viewBox="0 0 180 140" style={{ width: '100%', display: 'block' }} aria-hidden="true">
                    <ellipse cx="90" cy="70" rx="76" ry="42" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth="0.9" />
                    <ellipse cx="90" cy="70" rx="52" ry="30" fill="none" stroke="rgba(147,197,253,0.75)" strokeWidth="0.9" strokeDasharray="3 3" />
                    <ellipse cx="90" cy="70" rx="26" ry="52" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
                    <line x1="6" y1="70" x2="174" y2="70" stroke="rgba(255,255,255,0.35)" strokeWidth="0.7" />
                    <line x1="90" y1="8" x2="90" y2="132" stroke="rgba(255,255,255,0.35)" strokeWidth="0.7" />
                    <circle cx="90" cy="70" r="4" fill="#ffd966" />
                    <circle cx="142" cy="54" r="3" fill="#4ade80" />
                    <circle cx="46" cy="86" r="3" fill="#38bdf8" />
                    <text x="10" y="132" fill="rgba(255,255,255,0.65)" fontSize="7" fontFamily="monospace">
                      SEC-01 · LAKEHOUSE ⇄ AGENTS
                    </text>
                  </svg>
                </div>
              </div>
            </div>

            {/* Verified Credential Footer Row */}
            <div
              style={{
                borderTop: '1px solid rgba(255,255,255,0.22)',
                paddingTop: '14px',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '16px',
                fontSize: '10.5px',
                letterSpacing: '0.08em',
              }}
            >
              {CERTIFICATIONS.map((c) => (
                <a
                  key={c.code}
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: '#e0f2fe', textDecoration: 'underline' }}
                >
                  {c.issuer} {c.code} ↗
                </a>
              ))}
              <a
                href={PUBLICATIONS[0].url}
                target="_blank"
                rel="noreferrer"
                style={{ color: '#ffd966', textDecoration: 'underline' }}
              >
                IEEE Doc {PUBLICATIONS[0].docId} ↗
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* =================================================================
          SCENE 3 — MOVEMENT II: FULL-BLEED VIOLET PROJECT CINEMA
         ================================================================= */}
      <div id="ch-03" ref={runway3Ref} className="pinned-runway" style={{ height: '380vh' }}>
        <div className="pinned-viewport violet-stage" style={{ position: 'sticky' }}>
          {/* Vertical Left-Edge Binary Telemetry Rail */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '14px',
              top: 0,
              bottom: 0,
              width: '20px',
              overflow: 'hidden',
              pointerEvents: 'none',
              fontSize: '9px',
              lineHeight: '18px',
              color: 'rgba(192, 132, 252, 0.32)',
              textAlign: 'center',
            }}
          >
            <div className="vertical-telemetry">
              {Array.from({ length: 80 }, (_, i) => (
                <div key={i}>{i % 7 === 0 ? '◇' : i % 5 === 0 ? '∿' : i % 2}</div>
              ))}
            </div>
          </div>

          <ProjectShowcaseStage
            slide={SHOWCASE_SLIDES[activeProjectIdx]}
            activeIndex={activeProjectIdx}
            onSelectIndex={jumpToProjectSlide}
          />
        </div>
      </div>

      {/* =================================================================
          SCENE 4 — JOURNEY.MD TACTILE LINEN FOLDER & PEEKING POLAROIDS
         ================================================================= */}
      <section
        style={{
          minHeight: '100vh',
          width: '100%',
          background: 'radial-gradient(ellipse at 50% 60%, #2f1458 0%, #14082a 60%, #090512 100%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '112px 24px 72px',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle giant background typography watermark */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            fontFamily: 'var(--font-pixel)',
            fontSize: 'clamp(64px, 14vw, 190px)',
            color: 'rgba(255,255,255,0.03)',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            top: '18%',
          }}
        >
          SHIP · MEASURE · REPEAT
        </div>

        <h2
          style={{
            position: 'relative',
            zIndex: 3,
            textAlign: 'center',
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(28px, 4.4vw, 54px)',
            lineHeight: 1.12,
            color: '#f5efe2',
            maxWidth: '780px',
            margin: '0 0 158px 0',
          }}
        >
          and while making all of this, I started{' '}
          <span style={{ color: '#ffd966', fontStyle: 'italic' }}>falling in love</span> with
          making latency disappear.
        </h2>

        {/* Tactile Folder + Peeking Photographic Polaroids */}
        <div style={{ position: 'relative', width: 'min(90vw, 450px)', height: '270px', zIndex: 4 }}>
          {/* Polaroids tucking physically behind the top lip */}
          {POLAROID_STACK.map((pol) => (
            <div
              key={pol.caption}
              style={{
                position: 'absolute',
                left: '50%',
                top: 0,
                width: '175px',
                background: '#f8f5ee',
                padding: '9px 9px 14px',
                boxShadow: '0 14px 36px rgba(0,0,0,0.6)',
                transform: folderOpen
                  ? `translate(calc(-50% + ${pol.offsetX}), ${pol.offsetY}) rotate(${pol.rot})`
                  : 'translate(-50%, 24px) rotate(0deg)',
                opacity: folderOpen ? 1 : 0.3,
                transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease',
                zIndex: 1,
                color: '#18181b',
              }}
            >
              <img
                src={pol.src}
                alt={pol.caption}
                style={{ width: '100%', aspectRatio: '1 / 1', objectFit: 'cover', display: 'block' }}
              />
              <div style={{ fontSize: '9px', fontWeight: 700, marginTop: '7px', letterSpacing: '0.06em' }}>
                {pol.caption}
              </div>
              <div style={{ fontSize: '8px', color: '#52525b', marginTop: '2px' }}>{pol.sub}</div>
            </div>
          ))}

          {/* Manila Folder Tab */}
          <div
            style={{
              position: 'absolute',
              top: '-22px',
              left: '0',
              width: '148px',
              height: '24px',
              background: '#e06c50',
              borderRadius: '6px 10px 0 0',
              zIndex: 2,
              display: 'flex',
              alignItems: 'center',
              paddingLeft: '14px',
              fontSize: '9px',
              fontWeight: 800,
              color: '#18110e',
              letterSpacing: '0.12em',
            }}
          >
            ARCHIVE // 2026
          </div>

          {/* Front Linen Folder Pocket */}
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick(520);
              setFolderOpen((v) => !v);
            }}
            className="linen-folder"
            style={{
              position: 'relative',
              zIndex: 3,
              width: '100%',
              height: '100%',
              border: '1px solid rgba(255,255,255,0.28)',
              boxShadow: '0 26px 70px rgba(0,0,0,0.75)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '12px',
              color: '#1f1b16',
            }}
          >
            <FolderOpen size={28} color="#e06c50" />
            <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '20px', letterSpacing: '0.06em' }}>
              JOURNEY.MD
            </div>
            <div
              style={{
                fontSize: '10px',
                fontWeight: 700,
                letterSpacing: '0.16em',
                padding: '4px 12px',
                border: '1px solid rgba(31,27,22,0.45)',
              }}
            >
              {folderOpen ? '▾ CLOSE FOLDER' : '▸ OPEN FOLDER'}
            </div>
          </button>
        </div>
      </section>

      {/* =================================================================
          SCENE 5 — CLIMAX: CRACKED CRT (CTX 098) → 3D PARTICLE VORTEX
         ================================================================= */}
      <div id="ch-04" ref={runway5Ref} className="pinned-runway" style={{ height: '220vh' }}>
        <div className="pinned-viewport">
          <CrackVortexCanvas progress={p5} />
        </div>
      </div>

      {/* =================================================================
          SCENE 6 — MOVEMENT IIIA: EDITORIAL SERIF BLOOM
         ================================================================= */}
      <section
        style={{
          height: '100vh',
          width: '100%',
          background: '#07080a',
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Soft Multi-Stop Amber/Emerald Atmospheric Bloom */}
        <div
          className="animate-bloom"
          aria-hidden="true"
          style={{
            position: 'absolute',
            width: 'min(76vw, 760px)',
            height: 'min(76vw, 760px)',
            borderRadius: '999px',
            background:
              'radial-gradient(circle, rgba(216,177,109,0.28) 0%, rgba(74,222,128,0.12) 38%, rgba(7,8,10,0) 70%)',
            filter: 'blur(18px)',
          }}
        />

        {/* Delicate Rotating 1px Orbital Ellipses */}
        <svg
          viewBox="0 0 600 600"
          aria-hidden="true"
          className="animate-orbit-slow"
          style={{ position: 'absolute', width: 'min(80vw, 620px)', height: 'min(80vw, 620px)', opacity: 0.4 }}
        >
          <ellipse cx="300" cy="300" rx="270" ry="120" fill="none" stroke="#d8b16d" strokeWidth="1" />
        </svg>
        <svg
          viewBox="0 0 600 600"
          aria-hidden="true"
          className="animate-orbit-rev"
          style={{ position: 'absolute', width: 'min(80vw, 560px)', height: 'min(80vw, 560px)', opacity: 0.35 }}
        >
          <ellipse cx="300" cy="300" rx="115" ry="260" fill="none" stroke="#c4d9a0" strokeWidth="1" />
        </svg>

        <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 24px' }}>
          <div style={{ fontSize: '10px', color: 'var(--amber)', letterSpacing: '0.22em', marginBottom: '16px' }}>
            MOVEMENT III · THE LESSON
          </div>
          <h2
            style={{
              margin: 0,
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(44px, 7.6vw, 96px)',
              lineHeight: 0.98,
              color: '#f5efe2',
              letterSpacing: '-0.02em',
            }}
          >
            start small.
            <br />
            <span style={{ fontStyle: 'italic', color: '#ffd966' }}>watch it scale.</span>
          </h2>
        </div>
      </section>

      {/* =================================================================
          SCENE 7 — MOVEMENT IIIB: PRECISION HAIRLINE CONVERGENCE SCOPE
         ================================================================= */}
      <section
        id="ch-05"
        style={{
          height: '100vh',
          width: '100%',
          background: '#060709',
          position: 'relative',
        }}
      >
        <DitherBeamCanvas />
      </section>

      {/* =================================================================
          SCENE 8 — CH 06 FULL-BLEED TWILIGHT PIXEL ARCADE FOOTER DIORAMA
         ================================================================= */}
      <footer
        id="footer-arcade"
        style={{
          position: 'relative',
          height: '100vh',
          minHeight: '720px',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '56px 40px 64px',
        }}
      >
        <DitherFooterScene />

        {/* Top-Left Credits + Staggered Glow-Bar Navigation Cascade */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '36px',
          }}
        >
          <div style={{ fontSize: '10.5px', lineHeight: 1.8 }}>
            <div style={{ color: '#ffe047', fontWeight: 700, letterSpacing: '0.16em' }}>
              WITH THANKS
            </div>
            <div style={{ color: '#f8fafc' }}>Vaighai Agro Products Ltd.</div>
            <div style={{ color: '#f8fafc' }}>VIT · IEEE Xplore · Nebius Academy</div>
            <div style={{ color: '#cbd5e1', marginTop: '14px' }}>
              {PROFILE.contacts.phone} · {PROFILE.contacts.email}
            </div>
          </div>

          {/* Staggered Golden-Yellow Links with Vertical Light Bars */}
          <nav
            aria-label="Footer sign-off links"
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, auto)',
              gap: '22px 44px',
              alignItems: 'start',
              marginRight: 'clamp(0px, 8vw, 120px)',
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '0px' }}>
              <a className="footer-glow-link" href={`mailto:${PROFILE.contacts.email}`}>
                email
              </a>
              <a className="footer-glow-link" href={PROFILE.contacts.github} target="_blank" rel="noreferrer">
                github
              </a>
              <a className="footer-glow-link" href={PROFILE.contacts.linkedin} target="_blank" rel="noreferrer">
                linkedin
              </a>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '28px' }}>
              <a className="footer-glow-link" href={PUBLICATIONS[0].url} target="_blank" rel="noreferrer">
                ieee paper
              </a>
              <a className="footer-glow-link" href={CERTIFICATIONS[1].url} target="_blank" rel="noreferrer">
                credly
              </a>
              <Link className="footer-glow-link" to="/resume">
                résumé
              </Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '14px' }}>
              <Link className="footer-glow-link" to="/arcade" onClick={() => soundEngine.playChannelStatic()}>
                arcade
              </Link>
              <Link className="footer-glow-link" to="/minimal">
                /minimal
              </Link>
              <button
                type="button"
                className="footer-glow-link"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                style={{ background: 'transparent', border: 'none', textAlign: 'left' }}
              >
                top ↑
              </button>
            </div>
          </nav>
        </div>

        {/* Bottom-Right Oversized Display Signature Nestled Over Clouds */}
        <div
          style={{
            position: 'relative',
            zIndex: 5,
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'flex-end',
            paddingRight: '10px',
            paddingBottom: '8px',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-display-alt)',
              fontSize: 'clamp(34px, 6.2vw, 76px)',
              color: '#ffe047',
              lineHeight: 0.92,
              letterSpacing: '-0.02em',
              textShadow:
                '0 4px 28px rgba(0,0,0,0.45), -2px 0 rgba(255,60,120,0.35), 2px 0 rgba(60,220,255,0.35)',
              textAlign: 'right',
            }}
          >
            HARDIK
            <br />
            RAWAT.
          </div>
        </div>
      </footer>

      {/* Compact Collapsed CTRL Dock */}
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
