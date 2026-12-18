import { useEffect, useRef, useState } from 'react';
import { X, Send } from 'lucide-react';
import { TERMINAL_PRESETS, matchTerminalReply, PROFILE } from '../data/profile';
import { soundEngine } from '../utils/sound';

interface TerminalModalProps {
  open: boolean;
  onClose: () => void;
}

interface LogEntry {
  id: number;
  role: 'user' | 'assistant';
  lines: string[];
}

export function TerminalModal({ open, onClose }: TerminalModalProps) {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<LogEntry[]>([
    {
      id: 1,
      role: 'assistant',
      lines: [
        `HR-CODE LOCAL SESSION v2.1 · ${PROFILE.name.toUpperCase()}`,
        'Loaded local profile telemetry (Vaighai Agro, Nebius Token Factory, IEEE SentimentR, DP-700).',
        'Select a prompt below or type "help" to inspect commands.',
      ],
    },
  ]);
  const [isStreaming, setIsStreaming] = useState(false);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const counterRef = useRef(2);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  if (!open) return null;

  const runQuery = (question: string) => {
    if (!question.trim() || isStreaming) return;
    soundEngine.playClick(720);

    if (question.trim().toLowerCase() === 'clear') {
      setLogs([]);
      setInput('');
      return;
    }

    const userId = counterRef.current++;
    const botId = counterRef.current++;
    const replyLines = matchTerminalReply(question);

    setLogs((prev) => [
      ...prev,
      { id: userId, role: 'user', lines: [question] },
      { id: botId, role: 'assistant', lines: [] },
    ]);
    setInput('');
    setIsStreaming(true);

    let lineIdx = 0;
    const timer = window.setInterval(() => {
      if (lineIdx >= replyLines.length) {
        window.clearInterval(timer);
        setIsStreaming(false);
        return;
      }
      const nextLine = replyLines[lineIdx];
      lineIdx += 1;
      soundEngine.playClick(420 + lineIdx * 40);
      setLogs((prev) =>
        prev.map((item) =>
          item.id === botId ? { ...item, lines: [...item.lines, nextLine] } : item
        )
      );
    }, 95);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="HR-CODE Local Terminal Session"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        background: 'rgba(6, 6, 8, 0.84)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '16px',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '820px',
          background: '#131110',
          border: '2px solid var(--coral)',
          boxShadow: '0 24px 80px rgba(0, 0, 0, 0.85), 0 0 28px rgba(224, 108, 80, 0.2)',
          overflow: 'hidden',
          fontFamily: 'var(--font-mono)',
        }}
      >
        {/* Title bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '10px 14px',
            borderBottom: '1px solid rgba(224, 108, 80, 0.45)',
            background: '#1b1614',
            fontSize: '11px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span style={{ color: 'var(--coral)', fontWeight: 700 }}>
              HR-CODE · LOCAL SESSION
            </span>
            <span
              style={{
                fontSize: '10px',
                padding: '2px 6px',
                border: '1px solid rgba(255,255,255,0.2)',
                color: 'var(--text-muted)',
              }}
            >
              v2.1 · no network, no model
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick(380);
              onClose();
            }}
            style={{
              background: 'transparent',
              border: '1px solid rgba(255,255,255,0.2)',
              color: 'var(--text-main)',
              padding: '3px 7px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '11px',
            }}
          >
            <X size={13} /> ESC
          </button>
        </div>

        {/* Mascot + System Banner */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '12px',
            padding: '14px',
            borderBottom: '1px solid var(--hairline)',
            background: '#151211',
          }}
        >
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            {/* Pixel Coral Mascot */}
            <svg width="52" height="52" viewBox="0 0 12 12" aria-hidden="true">
              <rect x="2" y="2" width="8" height="6" fill="#e06c50" />
              <rect x="1" y="4" width="1" height="3" fill="#e06c50" />
              <rect x="10" y="4" width="1" height="3" fill="#e06c50" />
              <rect x="4" y="4" width="1" height="2" fill="#131110" />
              <rect x="7" y="4" width="1" height="2" fill="#131110" />
              <rect x="3" y="8" width="1" height="2" fill="#e06c50" />
              <rect x="5" y="8" width="1" height="2" fill="#e06c50" />
              <rect x="6" y="8" width="1" height="2" fill="#e06c50" />
              <rect x="8" y="8" width="1" height="2" fill="#e06c50" />
            </svg>
            <div style={{ fontSize: '11px', lineHeight: 1.5 }}>
              <div style={{ color: 'var(--coral)', fontWeight: 700 }}>
                Welcome back, operator!
              </div>
              <div style={{ color: 'var(--text-muted)' }}>
                B.Tech AI &amp; ML · DP-700 · Nebius
              </div>
              <div style={{ color: 'var(--phosphor)', fontSize: '10px' }}>
                STATUS: READY FOR QUERY
              </div>
            </div>
          </div>

          <div
            style={{
              fontSize: '11px',
              lineHeight: 1.5,
              borderLeft: '1px solid rgba(224,108,80,0.35)',
              paddingLeft: '12px',
            }}
          >
            <div style={{ color: 'var(--amber)', fontWeight: 700, marginBottom: '2px' }}>
              What&apos;s new
            </div>
            <div style={{ color: 'var(--text-muted)' }}>
              • Vaighai Agro OTIF SLA → 92.6% (-31.8% TAT)
              <br />• IEEE SentimentR published (91% SARC)
            </div>
          </div>
        </div>

        {/* Preset prompts */}
        <div
          style={{
            padding: '10px 14px',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            borderBottom: '1px solid var(--hairline)',
            background: '#11100f',
          }}
        >
          {TERMINAL_PRESETS.map((preset) => (
            <button
              key={preset.prompt}
              type="button"
              onClick={() => runQuery(preset.prompt)}
              style={{
                background: 'rgba(224, 108, 80, 0.1)',
                border: '1px solid rgba(224, 108, 80, 0.35)',
                color: '#f7d5ca',
                padding: '5px 9px',
                fontSize: '11px',
                textAlign: 'left',
              }}
            >
              ▸ {preset.prompt}
            </button>
          ))}
        </div>

        {/* Log history */}
        <div
          ref={scrollRef}
          style={{
            height: '250px',
            overflowY: 'auto',
            padding: '14px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            fontSize: '12px',
            lineHeight: 1.6,
          }}
        >
          {logs.map((entry) => (
            <div key={entry.id}>
              {entry.role === 'user' ? (
                <div style={{ color: 'var(--amber)', fontWeight: 700 }}>
                  &gt; {entry.lines[0]}
                </div>
              ) : (
                <div style={{ color: '#e6e1d8', paddingLeft: '8px' }}>
                  {entry.lines.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                </div>
              )}
            </div>
          ))}
          {isStreaming && (
            <div style={{ color: 'var(--coral)', fontSize: '11px' }}>
              ▌ streaming deterministic telemetry...
            </div>
          )}
        </div>

        {/* Input bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runQuery(input);
          }}
          style={{
            display: 'flex',
            gap: '8px',
            padding: '10px 14px',
            borderTop: '1px solid var(--hairline)',
            background: '#191614',
          }}
        >
          <span style={{ color: 'var(--coral)', alignSelf: 'center', fontWeight: 700 }}>
            &gt;
          </span>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder='Try "vaighai", "nebius", "projects", "ieee", or "help"...'
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--text-main)',
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
            }}
          />
          <button
            type="submit"
            disabled={isStreaming}
            style={{
              background: 'var(--coral)',
              color: '#131110',
              border: 'none',
              padding: '6px 14px',
              fontWeight: 700,
              fontSize: '11px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            ASK <Send size={12} />
          </button>
        </form>
      </div>
    </div>
  );
}
