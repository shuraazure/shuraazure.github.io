import { useEffect, useRef } from 'react';

export function DitherFooterScene() {
  const starCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = starCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 720;
    const H = 320;
    canvas.width = W;
    canvas.height = H;

    const stars = Array.from({ length: 44 }, (_, i) => ({
      x: ((Math.sin(i * 78.233) * 43758.5453) % 1 + 1) % 1 * W,
      y: ((Math.sin(i * 12.9898) * 19341.23) % 1 + 1) % 1 * (H * 0.62),
      size: i % 6 === 0 ? 2.6 : 1.4,
      phase: i * 1.13,
    }));

    let raf = 0;
    let t = 0;
    const draw = () => {
      raf = requestAnimationFrame(draw);
      t += 0.03;
      ctx.clearRect(0, 0, W, H);
      for (const s of stars) {
        const a = 0.25 + 0.7 * (0.5 + 0.5 * Math.sin(t + s.phase));
        ctx.fillStyle = `rgba(255, 232, 160, ${a})`;
        ctx.fillRect(Math.round(s.x), Math.round(s.y), s.size, s.size);
      }
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }} aria-hidden="true">
      <img
        src="/art/footer-diorama.jpg"
        alt=""
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center bottom',
          display: 'block',
        }}
      />
      <canvas
        ref={starCanvasRef}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          imageRendering: 'pixelated',
        }}
      />
      {/* Gentle top gradient blending smoothly from Movement III pitch black */}
      <div
        style={{
          position: 'absolute',
          insetInline: 0,
          top: 0,
          height: '140px',
          background: 'linear-gradient(180deg, rgba(6,7,9,0.85) 0%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
