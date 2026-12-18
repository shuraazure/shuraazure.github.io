import { useEffect, useRef, useState } from 'react';

export function DitherBeamCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [overdrive, setOverdrive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf = 0;
    let t = 0;

    const resize = () => {
      canvas.width = canvas.clientWidth || 1440;
      canvas.height = canvas.clientHeight || 900;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      raf = requestAnimationFrame(draw);
      t += overdrive ? 0.08 : 0.025;

      const W = canvas.width;
      const H = canvas.height;
      const cy = H * 0.52;
      const focusX = W * 0.44;
      const targetX = W * 0.8;

      ctx.fillStyle = '#060709';
      ctx.fillRect(0, 0, W, H);

      // Subtle atmospheric aura around convergence point & target
      const aura = ctx.createRadialGradient(focusX, cy, 4, focusX, cy, 240);
      aura.addColorStop(0, overdrive ? 'rgba(216, 177, 109, 0.34)' : 'rgba(196, 217, 160, 0.22)');
      aura.addColorStop(1, 'rgba(6, 7, 9, 0)');
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, W, H);

      // 24 ultra-thin hairline rays converging from left edge into focal point
      const rayCount = 24;
      for (let i = 0; i < rayCount; i += 1) {
        const frac = i / (rayCount - 1) - 0.5;
        const startY = cy + frac * H * 0.82;
        const wobble = Math.sin(t * 1.4 + i * 0.6) * (overdrive ? 12 : 4);
        const midX = focusX * 0.55;
        const midY = startY * 0.52 + cy * 0.48 + wobble;

        ctx.beginPath();
        ctx.moveTo(0, startY);
        ctx.quadraticCurveTo(midX, midY, focusX, cy);
        ctx.strokeStyle =
          i % 4 === 0
            ? `rgba(216, 177, 109, ${overdrive ? 0.45 : 0.26})`
            : `rgba(196, 217, 160, ${overdrive ? 0.4 : 0.2})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();

        // Traveling signal photon pulse along every other ray
        if (i % 2 === 0) {
          const p = (t * 0.38 + i * 0.13) % 1;
          const omt = 1 - p;
          const px = 2 * omt * p * midX + p * p * focusX;
          const py = omt * omt * startY + 2 * omt * p * midY + p * p * cy;
          ctx.fillStyle = overdrive ? '#ffd966' : '#c4d9a0';
          ctx.beginPath();
          ctx.arc(px, py, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Single razor-sharp horizontal phosphor beam from focusX -> targetX
      ctx.save();
      ctx.shadowColor = overdrive ? '#ffd966' : '#c4d9a0';
      ctx.shadowBlur = overdrive ? 24 : 14;
      ctx.beginPath();
      ctx.moveTo(focusX, cy);
      ctx.lineTo(targetX, cy);
      ctx.strokeStyle = overdrive ? '#fff3c4' : '#e4f2cf';
      ctx.lineWidth = overdrive ? 2.8 : 1.8;
      ctx.stroke();
      ctx.restore();

      // Traveling wave packets along main beam
      for (let k = 0; k < 4; k += 1) {
        const bp = (t * (overdrive ? 1.4 : 0.6) + k * 0.25) % 1;
        const bx = focusX + (targetX - focusX) * bp;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(bx, cy, overdrive ? 3 : 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Focal convergence node
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(focusX, cy, 4, 0, Math.PI * 2);
      ctx.fill();

      // Clean concentric target ellipses on right
      [26, 54, 88, 128].forEach((rx, idx) => {
        const ry = rx * 1.45;
        ctx.beginPath();
        ctx.ellipse(targetX, cy, rx * 0.42, ry * 0.65, 0, 0, Math.PI * 2);
        ctx.strokeStyle =
          idx === 0
            ? 'rgba(216, 177, 109, 0.9)'
            : `rgba(196, 217, 160, ${0.42 - idx * 0.08})`;
        ctx.lineWidth = idx === 0 ? 1.5 : 0.9;
        ctx.stroke();
      });
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [overdrive]);

  return (
    <div
      onMouseEnter={() => setOverdrive(true)}
      onMouseLeave={() => setOverdrive(false)}
      onClick={() => setOverdrive((v) => !v)}
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: '#060709',
        cursor: 'pointer',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '100%', display: 'block' }}
      />

      {/* Top-Left Minimal Radar Scope & Dot-Matrix Bars */}
      <div
        style={{
          position: 'absolute',
          top: '64px',
          left: '34px',
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
          pointerEvents: 'none',
        }}
      >
        <svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true">
          <circle cx="23" cy="23" r="20" fill="none" stroke="rgba(196,217,160,0.4)" strokeWidth="1" />
          <circle cx="23" cy="23" r="11" fill="none" stroke="rgba(196,217,160,0.25)" strokeWidth="1" />
          <line x1="23" y1="3" x2="23" y2="43" stroke="rgba(196,217,160,0.2)" strokeWidth="1" />
          <line x1="3" y1="23" x2="43" y2="23" stroke="rgba(196,217,160,0.2)" strokeWidth="1" />
          <circle cx="30" cy="17" r="2.2" fill="#ffd966" />
        </svg>
        <div style={{ fontSize: '9.5px', letterSpacing: '0.16em', color: 'rgba(196,217,160,0.8)' }}>
          <div>CH 05 // SIGNAL SCOPE</div>
          <div style={{ color: overdrive ? '#ffd966' : '#4ade80', marginTop: '3px' }}>
            {overdrive ? 'LOCKED · 250+ TOK/S' : 'NOMINAL · <12MS P50'}
          </div>
        </div>
      </div>

      {/* Top-Right Quiet Prose */}
      <div
        style={{
          position: 'absolute',
          top: '64px',
          right: '38px',
          maxWidth: '280px',
          textAlign: 'right',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: '26px',
            lineHeight: 1.15,
            color: 'rgba(237, 233, 224, 0.9)',
          }}
        >
          and turn raw operational noise into real-time signal.
        </div>
        <div style={{ fontSize: '9.5px', color: 'var(--text-muted)', marginTop: '8px', letterSpacing: '0.14em' }}>
          HOVER OR CLICK TO {overdrive ? 'COOL DOWN' : 'OVERDRIVE'}
        </div>
      </div>

      {/* Bottom-Left KI 4-Cell Energy Meter */}
      <div
        style={{
          position: 'absolute',
          left: '34px',
          bottom: '76px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          pointerEvents: 'none',
          fontSize: '10px',
          letterSpacing: '0.16em',
          color: '#c4d9a0',
        }}
      >
        <span>KI</span>
        <div style={{ display: 'flex', gap: '4px' }}>
          {[0, 1, 2, 3].map((cell) => (
            <span
              key={cell}
              style={{
                width: '18px',
                height: '8px',
                background:
                  overdrive || cell < 3
                    ? overdrive
                      ? '#ffd966'
                      : '#c4d9a0'
                    : 'rgba(255,255,255,0.14)',
                boxShadow:
                  overdrive && cell === 3 ? '0 0 10px rgba(255,217,102,0.85)' : 'none',
              }}
            />
          ))}
        </div>
      </div>

      {/* Bottom-Center VHS Timeline Scrubber */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          bottom: '22px',
          transform: 'translateX(-50%)',
          display: 'flex',
          alignItems: 'center',
          gap: '18px',
          fontSize: '10px',
          letterSpacing: '0.16em',
          color: 'rgba(237, 233, 224, 0.65)',
          pointerEvents: 'none',
        }}
      >
        <span>▶ PLAY</span>
        <div style={{ width: '160px', height: '2px', background: 'rgba(255,255,255,0.16)' }}>
          <div style={{ width: overdrive ? '92%' : '64%', height: '100%', background: '#c4d9a0' }} />
        </div>
        <span>0:07:29 SP</span>
      </div>
    </div>
  );
}
