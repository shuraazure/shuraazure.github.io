interface CrtOverlayProps {
  ctxPercent: number;
  phaseLabel: string;
  phaseColor: string;
  showCtxBar: boolean;
  showContinued: boolean;
}

export function CrtOverlay({
  ctxPercent,
  phaseLabel,
  phaseColor,
  showCtxBar,
  showContinued,
}: CrtOverlayProps) {
  return (
    <>
      {/* 1. Physical Curved CRT Glass Frame, Scanlines, Grille & Film Grain */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 90,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        <div className="crt-scanlines" style={{ position: 'absolute', inset: 0, opacity: 0.42 }} />
        <div className="crt-aperture-grille" style={{ position: 'absolute', inset: 0, opacity: 0.6 }} />
        <div className="crt-film-grain" style={{ position: 'absolute', inset: '-16px', opacity: 0.22 }} />
        <div className="crt-vignette-deep" style={{ position: 'absolute', inset: 0 }} />

        {/* Curved 4-corner CRT barrel mask */}
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          style={{ position: 'absolute', inset: 0 }}
        >
          <path d="M0,0 L46,0 Q8,6 0,46 Z" fill="#000" opacity="0.92" />
          <path d="M1440,0 L1394,0 Q1432,6 1440,46 Z" fill="#000" opacity="0.92" />
          <path d="M0,900 L46,900 Q8,894 0,854 Z" fill="#000" opacity="0.92" />
          <path d="M1440,900 L1394,900 Q1432,894 1440,854 Z" fill="#000" opacity="0.92" />
        </svg>
      </div>

      {/* 2. Floating Architectural Phosphor CTX Light-Tube (shows once past Hero) */}
      {showCtxBar && (
        <div
          style={{
            position: 'fixed',
            top: '14px',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'min(76vw, 1080px)',
            zIndex: 75,
            pointerEvents: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: '5px',
          }}
        >
          <div
            style={{
              height: '4px',
              width: '100%',
              background: 'rgba(255, 255, 255, 0.09)',
              borderRadius: '99px',
              overflow: 'hidden',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.6)',
            }}
          >
            <div
              style={{
                width: `${ctxPercent}%`,
                height: '100%',
                background: phaseColor,
                boxShadow: `0 0 14px ${phaseColor}, 0 0 4px #ffffff`,
                transition: 'width 0.1s linear, background-color 0.3s ease, box-shadow 0.3s ease',
              }}
            />
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '9px',
              letterSpacing: '0.16em',
              color: 'rgba(237, 233, 224, 0.82)',
              textShadow: '0 1px 6px rgba(0,0,0,0.9)',
            }}
          >
            <span style={{ color: phaseColor, fontWeight: 700 }}>
              CTX {String(ctxPercent).padStart(3, '0')} / 100
            </span>
            <span>{phaseLabel}</span>
          </div>
        </div>
      )}

      {/* 3. Subtle Bottom-Right Scroll Indicator (no heavy box) */}
      {showContinued && (
        <div
          style={{
            position: 'fixed',
            right: '24px',
            bottom: '20px',
            zIndex: 70,
            pointerEvents: 'none',
            fontSize: '10px',
            letterSpacing: '0.16em',
            color: 'rgba(216, 177, 109, 0.72)',
            textShadow: '0 1px 8px rgba(0, 0, 0, 0.9)',
          }}
        >
          continued ︾
        </div>
      )}
    </>
  );
}
