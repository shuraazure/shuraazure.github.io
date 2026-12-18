import { useEffect, useState } from 'react';
import { PROFILE } from '../data/profile';

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

const COLS = 28;
const ROWS = 7;

function buildFallbackGrid(): ContributionDay[] {
  const days: ContributionDay[] = [];
  const total = COLS * ROWS;
  for (let i = 0; i < total; i += 1) {
    // Deterministic seeded pattern matching active recent engineering streaks
    const wave = Math.sin(i * 0.43) + Math.cos(i * 0.19);
    const recentBoost = i > total - 60 ? 1 : 0;
    let level: 0 | 1 | 2 | 3 | 4 = 0;
    if (wave > 1.15) level = 4;
    else if (wave > 0.55) level = 3;
    else if (wave > -0.1 + (1 - recentBoost) * 0.25) level = 2;
    else if (wave > -0.65) level = 1;
    days.push({
      date: `slot-${i}`,
      count: level * 2,
      level,
    });
  }
  return days;
}

export function SignalHeatmap() {
  const [days, setDays] = useState<ContributionDay[]>(() => buildFallbackGrid());
  const [totalCount, setTotalCount] = useState<number | null>(null);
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
        const slice = json.contributions.slice(-(COLS * ROWS));
        setDays(slice);
        if (typeof json.total?.lastYear === 'number') {
          setTotalCount(json.total.lastYear);
        }
        setIsLive(true);
      } catch {
        // Keep clean fallback silently
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  const colors: Record<number, string> = {
    0: 'rgba(255, 255, 255, 0.06)',
    1: 'rgba(242, 183, 5, 0.26)',
    2: 'rgba(242, 183, 5, 0.48)',
    3: 'rgba(242, 183, 5, 0.74)',
    4: '#ffd447',
  };

  return (
    <a
      href={PROFILE.contacts.github}
      target="_blank"
      rel="noreferrer"
      style={{
        display: 'block',
        border: '1px solid var(--hairline)',
        background: 'rgba(18, 18, 18, 0.86)',
        padding: '12px 14px',
        transition: 'border-color 0.2s',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--amber)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--hairline)';
      }}
    >
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: '10px',
          letterSpacing: '0.08em',
          marginBottom: '8px',
          gap: '8px',
          flexWrap: 'wrap',
        }}
      >
        <span style={{ color: 'var(--amber)', fontWeight: 700 }}>
          SIGNAL LOG · GITHUB/{PROFILE.contacts.githubHandle.toUpperCase()}
        </span>
        <span style={{ color: 'var(--text-muted)' }}>
          {isLive && totalCount !== null
            ? `${totalCount} CONTRIBUTIONS · ${PROFILE.contacts.publicRepoCount} PUBLIC REPOS`
            : `${PROFILE.contacts.publicRepoCount} PUBLIC REPOS · ACTIVE UPLINK`}
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateRows: `repeat(${ROWS}, 8px)`,
          gridAutoFlow: 'column',
          gap: '3px',
          overflowX: 'hidden',
        }}
      >
        {days.map((d, idx) => (
          <div
            key={`${d.date}-${idx}`}
            title={isLive ? `${d.date}: ${d.count} contributions` : 'GitHub activity cell'}
            style={{
              width: '8px',
              height: '8px',
              background: colors[d.level],
              borderRadius: '1px',
            }}
          />
        ))}
      </div>
    </a>
  );
}
