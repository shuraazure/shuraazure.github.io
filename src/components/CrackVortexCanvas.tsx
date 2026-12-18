import { useEffect, useRef } from 'react';

interface CrackVortexCanvasProps {
  /** Normalized scroll progress inside Scene 5: 0 (calm) -> 0.45 (cracked) -> 1 (full warp) */
  progress: number;
}

interface StarParticle {
  angle: number;
  z: number;
  speed: number;
  hue: string;
}

const MILESTONES = [
  { label: 'VIT // AI & ML', sub: '2022', x: -0.32, y: -0.22, start: 0.48 },
  { label: 'MILP // -14.8% COST', sub: '150K+ SHIPMENTS', x: 0.3, y: -0.28, start: 0.56 },
  { label: 'IEEE // 91% SARC', sub: 'DOC 11502364', x: -0.34, y: 0.18, start: 0.64 },
  { label: 'DP-700 // LAKEHOUSE', sub: '10M+ ROWS', x: 0.32, y: 0.16, start: 0.72 },
  { label: 'VAIGHAI // 271K MT', sub: '$1.2M+ SAVED', x: -0.24, y: -0.02, start: 0.8 },
  { label: 'NEBIUS // 250 TOK/S', sub: '>80% KV HIT', x: 0.24, y: -0.06, start: 0.86 },
];

export function CrackVortexCanvas({ progress }: CrackVortexCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressRef = useRef(progress);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const particles: StarParticle[] = Array.from({ length: 460 }, (_, i) => ({
      angle: ((i * 137.508) % 360) * (Math.PI / 180),
      z: Math.random(),
      speed: 0.008 + Math.random() * 0.018,
      hue: i % 5 === 0 ? '#ffd966' : i % 3 === 0 ? '#4ade80' : '#a7f3d0',
    }));

    // Deterministic branching fracture lines originating from center
    const crackAngles = [0.22, 0.92, 1.65, 2.38, 3.05, 3.85, 4.55, 5.28, 5.88];

    let raf = 0;

    const resize = () => {
      canvas.width = canvas.clientWidth || 1440;
      canvas.height = canvas.clientHeight || 900;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      raf = requestAnimationFrame(draw);
      const p = progressRef.current;
      const W = canvas.width;
      const H = canvas.height;
      const cx = W / 2;
      const cy = H / 2;
      const maxR = Math.hypot(cx, cy);

      if (p < 0.44) {
        // Phase A: Overexposed pale-grey CRT surface cracking under load
        const crackT = Math.min(1, p / 0.4);
        const bgLum = Math.round(224 - crackT * 32);
        ctx.fillStyle = `rgb(${bgLum}, ${bgLum + 2}, ${bgLum + 4})`;
        ctx.fillRect(0, 0, W, H);

        // Subtle scanlines on bright CRT
        ctx.fillStyle = 'rgba(0,0,0,0.06)';
        for (let y = 0; y < H; y += 3) {
          ctx.fillRect(0, y, W, 1);
        }

        // Radial hairline fractures growing from center
        crackAngles.forEach((baseAngle, idx) => {
          const segs = Math.max(1, Math.floor(crackT * 9));
          ctx.beginPath();
          let px = cx;
          let py = cy;
          ctx.moveTo(px, py);
          for (let s = 1; s <= segs; s += 1) {
            const jitter = Math.sin(idx * 9.7 + s * 4.3) * 0.14;
            const stepLen = (maxR / 8.2) * (0.85 + Math.abs(Math.cos(idx + s)) * 0.3);
            px += Math.cos(baseAngle + jitter) * stepLen;
            py += Math.sin(baseAngle + jitter) * stepLen;
            ctx.lineTo(px, py);

            // Secondary hairline branch
            if (s % 2 === 0 && crackT > 0.32) {
              const bx = px + Math.cos(baseAngle + (s % 4 === 0 ? 0.55 : -0.55)) * (stepLen * 0.65);
              const by = py + Math.sin(baseAngle + (s % 4 === 0 ? 0.55 : -0.55)) * (stepLen * 0.65);
              ctx.moveTo(px, py);
              ctx.lineTo(bx, by);
              ctx.moveTo(px, py);
            }
          }
          ctx.strokeStyle = `rgba(18, 22, 28, ${0.45 + crackT * 0.5})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();

          // Red stress glow near impact core
          if (crackT > 0.45) {
            ctx.strokeStyle = `rgba(224, 62, 62, ${(crackT - 0.45) * 0.5})`;
            ctx.lineWidth = 2.6;
            ctx.stroke();
          }
        });

        // Impact core
        const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, 90 * crackT + 10);
        coreGrad.addColorStop(0, `rgba(224, 62, 62, ${crackT * 0.25})`);
        coreGrad.addColorStop(1, 'rgba(224, 62, 62, 0)');
        ctx.fillStyle = coreGrad;
        ctx.fillRect(0, 0, W, H);
      } else {
        // Phase B: Explosive 3D radial starfield / warp-speed particle vortex
        const warpT = Math.min(1, (p - 0.44) / 0.56);
        ctx.fillStyle = `rgba(6, 12, 10, ${0.42 + (1 - warpT) * 0.25})`;
        ctx.fillRect(0, 0, W, H);

        // Soft glowing emerald-amber tunnel core
        const tunnel = ctx.createRadialGradient(cx, cy, 4, cx, cy, maxR * 0.65);
        tunnel.addColorStop(0, `rgba(255, 217, 102, ${0.28 * (1 - warpT * 0.4)})`);
        tunnel.addColorStop(0.25, 'rgba(74, 222, 128, 0.14)');
        tunnel.addColorStop(1, 'rgba(6, 12, 10, 0)');
        ctx.fillStyle = tunnel;
        ctx.fillRect(0, 0, W, H);

        particles.forEach((pt) => {
          pt.z += pt.speed * (1 + warpT * 1.4);
          if (pt.z > 1) pt.z = 0.02;

          const r1 = Math.pow(pt.z, 2.2) * maxR;
          const r2 = Math.pow(Math.min(1, pt.z + 0.08 + warpT * 0.06), 2.2) * maxR;
          const x1 = cx + Math.cos(pt.angle) * r1;
          const y1 = cy + Math.sin(pt.angle) * r1;
          const x2 = cx + Math.cos(pt.angle) * r2;
          const y2 = cy + Math.sin(pt.angle) * r2;

          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.strokeStyle = pt.hue;
          ctx.globalAlpha = Math.min(1, pt.z * 1.25);
          ctx.lineWidth = 0.8 + pt.z * 1.9;
          ctx.stroke();
        });
        ctx.globalAlpha = 1;
      }
    };

    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const inWarp = progress >= 0.44;

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: '100%', display: 'block' }}
      />

      {/* Phase A Warning Copy */}
      {!inWarp && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            padding: '24px',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              letterSpacing: '0.2em',
              color: '#dc2626',
              fontWeight: 700,
              background: 'rgba(255,255,255,0.72)',
              padding: '4px 10px',
              marginBottom: '12px',
            }}
          >
            ⚠ CTX 098 // BUFFER SATURATION DETECTED
          </div>
          <div
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(30px, 5vw, 60px)',
              color: '#111827',
              lineHeight: 1.05,
              maxWidth: '680px',
              textShadow: '0 2px 16px rgba(255,255,255,0.85)',
            }}
          >
            this might be a lot of metrics.
          </div>
        </div>
      )}

      {/* Phase B Z-space Milestone Flybys */}
      {inWarp && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            overflow: 'hidden',
          }}
        >
          {MILESTONES.map((m) => {
            const local = (progress - m.start) / 0.24;
            if (local <= 0 || local >= 1.2) return null;
            const scale = 0.65 + local * 1.1;
            const opacity = local < 0.2 ? local / 0.2 : local > 0.8 ? Math.max(0, 1 - (local - 0.8) / 0.3) : 1;
            return (
              <div
                key={m.label}
                style={{
                  position: 'absolute',
                  left: `clamp(110px, calc(50% + ${m.x * (64 + local * 48)}vw), calc(100% - 130px))`,
                  top: `clamp(96px, calc(50% + ${m.y * (54 + local * 40)}vh), calc(100% - 148px))`,
                  transform: `translate(-50%, -50%) scale(${scale})`,
                  opacity,
                  textAlign: 'center',
                  whiteSpace: 'nowrap',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-pixel)',
                    fontSize: '14px',
                    color: '#ffd966',
                    textShadow: '0 0 18px rgba(255,217,102,0.65)',
                  }}
                >
                  {m.label}
                </div>
                <div style={{ fontSize: '10px', color: '#a7f3d0', letterSpacing: '0.16em' }}>
                  {m.sub}
                </div>
              </div>
            );
          })}

          <div
            style={{
              position: 'absolute',
              left: '50%',
              bottom: '16%',
              transform: 'translateX(-50%)',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(28px, 4.4vw, 54px)',
                color: '#ffffff',
                textShadow: '0 0 28px rgba(74, 222, 128, 0.45)',
              }}
            >
              so let&apos;s fix that with one clear signal.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
