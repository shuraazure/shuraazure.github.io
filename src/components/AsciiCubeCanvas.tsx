import { useEffect, useRef } from 'react';

export function AsciiCubeCanvas() {
  const preRef = useRef<HTMLPreElement | null>(null);

  useEffect(() => {
    let raf = 0;
    let angleX = 0.6;
    let angleY = 0.4;
    let angleZ = 0.2;

    const W = 38;
    const H = 19;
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

    let lastTime = 0;
    const render = (time: number) => {
      raf = requestAnimationFrame(render);
      if (time - lastTime < 45) return;
      lastTime = time;

      angleX += 0.032;
      angleY += 0.045;
      angleZ += 0.018;

      const grid: string[][] = Array.from({ length: H }, () => Array(W).fill(' '));
      const zBuf: number[][] = Array.from({ length: H }, () => Array(W).fill(-999));

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosZ = Math.cos(angleZ);
      const sinZ = Math.sin(angleZ);

      const projected = vertices.map(([vx, vy, vz]) => {
        const y1 = vy * cosX - vz * sinX;
        const z1 = vy * sinX + vz * cosX;
        const x2 = vx * cosY + z1 * sinY;
        const z2 = -vx * sinY + z1 * cosY;
        const x3 = x2 * cosZ - y1 * sinZ;
        const y3 = x2 * sinZ + y1 * cosZ;

        const dist = 3.5;
        const ooz = 1 / (z2 + dist);
        const px = Math.round(W / 2 + x3 * ooz * 24);
        const py = Math.round(H / 2 + y3 * ooz * 11.5);
        return { px, py, z: ooz };
      });

      const plot = (x: number, y: number, z: number, ch: string) => {
        if (x >= 0 && x < W && y >= 0 && y < H && z > zBuf[y][x]) {
          zBuf[y][x] = z;
          grid[y][x] = ch;
        }
      };

      for (const [a, b] of edges) {
        const p1 = projected[a];
        const p2 = projected[b];
        const steps = Math.max(Math.abs(p2.px - p1.px), Math.abs(p2.py - p1.py), 1) * 2;
        for (let i = 0; i <= steps; i += 1) {
          const t = i / steps;
          const x = Math.round(p1.px + (p2.px - p1.px) * t);
          const y = Math.round(p1.py + (p2.py - p1.py) * t);
          const z = p1.z + (p2.z - p1.z) * t;
          const ch = z > 0.31 ? '#' : z > 0.25 ? '+' : ':';
          plot(x, y, z, ch);
        }
      }

      for (const p of projected) {
        plot(p.px, p.py, p.z + 0.05, '@');
      }

      if (preRef.current) {
        preRef.current.textContent = grid.map((row) => row.join('')).join('\n');
      }
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      style={{
        border: '1px solid var(--hairline)',
        background: 'rgba(20, 20, 20, 0.72)',
        padding: '10px 12px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '10px',
          color: 'var(--text-muted)',
          marginBottom: '6px',
          letterSpacing: '0.08em',
        }}
      >
        <span>MESH // CUBE_3D</span>
        <span style={{ color: 'var(--amber)' }}>60 FPS</span>
      </div>
      <pre
        ref={preRef}
        aria-label="Rotating 3D ASCII cube"
        style={{
          margin: 0,
          fontFamily: 'var(--font-mono)',
          fontSize: '10px',
          lineHeight: '11px',
          color: 'var(--amber)',
          textShadow: '0 0 8px rgba(242, 183, 5, 0.35)',
          userSelect: 'none',
        }}
      />
    </div>
  );
}
