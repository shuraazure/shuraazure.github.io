import { useNavigate } from 'react-router-dom';
import { Volume2, VolumeX, ArrowUpRight, Tv, FileText } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { soundEngine } from '../utils/sound';

export function ChooserPage() {
  const navigate = useNavigate();

  const enterCreative = (withSound: boolean) => {
    soundEngine.setEnabled(withSound);
    if (withSound) {
      soundEngine.playChannelStatic();
    }
    navigate('/creative');
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#0b0b0d',
        color: 'var(--text-main)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '24px',
        overflow: 'hidden',
      }}
    >
      {/* Subtle CRT overlays */}
      <div
        className="crt-scanlines"
        style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 20, opacity: 0.45 }}
      />
      <div
        className="crt-vignette"
        style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 20 }}
      />

      {/* Top Signal Header */}
      <header
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid var(--hairline)',
          paddingBottom: '14px',
          fontSize: '11px',
          letterSpacing: '0.1em',
          zIndex: 5,
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span
            style={{
              background: 'var(--amber)',
              color: '#0d0d0d',
              fontWeight: 800,
              padding: '3px 7px',
              fontFamily: 'var(--font-pixel)',
            }}
          >
            {PROFILE.monogram}
          </span>
          <span>HR BROADCAST DIVISION · CH 03</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--phosphor)' }}>
          <span
            className="animate-live"
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '999px',
              background: 'var(--phosphor)',
              display: 'inline-block',
            }}
          />
          <span>SIGNAL ACQUIRED · 100 %</span>
        </div>
      </header>

      {/* Center Gate Cards */}
      <main
        style={{
          maxWidth: '980px',
          width: '100%',
          margin: '32px auto',
          zIndex: 5,
        }}
      >
        <div style={{ marginBottom: '28px' }}>
          <div
            style={{
              fontSize: '11px',
              color: 'var(--amber)',
              letterSpacing: '0.14em',
              marginBottom: '8px',
            }}
          >
            CHOOSE YOUR FREQUENCY // {PROFILE.name.toUpperCase()}
          </div>
          <h1
            style={{
              margin: 0,
              fontFamily: 'var(--font-pixel)',
              fontSize: 'clamp(28px, 5vw, 52px)',
              lineHeight: 1.08,
              color: '#fff',
            }}
          >
            TWO WAYS IN.
          </h1>
          <p
            style={{
              marginTop: '10px',
              color: 'var(--text-muted)',
              fontSize: '13px',
              maxWidth: '640px',
              lineHeight: 1.6,
            }}
          >
            {PROFILE.title} · {PROFILE.location}. Pick the interactive CRT broadcast tour or jump
            straight to the zero-ceremony brief.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
          }}
        >
          {/* Card 1: THE EXPERIENCE (/creative) */}
          <div
            style={{
              border: '1px solid var(--amber)',
              background: 'linear-gradient(160deg, rgba(242,183,5,0.08) 0%, #141414 65%)',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '20px',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px',
                }}
              >
                <span
                  style={{
                    fontSize: '10px',
                    color: 'var(--amber)',
                    border: '1px solid var(--amber)',
                    padding: '2px 7px',
                    letterSpacing: '0.1em',
                  }}
                >
                  CH 01–06 · INTERACTIVE
                </span>
                <Tv size={18} color="#f2b705" />
              </div>

              <h2
                style={{
                  margin: '0 0 8px 0',
                  fontFamily: 'var(--font-pixel)',
                  fontSize: '22px',
                  color: '#ffd447',
                }}
              >
                THE EXPERIENCE
              </h2>
              <p style={{ margin: 0, fontSize: '12px', color: '#d6d1c8', lineHeight: 1.65 }}>
                CRT broadcast tour through {PROFILE.name}&apos;s builds: interactive HR-CODE terminal,
                3D ASCII wireframe, Vaighai Agro HR-OS, blueprint schematics, ordered-dither scope,
                and playable CH 06 Arcade.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                onClick={() => enterCreative(true)}
                style={{
                  width: '100%',
                  background: 'var(--amber)',
                  color: '#0d0d0d',
                  border: 'none',
                  padding: '12px 16px',
                  fontWeight: 700,
                  fontSize: '12px',
                  letterSpacing: '0.08em',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <Volume2 size={15} /> CONTINUE WITH SOUND
                </span>
                <span>→</span>
              </button>

              <button
                type="button"
                onClick={() => enterCreative(false)}
                style={{
                  width: '100%',
                  background: 'transparent',
                  color: '#eae6df',
                  border: '1px solid var(--hairline)',
                  padding: '10px 16px',
                  fontSize: '11px',
                  letterSpacing: '0.08em',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <VolumeX size={14} /> CONTINUE WITHOUT SOUND
                </span>
                <span>→</span>
              </button>
            </div>
          </div>

          {/* Card 2: THE BRIEF (/minimal) */}
          <div
            style={{
              border: '1px solid var(--hairline)',
              background: '#131315',
              padding: '24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              gap: '20px',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '12px',
                }}
              >
                <span
                  style={{
                    fontSize: '10px',
                    color: 'var(--text-muted)',
                    border: '1px solid var(--hairline)',
                    padding: '2px 7px',
                    letterSpacing: '0.1em',
                  }}
                >
                  FOR RECRUITERS · FAST SCAN
                </span>
                <FileText size={18} color="#9a958d" />
              </div>

              <h2
                style={{
                  margin: '0 0 8px 0',
                  fontFamily: 'var(--font-serif)',
                  fontSize: '26px',
                  color: '#ffffff',
                }}
              >
                The Brief
              </h2>
              <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.65 }}>
                Clean editorial overview with identical verified facts: Vaighai Agro experience,
                6 shipped AI &amp; data systems, IEEE Xplore publication, Microsoft DP-700 &amp;
                Nebius credentials, plus printable CV.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button
                type="button"
                onClick={() => navigate('/minimal')}
                style={{
                  width: '100%',
                  background: '#eae6df',
                  color: '#0d0d0d',
                  border: 'none',
                  padding: '12px 16px',
                  fontWeight: 700,
                  fontSize: '12px',
                  letterSpacing: '0.08em',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>OPEN MINIMAL BRIEF</span>
                <ArrowUpRight size={15} />
              </button>

              <button
                type="button"
                onClick={() => navigate('/resume')}
                style={{
                  width: '100%',
                  background: 'transparent',
                  color: '#eae6df',
                  border: '1px solid var(--hairline)',
                  padding: '10px 16px',
                  fontSize: '11px',
                  letterSpacing: '0.08em',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span>VIEW PRINTABLE RÉSUMÉ</span>
                <ArrowUpRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Gate Metadata */}
      <footer
        style={{
          borderTop: '1px solid var(--hairline)',
          paddingTop: '12px',
          display: 'flex',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '12px',
          fontSize: '11px',
          color: 'var(--text-muted)',
          zIndex: 5,
        }}
      >
        <span>VIT B.TECH CSE (AI &amp; ML) · GPA 8.41 · 2022–2026</span>
        <span>GITHUB/{PROFILE.contacts.githubHandle.toUpperCase()} · {PROFILE.contacts.email}</span>
      </footer>
    </div>
  );
}
