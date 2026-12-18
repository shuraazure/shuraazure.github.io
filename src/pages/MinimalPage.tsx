import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Copy, Tv, FileText } from 'lucide-react';
import {
  PROFILE,
  EXPERIENCE,
  FEATURED_PROJECTS,
  PUBLICATIONS,
  CERTIFICATIONS,
  SKILLS_MATRIX,
  REAL_GITHUB_REPOS,
} from '../data/profile';

export function MinimalPage() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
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
        minHeight: '100vh',
        background: '#0e0f12',
        color: '#e8e6e1',
        fontFamily: 'var(--font-sans)',
      }}
    >
      {/* Top Bar */}
      <header
        style={{
          borderBottom: '1px solid rgba(255,255,255,0.1)',
          background: 'rgba(14,15,18,0.94)',
          position: 'sticky',
          top: 0,
          zIndex: 30,
          backdropFilter: 'blur(8px)',
        }}
      >
        <div
          style={{
            maxWidth: '920px',
            margin: '0 auto',
            padding: '14px 20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Link
              to="/"
              style={{
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                fontSize: '13px',
                color: '#f2b705',
                border: '1px solid rgba(242,183,5,0.45)',
                padding: '3px 7px',
              }}
            >
              HR
            </Link>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>THE BRIEF // MINIMAL</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <Link
              to="/resume"
              style={{
                fontSize: '12px',
                fontFamily: 'var(--font-mono)',
                color: '#d4d4d8',
                border: '1px solid rgba(255,255,255,0.16)',
                padding: '6px 10px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
              }}
            >
              <FileText size={13} /> RÉSUMÉ
            </Link>
            <Link
              to="/creative"
              style={{
                fontSize: '12px',
                fontFamily: 'var(--font-mono)',
                fontWeight: 700,
                background: '#f2b705',
                color: '#0e0f12',
                padding: '6px 12px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Tv size={13} /> BROADCAST MODE ↗
            </Link>
          </div>
        </div>
      </header>

      <main style={{ maxWidth: '920px', margin: '0 auto', padding: '48px 20px 80px' }}>
        {/* Intro */}
        <section style={{ marginBottom: '48px' }}>
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '12px',
              color: '#f2b705',
              marginBottom: '10px',
            }}
          >
            {PROFILE.location} · {PROFILE.education.school} ({PROFILE.education.period})
          </div>
          <h1
            style={{
              margin: '0 0 14px',
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(34px, 5vw, 52px)',
              lineHeight: 1.08,
              color: '#ffffff',
            }}
          >
            {PROFILE.name}
          </h1>
          <p
            style={{
              margin: '0 0 22px',
              fontSize: '16px',
              lineHeight: 1.65,
              color: '#b8b5ad',
              maxWidth: '720px',
            }}
          >
            {PROFILE.bioManifesto}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', fontSize: '12px' }}>
            <button
              type="button"
              onClick={copyEmail}
              style={{
                background: '#ffffff',
                color: '#0e0f12',
                border: 'none',
                padding: '8px 14px',
                fontWeight: 600,
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied Email!' : PROFILE.contacts.email}
            </button>
            <a
              href={PROFILE.contacts.github}
              target="_blank"
              rel="noreferrer"
              style={pillLinkStyle}
            >
              GitHub ({PROFILE.contacts.publicRepoCount} repos) <ArrowUpRight size={13} />
            </a>
            <a
              href={PROFILE.contacts.linkedin}
              target="_blank"
              rel="noreferrer"
              style={pillLinkStyle}
            >
              LinkedIn <ArrowUpRight size={13} />
            </a>
            <a href={`tel:${PROFILE.contacts.phone}`} style={pillLinkStyle}>
              {PROFILE.contacts.phone}
            </a>
          </div>
        </section>

        {/* Key Metrics Strip */}
        <section
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
            gap: '12px',
            marginBottom: '48px',
          }}
        >
          {[
            { num: '92.6%', label: 'OTIF SLA Compliance (+14.2%)' },
            { num: '<12ms', label: 'DuckDB Parquet Query Latency' },
            { num: '250+ tok/s', label: 'Nebius Agentic Inference P50' },
            { num: '$1.2M+', label: 'Export Revenue Safeguarded' },
          ].map((m) => (
            <div
              key={m.label}
              style={{
                border: '1px solid rgba(255,255,255,0.12)',
                background: 'rgba(255,255,255,0.02)',
                padding: '16px',
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: '22px',
                  fontWeight: 700,
                  color: '#f2b705',
                }}
              >
                {m.num}
              </div>
              <div style={{ fontSize: '12px', color: '#9a958d', marginTop: '4px' }}>{m.label}</div>
            </div>
          ))}
        </section>

        {/* Experience */}
        <section style={{ marginBottom: '48px' }}>
          <h2 style={sectionTitleStyle}>EXPERIENCE</h2>
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.company}
              style={{
                border: '1px solid rgba(255,255,255,0.12)',
                padding: '22px',
                background: 'rgba(255,255,255,0.02)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '8px',
                  marginBottom: '6px',
                }}
              >
                <strong style={{ fontSize: '18px', color: '#fff' }}>{exp.company}</strong>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#f2b705' }}>
                  {exp.period}
                </span>
              </div>
              <div style={{ fontSize: '13px', color: '#9a958d', marginBottom: '16px' }}>
                {exp.role} · {exp.location}
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {exp.highlights.map((h) => (
                  <div
                    key={h.label}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr auto',
                      gap: '12px',
                      borderTop: '1px solid rgba(255,255,255,0.06)',
                      paddingTop: '10px',
                      alignItems: 'baseline',
                    }}
                  >
                    <div style={{ fontSize: '13px', lineHeight: 1.6, color: '#d4d1c9' }}>
                      <strong style={{ color: '#fff' }}>{h.label}: </strong>
                      {h.detail}
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '11px',
                        color: '#4ade80',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {h.metric}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Featured Projects */}
        <section style={{ marginBottom: '48px' }}>
          <h2 style={sectionTitleStyle}>SHIPPED SYSTEMS &amp; PROJECTS</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '16px',
            }}
          >
            {FEATURED_PROJECTS.map((proj) => (
              <article
                key={proj.slug}
                style={{
                  border: '1px solid rgba(255,255,255,0.12)',
                  padding: '20px',
                  background: '#13151a',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '14px',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '10px',
                      color: proj.accent,
                      marginBottom: '8px',
                    }}
                  >
                    <span>{proj.channelCode}</span>
                    {proj.githubUrl && (
                      <a href={proj.githubUrl} target="_blank" rel="noreferrer">
                        SOURCE ↗
                      </a>
                    )}
                  </div>
                  <h3 style={{ margin: '0 0 8px', fontSize: '16px', color: '#ffffff' }}>
                    {proj.title}
                  </h3>
                  <p style={{ margin: '0 0 10px', fontSize: '13px', color: '#a1a1aa', lineHeight: 1.55 }}>
                    {proj.description}
                  </p>
                  <ul style={{ margin: 0, paddingLeft: '16px', fontSize: '12px', color: '#d4d4d8', lineHeight: 1.55 }}>
                    {proj.impact.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '11px',
                      color: proj.accent,
                      marginBottom: '8px',
                    }}
                  >
                    {proj.metric}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {proj.stack.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          fontSize: '11px',
                          padding: '2px 7px',
                          background: 'rgba(255,255,255,0.06)',
                          color: '#e4e4e7',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Publications & Certifications */}
        <section style={{ marginBottom: '48px' }}>
          <h2 style={sectionTitleStyle}>PUBLICATIONS &amp; CERTIFICATIONS</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {PUBLICATIONS.map((pub) => (
              <a
                key={pub.docId}
                href={pub.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  border: '1px solid rgba(242,183,5,0.38)',
                  background: 'rgba(242,183,5,0.06)',
                  padding: '16px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '14px',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#ffffff' }}>
                    IEEE Published: {pub.title}
                  </div>
                  <div style={{ fontSize: '12px', color: '#cbd5e1', marginTop: '4px' }}>
                    {pub.summary}
                  </div>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', color: '#f2b705' }}>
                  {pub.metric} ↗
                </span>
              </a>
            ))}

            {CERTIFICATIONS.map((c) => (
              <a
                key={c.code}
                href={c.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  border: '1px solid rgba(255,255,255,0.12)',
                  padding: '14px 20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '14px',
                  flexWrap: 'wrap',
                }}
              >
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 700, color: '#fff' }}>
                    {c.name} ({c.code})
                  </div>
                  <div style={{ fontSize: '12px', color: '#9a958d', marginTop: '3px' }}>
                    {c.detail}
                  </div>
                </div>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: '#38bdf8' }}>
                  {c.issuer.toUpperCase()} ↗
                </span>
              </a>
            ))}
          </div>
        </section>

        {/* Public GitHub Repositories */}
        <section style={{ marginBottom: '48px' }}>
          <h2 style={sectionTitleStyle}>PUBLIC REPOSITORIES · GITHUB/{PROFILE.contacts.githubHandle.toUpperCase()}</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '12px',
            }}
          >
            {REAL_GITHUB_REPOS.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                style={{
                  border: '1px solid rgba(255,255,255,0.1)',
                  padding: '14px',
                  background: '#121419',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    gap: '10px',
                    fontSize: '13px',
                    fontWeight: 600,
                    color: '#fff',
                  }}
                >
                  <span style={{ minWidth: 0, overflowWrap: 'anywhere' }}>{repo.name}</span>
                  <ArrowUpRight size={14} color="#f2b705" style={{ flexShrink: 0, marginTop: '2px' }} />
                </div>
                <div style={{ fontSize: '12px', color: '#9a958d' }}>{repo.note}</div>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', color: '#38bdf8' }}>
                  {repo.language} {repo.stars > 0 ? `· ★${repo.stars}` : ''}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Skills & Education */}
        <section>
          <h2 style={sectionTitleStyle}>SKILLS, EDUCATION &amp; LANGUAGES</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '16px',
              marginBottom: '20px',
            }}
          >
            {SKILLS_MATRIX.map((group) => (
              <div
                key={group.category}
                style={{
                  border: '1px solid rgba(255,255,255,0.1)',
                  padding: '16px',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    color: '#f2b705',
                    marginBottom: '10px',
                  }}
                >
                  {group.category.toUpperCase()}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {group.items.map((item) => (
                    <span
                      key={item}
                      style={{
                        fontSize: '12px',
                        padding: '3px 8px',
                        background: 'rgba(255,255,255,0.06)',
                        color: '#e4e4e7',
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              borderTop: '1px solid rgba(255,255,255,0.1)',
              paddingTop: '16px',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '12px',
              fontSize: '12px',
              color: '#9a958d',
            }}
          >
            <span>
              <strong>{PROFILE.education.school}</strong> — {PROFILE.education.degree} (GPA{' '}
              {PROFILE.education.gpa})
            </span>
            <span>
              Languages:{' '}
              {PROFILE.languages.map((l) => `${l.name} (${l.level})`).join(' · ')}
            </span>
          </div>
        </section>
      </main>
    </div>
  );
}

const sectionTitleStyle: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: '12px',
  letterSpacing: '0.14em',
  color: '#f2b705',
  borderBottom: '1px solid rgba(255,255,255,0.12)',
  paddingBottom: '8px',
  marginBottom: '16px',
};

const pillLinkStyle: React.CSSProperties = {
  border: '1px solid rgba(255,255,255,0.2)',
  color: '#e8e6e1',
  padding: '8px 12px',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '5px',
};
