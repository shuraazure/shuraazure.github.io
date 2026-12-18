import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Play, RotateCcw } from 'lucide-react';
import { soundEngine } from '../utils/sound';

interface Packet {
  id: number;
  x: number;
  y: number;
  speed: number;
  good: boolean;
  label: string;
}

const GOOD_LABELS = ['250 TOK/S', '<12MS', 'OTIF+', 'KV-HIT'];
const BAD_LABELS = ['4XX ERR', 'STALL', 'NO-ZDR'];

export function ArcadePage() {
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);
  const [playerX, setPlayerX] = useState(50);
  const [packets, setPackets] = useState<Packet[]>([]);

  const playerRef = useRef(50);
  const scoreRef = useRef(0);
  const idRef = useRef(1);

  useEffect(() => {
    playerRef.current = playerX;
  }, [playerX]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!running) return;
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        setPlayerX((x) => Math.max(8, x - 9));
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        setPlayerX((x) => Math.min(92, x + 9));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [running]);

  useEffect(() => {
    if (!running) return;

    const spawnTimer = window.setInterval(() => {
      const good = Math.random() > 0.34;
      const labels = good ? GOOD_LABELS : BAD_LABELS;
      setPackets((prev) => [
        ...prev,
        {
          id: idRef.current++,
          x: 10 + Math.random() * 80,
          y: -6,
          speed: 1.8 + Math.random() * 1.4,
          good,
          label: labels[Math.floor(Math.random() * labels.length)],
        },
      ]);
    }, 620);

    const tickTimer = window.setInterval(() => {
      setPackets((prev) => {
        const next: Packet[] = [];
        for (const p of prev) {
          const ny = p.y + p.speed;
          const hitPlayer = ny >= 82 && ny <= 93 && Math.abs(p.x - playerRef.current) < 12;
          if (hitPlayer) {
            if (p.good) {
              soundEngine.playClick(780);
              scoreRef.current += 25;
              setScore(scoreRef.current);
              setBestScore((b) => Math.max(b, scoreRef.current));
            } else {
              soundEngine.playChannelStatic();
              setRunning(false);
              setGameOver(true);
            }
            continue;
          }
          if (ny < 102) {
            next.push({ ...p, y: ny });
          }
        }
        return next;
      });
    }, 35);

    return () => {
      window.clearInterval(spawnTimer);
      window.clearInterval(tickTimer);
    };
  }, [running]);

  const startGame = () => {
    soundEngine.playBootChime();
    scoreRef.current = 0;
    setScore(0);
    setPackets([]);
    setPlayerX(50);
    setGameOver(false);
    setRunning(true);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#080b14',
        color: '#eae6df',
        padding: '24px 16px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <div
        style={{
          maxWidth: '720px',
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '18px',
          fontSize: '12px',
        }}
      >
        <Link
          to="/creative"
          style={{
            border: '1px solid var(--hairline)',
            padding: '7px 12px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <ArrowLeft size={14} /> BACK TO BROADCAST
        </Link>
        <div style={{ color: 'var(--amber)', fontWeight: 700 }}>
          SCORE: {score} · BEST: {bestScore}
        </div>
      </div>

      <div
        style={{
          maxWidth: '720px',
          width: '100%',
          border: '3px solid var(--amber)',
          background: '#0e1322',
          padding: '18px',
          boxShadow: '0 24px 70px rgba(0,0,0,0.85)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '11px' }}>
          <span style={{ fontFamily: 'var(--font-pixel)', color: '#ffd447' }}>
            CH 06 ARCADE // TOKEN ROUTER
          </span>
          <span style={{ color: '#94a3b8' }}>← / → OR A / D TO STEER</span>
        </div>

        {/* Playfield */}
        <div
          style={{
            position: 'relative',
            height: '380px',
            background: 'radial-gradient(circle at top, #18223d 0%, #070911 100%)',
            border: '1px solid rgba(255,255,255,0.18)',
            overflow: 'hidden',
          }}
        >
          {packets.map((p) => (
            <div
              key={p.id}
              style={{
                position: 'absolute',
                left: `${p.x}%`,
                top: `${p.y}%`,
                transform: 'translateX(-50%)',
                padding: '3px 7px',
                fontSize: '10px',
                fontWeight: 700,
                background: p.good ? 'rgba(74, 222, 128, 0.16)' : 'rgba(224, 62, 62, 0.22)',
                border: `1px solid ${p.good ? '#4ade80' : '#ef4444'}`,
                color: p.good ? '#4ade80' : '#fca5a5',
                whiteSpace: 'nowrap',
              }}
            >
              {p.label}
            </div>
          ))}

          {/* Player Router Paddle */}
          <div
            style={{
              position: 'absolute',
              left: `${playerX}%`,
              bottom: '18px',
              transform: 'translateX(-50%)',
              width: '92px',
              padding: '5px 0',
              textAlign: 'center',
              background: '#f2b705',
              color: '#0d0d0d',
              fontSize: '10px',
              fontWeight: 800,
            }}
          >
            [ROUTER]
          </div>

          {!running && (
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(6, 8, 14, 0.84)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '12px',
                textAlign: 'center',
                padding: '20px',
              }}
            >
              <div style={{ fontFamily: 'var(--font-pixel)', fontSize: '20px', color: '#ffd447' }}>
                {gameOver ? `SIGNAL DROPPED · SCORE ${score}` : 'READY PLAYER ONE'}
              </div>
              <p style={{ margin: 0, fontSize: '12px', color: '#cbd5e1', maxWidth: '420px' }}>
                Catch fast tokens (250 TOK/S, &lt;12MS, OTIF+, KV-HIT) and dodge 4XX ERR / STALL /
                NO-ZDR faults.
              </p>
              <button
                type="button"
                onClick={startGame}
                style={{
                  background: '#4ade80',
                  color: '#080b14',
                  border: 'none',
                  padding: '10px 20px',
                  fontWeight: 800,
                  fontSize: '12px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                {gameOver ? <RotateCcw size={14} /> : <Play size={14} />}
                {gameOver ? 'PLAY AGAIN' : 'INSERT COIN / START'}
              </button>
            </div>
          )}
        </div>

        {/* Touch/Click Controls */}
        <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
          <button
            type="button"
            onClick={() => running && setPlayerX((x) => Math.max(8, x - 12))}
            style={padBtnStyle}
          >
            ◀ MOVE LEFT
          </button>
          <button
            type="button"
            onClick={() => running && setPlayerX((x) => Math.min(92, x + 12))}
            style={padBtnStyle}
          >
            MOVE RIGHT ▶
          </button>
        </div>
      </div>
    </div>
  );
}

const padBtnStyle: React.CSSProperties = {
  flex: 1,
  background: '#182038',
  border: '1px solid rgba(255,255,255,0.2)',
  color: '#eae6df',
  padding: '10px',
  fontSize: '11px',
  fontWeight: 700,
};
