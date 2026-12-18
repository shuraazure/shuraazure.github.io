import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronDown, ChevronUp, Copy } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { soundEngine } from '../utils/sound';

interface CtrlDockProps {
  soundOn: boolean;
  onToggleSound: (next: boolean) => void;
  onReachOut: () => void;
}

export function CtrlDock({ soundOn, onToggleSound, onReachOut }: CtrlDockProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const handleCopyEmail = async () => {
    soundEngine.playClick(680);
    try {
      await navigator.clipboard.writeText(PROFILE.contacts.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.contacts.email}`;
    }
  };

  return (
    <div
      style={{
        position: 'fixed',
        left: '16px',
        bottom: '16px',
        zIndex: 60,
        fontFamily: 'var(--font-mono)',
      }}
    >
      {open && (
        <div
          style={{
            marginBottom: '8px',
            width: '235px',
            background: '#111111',
            border: '1px solid var(--amber)',
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.85)',
            fontSize: '11px',
          }}
        >
          {/* Contact group */}
          <div style={{ padding: '8px 10px', borderBottom: '1px solid var(--hairline)' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '9px', marginBottom: '6px' }}>
              CONTACT
            </div>
            <button
              type="button"
              onClick={handleCopyEmail}
              style={menuBtnStyle}
            >
              <span>{copied ? 'COPIED EMAIL!' : 'COPY EMAIL'}</span>
              {copied ? <Check size={12} color="#4ade80" /> : <Copy size={12} />}
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setOpen(false);
                navigate('/resume');
              }}
              style={menuBtnStyle}
            >
              <span>GET RÉSUMÉ ↗</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setOpen(false);
                onReachOut();
              }}
              style={menuBtnStyle}
            >
              <span>REACH OUT →</span>
            </button>
          </div>

          {/* Audio group */}
          <div style={{ padding: '8px 10px', borderBottom: '1px solid var(--hairline)' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '9px', marginBottom: '6px' }}>
              AUDIO
            </div>
            <button
              type="button"
              onClick={() => {
                onToggleSound(true);
              }}
              style={menuBtnStyle}
            >
              <span>TURN SOUND ON</span>
              {soundOn && <Check size={12} color="#f2b705" />}
            </button>
            <button
              type="button"
              onClick={() => {
                onToggleSound(false);
              }}
              style={menuBtnStyle}
            >
              <span>TURN SOUND OFF</span>
              {!soundOn && <Check size={12} color="#f2b705" />}
            </button>
          </div>

          {/* Navigate group */}
          <div style={{ padding: '8px 10px' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '9px', marginBottom: '6px' }}>
              NAVIGATE
            </div>
            <button
              type="button"
              onClick={() => {
                soundEngine.playChannelStatic();
                setOpen(false);
                navigate('/arcade');
              }}
              style={menuBtnStyle}
            >
              <span>OPEN ARCADE →</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setOpen(false);
                navigate('/minimal');
              }}
              style={menuBtnStyle}
            >
              <span>GO TO MINIMAL →</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setOpen(false);
                navigate('/');
              }}
              style={menuBtnStyle}
            >
              <span>BACK TO CHOOSER ←</span>
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          soundEngine.playClick(540);
          setOpen((v) => !v);
        }}
        style={{
          background: open ? 'var(--amber)' : '#141414',
          color: open ? '#0d0d0d' : 'var(--amber)',
          border: '1px solid var(--amber)',
          padding: '8px 14px',
          fontWeight: 700,
          fontSize: '12px',
          letterSpacing: '0.08em',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          boxShadow: '0 4px 18px rgba(0,0,0,0.65)',
        }}
      >
        <span>CTRL</span>
        {open ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
      </button>
    </div>
  );
}

const menuBtnStyle: React.CSSProperties = {
  width: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  background: 'transparent',
  border: 'none',
  color: '#eae6df',
  padding: '5px 2px',
  fontSize: '11px',
  textAlign: 'left',
};
