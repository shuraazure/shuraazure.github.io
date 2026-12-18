import { useEffect, useRef } from 'react';

const BAYER_4X4 = [
  [0, 8, 2, 10],
  [12, 4, 14, 6],
  [3, 11, 1, 9],
  [15, 7, 13, 5],
];

export function DitherFooterScene() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 320;
    const H = 140;
    canvas.width = W;
    canvas.height = H;

    const img = ctx.createImageData(W, H);
    const data = img.data;

    for (let y = 0; y < H; y += 1) {
      for (let x = 0; x < W; x += 1) {
        const idx = (y * W + x) * 4;
        const bayer = BAYER_4X4[y & 3][x & 3] / 16.0;
        const ny = y / H;

        // Twilight gradient + soft billowing clouds via trigonometric noise
        const cloudCurve =
          0.62 +
          0.08 * Math.sin(x * 0.045) +
          0.05 * Math.cos(x * 0.11 + 1.2);

        if (ny > cloudCurve) {
          // Pink/lavender cloud band
          const depth = (ny - cloudCurve) / (1 - cloudCurve);
          const d = depth + (bayer - 0.5) * 0.35;
          if (d > 0.55) {
            data[idx] = 198;
            data[idx + 1] = 128;
            data[idx + 2] = 166;
          } else {
            data[idx] = 124;
            data[idx + 1] = 86;
            data[idx + 2] = 138;
          }
          data[idx + 3] = 255;
        } else {
          // Twilight navy sky with ordered dither bands
          const band = ny + (bayer - 0.5) * 0.2;
          if (band < 0.28) {
            data[idx] = 11;
            data[idx + 1] = 16;
            data[idx + 2] = 36;
          } else if (band < 0.5) {
            data[idx] = 20;
            data[idx + 1] = 29;
            data[idx + 2] = 66;
          } else {
            data[idx] = 43;
            data[idx + 1] = 48;
            data[idx + 2] = 92;
          }
          data[idx + 3] = 255;
        }

        // Deterministic pixel stars in upper sky
        const hash = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
        if (ny < cloudCurve - 0.08 && hash - Math.floor(hash) > 0.994) {
          data[idx] = 255;
          data[idx + 1] = 224;
          data[idx + 2] = 130;
          data[idx + 3] = 255;
        }
      }
    }

    ctx.putImageData(img, 0, 0);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        imageRendering: 'pixelated',
        opacity: 0.9,
      }}
    />
  );
}
