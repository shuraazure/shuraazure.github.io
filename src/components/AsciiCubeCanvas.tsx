import { useEffect, useRef } from 'react';

export function AsciiCubeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 220;
    const H = 190;
    canvas.width = W;
    canvas.height = H;

    const vertices: [number, number, number][] = [
      [-1, -1, -1],
      [1, -1, -1],
      [1, 1, -1],
      [-1, 1, -1],
      [-1, -1, 1],
      [1, -1, 1],
      [1, 1, 1],
      [-1, 1, 1],
    ];
    const edges: [number, number][] = [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ];

    let raf = 0;
    let ax = 0.45;
    let ay = 0.3;
    let az = 0.15;

    const render = () => {
      raf = requestAnimationFrame(render);
      ax += 0.008;
      ay += 0.012;
      az += 0.004;

      ctx.clearRect(0, 0, W, H);

      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const cosZ = Math.cos(az);
      const sinZ = Math.sin(az);

      const proj = vertices.map(([vx, vy, vz]) => {
        const y1 = vy * cosX - vz * sinX;
        const z1 = vy * sinX + vz * cosX;
        const x2 = vx * cosY + z1 * sinY;
        const z2 = -vx * sinY + z1 * cosY;
        const x3 = x2 * cosZ - y1 * sinZ;
        const y3 = x2 * sinZ + y1 * cosZ;
        const scale = 155 / (z2 + 3.8);
        return { x: W / 2 + x3 * scale, y: H / 2 + y3 * scale, z: z2 };
      });

      // Faint inner wireframe cross-diagonals
      ctx.strokeStyle = 'rgba(216, 177, 109, 0.14)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(proj[0].x, proj[0].y);
      ctx.lineTo(proj[6].x, proj[6].y);
      ctx.moveTo(proj[1].x, proj[1].y);
      ctx.lineTo(proj[7].x, proj[7].y);
      ctx.stroke();

      // Delicate dashed-dot cube edges
      edges.forEach(([a, b]) => {
        const p1 = proj[a];
        const p2 = proj[b];
        const avgZ = (p1.z + p2.z) * 0.5;
        const alpha = Math.max(0.24, Math.min(0.92, 0.65 - avgZ * 0.25));
        ctx.strokeStyle = `rgba(216, 177, 109, ${alpha})`;
        ctx.lineWidth = 1.05;
        ctx.setLineDash([2, 3]);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      });
      ctx.setLineDash([]);

      // Tiny crisp vertex dots
      proj.forEach((p, i) => {
        const r = p.z < 0 ? 2.4 : 1.5;
        ctx.fillStyle = p.z < 0 ? '#ffd966' : 'rgba(216, 177, 109, 0.5)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        ctx.fill();
        if (i % 3 === 0 && p.z < 0) {
          ctx.fillStyle = 'rgba(216, 177, 109, 0.45)';
          ctx.font = '8px "JetBrains Mono", monospace';
          ctx.fillText(`0${i}`, p.x + 5, p.y - 4);
        }
      });
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: '12px',
          left: '14px',
          right: '14px',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '9px',
          letterSpacing: '0.14em',
          color: 'var(--text-muted)',
        }}
      >
        <span>VECTOR // NODE_3D</span>
        <span style={{ color: 'var(--amber)' }}>LIVE</span>
      </div>
      <canvas
        ref={canvasRef}
        aria-label="Rotating sparse 3D wireframe cube"
        style={{ width: '210px', height: '185px', display: 'block' }}
      />
    </div>
  );
}
