import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const COLS = 52;
const ROWS = 7;
const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

function buildFallbackGrid(): ContributionDay[] {
  const days: ContributionDay[] = [];
  const total = COLS * ROWS;
  for (let i = 0; i < total; i += 1) {
    const wave = Math.sin(i * 0.37) + Math.cos(i * 0.14);
    const boost = i > total - 95 ? 0.55 : 0;
    let level: 0 | 1 | 2 | 3 | 4 = 0;
    if (wave + boost > 1.35) level = 4;
    else if (wave + boost > 0.72) level = 3;
    else if (wave + boost > 0.15) level = 2;
    else if (wave + boost > -0.35) level = 1;
    days.push({ date: `slot-${i}`, count: level, level });
  }
  return days;
}

export function SignalHeatmap() {
  const [days, setDays] = useState<ContributionDay[]>(() => buildFallbackGrid());
  const [totalCount, setTotalCount] = useState<number>(61);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${PROFILE.contacts.githubHandle}?y=last`
        );
        if (!res.ok) return;
        const json = (await res.json()) as {
          total?: { lastYear?: number };
          contributions?: ContributionDay[];
        };
        if (!active || !json.contributions?.length) return;
        setDays(json.contributions.slice(-(COLS * ROWS)));
        if (typeof json.total?.lastYear === 'number') {
          setTotalCount(json.total.lastYear);
        }
        setIsLive(true);
      } catch {
        // Keep clean fallback
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  const colors: Record<number, string> = {
    0: 'rgba(255, 255, 255, 0.055)',
    1: 'rgba(216, 177, 109, 0.25)',
    2: 'rgba(216, 177, 109, 0.48)',
    3: 'rgba(216, 177, 109, 0.76)',
    4: '#ffd966',
  };

  return (
    <a
      href={PROFILE.contacts.github}
      target="_blank"
      rel="noreferrer"
      style={{
        display: 'block',
        width: '100%',
        paddingTop: '14px',
        borderTop: '1px solid var(--hairline-soft)',
      }}
    >
      {/* Header Row with Large Tabular Count */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '10px',
          gap: '12px',
        }}
      >
        <div>
          <div style={{ fontSize: '9px', letterSpacing: '0.16em', color: 'var(--amber)' }}>
            SIGNAL LOG · GITHUB/{PROFILE.contacts.githubHandle.toUpperCase()}
          </div>
          <div style={{ fontSize: '10px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {isLive ? 'LAST 12 MONTHS · LIVE UPLINK' : 'PUBLIC COMMIT ACTIVITY'} ·{' '}
            {PROFILE.contacts.publicRepoCount} REPOS
          </div>
        </div>
        <div
          style={{
            fontFamily: 'var(--font-pixel)',
            fontSize: '26px',
            lineHeight: 1,
            color: '#ffd966',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {totalCount}
        </div>
      </div>

      {/* Month Axis */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '28px repeat(12, 1fr)',
          fontSize: '8px',
          letterSpacing: '0.08em',
          color: 'var(--text-muted)',
          marginBottom: '4px',
        }}
      >
        <span />
        {MONTHS.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>

      {/* Heatmap Body with MON/WED/FRI Axis */}
      <div style={{ display: 'grid', gridTemplateColumns: '28px 1fr', gap: '4px', alignItems: 'center' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateRows: 'repeat(7, 1fr)',
            fontSize: '7.5px',
            color: 'var(--text-muted)',
            height: '62px',
            lineHeight: 1,
          }}
        >
          <span />
          <span>MON</span>
          <span />
          <span>WED</span>
          <span />
          <span>FRI</span>
          <span />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateRows: `repeat(${ROWS}, 7px)`,
            gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))`,
            gridAutoFlow: 'column',
            gap: '2px',
          }}
        >
          {days.map((d, idx) => (
            <div
              key={`${d.date}-${idx}`}
              title={isLive ? `${d.date}: ${d.count} contributions` : 'Activity cell'}
              style={{
                width: '100%',
                height: '7px',
                background: colors[d.level],
                borderRadius: '1px',
              }}
            />
          ))}
        </div>
      </div>

      {/* Legend */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          alignItems: 'center',
          gap: '4px',
          marginTop: '6px',
          fontSize: '8px',
          letterSpacing: '0.1em',
          color: 'var(--text-muted)',
        }}
      >
        <span>LESS</span>
        {[0, 1, 2, 3, 4].map((lvl) => (
          <span
            key={lvl}
            style={{
              width: '7px',
              height: '7px',
              background: colors[lvl],
              display: 'inline-block',
            }}
          />
        ))}
        <span>MORE</span>
      </div>
    </a>
  );
}
