import { useEffect, useRef, useState } from 'react';

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export function DitherBeamCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [overdrive, setOverdrive] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 280;
    const H = 130;
    canvas.width = W;
    canvas.height = H;

    let raf = 0;
    let t = 0;

    const draw = () => {
      raf = requestAnimationFrame(draw);
      t += overdrive ? 0.14 : 0.06;

      const img = ctx.createImageData(W, H);
      const data = img.data;
      const beamCenterY = H * 0.52;
      const power = overdrive ? 1.45 : 1.0;

      for (let y = 0; y < H; y += 1) {
        for (let x = 0; x < W; x += 1) {
          const idx = (y * W + x) * 4;
          const bayer = BAYER_4X4[y & 3][x & 3] / 16.0;

          // Core energy beam wave traveling left-to-right from emitter core
          const dx = Math.max(0, x - 34);
          const wave = Math.sin(dx * 0.09 - t * 2.5) * (3 + dx * 0.035) * power;
          const distY = Math.abs(y - (beamCenterY + wave));
          const spread = x < 34 ? 22 : 10 + (dx / W) * 28 * power;
          const core = Math.max(0, 1 - distY / spread);

          // Emitter orb on left
          const orbDist = Math.hypot(x - 32, y - beamCenterY);
          const orb = Math.max(0, 1 - orbDist / (18 * power));

          const energy = Math.min(1, core * (x > 26 ? 0.95 : 0.15) + orb * 1.15);
          const dithered = energy + (bayer - 0.5) * 0.35;

          if (dithered > 0.72) {
            // Core white-cyan
            data[idx] = 225;
            data[idx + 1] = 250;
            data[idx + 2] = 255;
            data[idx + 3] = 255;
          } else if (dithered > 0.44) {
            // Cyan-blue plasma
            data[idx] = 56;
            data[idx + 1] = 189;
            data[idx + 2] = 248;
            data[idx + 3] = 255;
          } else if (dithered > 0.24) {
            // Warm gold flare
            data[idx] = 242;
            data[idx + 1] = 183;
            data[idx + 2] = 5;
            data[idx + 3] = 230;
          } else {
            // Deep CRT scope background
            data[idx] = 10;
            data[idx + 1] = 11;
            data[idx + 2] = 15;
            data[idx + 3] = 255;
          }
        }
      }
      ctx.putImageData(img, 0, 0);
    };

    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [overdrive]);

  return (
    <div
      onMouseEnter={() => setOverdrive(true)}
      onMouseLeave={() => setOverdrive(false)}
      onClick={() => setOverdrive((v) => !v)}
      style={{
        position: 'relative',
        border: '1px solid var(--hairline)',
        background: '#0a0b0f',
        overflow: 'hidden',
        cursor: 'pointer',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100%',
          height: '280px',
          display: 'block',
          imageRendering: 'pixelated',
        }}
      />

      {/* Signal Meter Bottom-Left */}
      <div
        style={{
          position: 'absolute',
          left: '16px',
          bottom: '44px',
          background: 'rgba(10, 11, 15, 0.85)',
          border: '1px solid rgba(56, 189, 248, 0.4)',
          padding: '8px 12px',
          fontSize: '11px',
        }}
      >
        <div style={{ color: '#38bdf8', fontWeight: 700, marginBottom: '4px' }}>
          SIGNAL // {overdrive ? 'OVERDRIVE 250+ TOK/S' : 'STEADY <12MS'}
        </div>
        <div
          style={{
            width: '160px',
            height: '8px',
            background: 'rgba(255,255,255,0.1)',
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: overdrive ? '98%' : '82%',
              height: '100%',
              background: overdrive
                ? 'linear-gradient(90deg, #38bdf8, #ffd447)'
                : '#38bdf8',
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      </div>

      {/* VCR Scrub Bar */}
      <div
        style={{
          position: 'absolute',
          insetInline: 0,
          bottom: 0,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '8px 16px',
          background: 'rgba(0,0,0,0.72)',
          borderTop: '1px solid rgba(255,255,255,0.12)',
          fontSize: '11px',
          letterSpacing: '0.08em',
        }}
      >
        <span style={{ color: '#eae6df' }}>▶ PLAY · TURN NOISE INTO SIGNAL</span>
        <span style={{ color: 'var(--amber)' }}>0:07:26 SP</span>
      </div>
    </div>
  );
}
