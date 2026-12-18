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
        left: '22px',
        bottom: '20px',
        zIndex: 82,
        fontFamily: 'var(--font-mono)',
      }}
    >
      {open && (
        <div
          style={{
            marginBottom: '8px',
            width: '216px',
            background: 'rgba(13, 13, 15, 0.94)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(216, 177, 109, 0.55)',
            boxShadow: '0 18px 46px rgba(0, 0, 0, 0.85)',
            fontSize: '10.5px',
          }}
        >
          <div style={{ padding: '9px 11px', borderBottom: '1px solid var(--hairline-soft)' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '8.5px', letterSpacing: '0.14em', marginBottom: '5px' }}>
              CONTACT
            </div>
            <button type="button" onClick={handleCopyEmail} style={menuBtnStyle}>
              <span>{copied ? 'COPIED!' : 'COPY EMAIL'}</span>
              {copied ? <Check size={12} color="#4ade80" /> : <Copy size={11} />}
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

          <div style={{ padding: '9px 11px', borderBottom: '1px solid var(--hairline-soft)' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '8.5px', letterSpacing: '0.14em', marginBottom: '5px' }}>
              AUDIO
            </div>
            <button type="button" onClick={() => onToggleSound(true)} style={menuBtnStyle}>
              <span>SOUND ON</span>
              {soundOn && <Check size={11} color="#d8b16d" />}
            </button>
            <button type="button" onClick={() => onToggleSound(false)} style={menuBtnStyle}>
              <span>SOUND OFF</span>
              {!soundOn && <Check size={11} color="#d8b16d" />}
            </button>
          </div>

          <div style={{ padding: '9px 11px' }}>
            <div style={{ color: 'var(--text-muted)', fontSize: '8.5px', letterSpacing: '0.14em', marginBottom: '5px' }}>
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
          height: '34px',
          minWidth: '92px',
          background: open ? 'rgba(216, 177, 109, 0.94)' : 'rgba(16, 14, 12, 0.72)',
          backdropFilter: 'blur(8px)',
          color: open ? '#0d0d0d' : 'var(--amber)',
          border: '1px solid rgba(216, 177, 109, 0.45)',
          padding: '0 13px',
          fontWeight: 700,
          fontSize: '10.5px',
          letterSpacing: '0.14em',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <span>CTRL</span>
        {open ? <ChevronDown size={13} /> : <ChevronUp size={13} />}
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
  color: '#ede9e0',
  padding: '5px 0',
  fontSize: '10.5px',
  letterSpacing: '0.06em',
  textAlign: 'left',
};
