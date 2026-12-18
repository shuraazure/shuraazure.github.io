import { Link } from 'react-router-dom';
import { Printer, ArrowLeft, Tv } from 'lucide-react';
import {
  PROFILE,
  EXPERIENCE,
  FEATURED_PROJECTS,
  PUBLICATIONS,
  CERTIFICATIONS,
  SKILLS_MATRIX,
} from '../data/profile';

export function ResumePage() {
  return (
    <div style={{ minHeight: '100vh', background: '#17171a', padding: '24px 16px 48px' }}>
      {/* Action Bar (hidden when printing) */}
      <div
        className="no-print"
        style={{
          maxWidth: '850px',
          margin: '0 auto 18px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
        }}
      >
        <div style={{ display: 'flex', gap: '10px' }}>
          <Link
            to="/minimal"
            style={{
              background: '#27272a',
              color: '#fff',
              padding: '8px 12px',
              fontSize: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <ArrowLeft size={14} /> Minimal Brief
          </Link>
          <Link
            to="/creative"
            style={{
              background: '#27272a',
              color: '#f2b705',
              padding: '8px 12px',
              fontSize: '12px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <Tv size={14} /> Broadcast Mode
          </Link>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          style={{
            background: '#f2b705',
            color: '#0d0d0d',
            border: 'none',
            padding: '8px 16px',
            fontSize: '12px',
            fontWeight: 700,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <Printer size={14} /> PRINT / SAVE PDF
        </button>
      </div>

      {/* Printable White Sheet */}
      <article
        className="print-sheet"
        style={{
          maxWidth: '850px',
          margin: '0 auto',
          background: '#ffffff',
          color: '#18181b',
          padding: '36px 42px',
          fontFamily: 'var(--font-sans)',
          boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
        }}
      >
        {/* Header */}
        <header style={{ textAlign: 'center', borderBottom: '2px solid #0e5484', paddingBottom: '12px', marginBottom: '14px' }}>
          <h1 style={{ margin: 0, fontSize: '28px', letterSpacing: '0.02em', color: '#111827' }}>
            {PROFILE.name.toUpperCase()}
          </h1>
          <div style={{ fontSize: '12px', color: '#374151', marginTop: '4px' }}>
            {PROFILE.location} · {PROFILE.contacts.phone} · {PROFILE.contacts.email}
          </div>
          <div style={{ fontSize: '12px', color: '#0e5484', marginTop: '3px', display: 'flex', justifyContent: 'center', gap: '16px' }}>
            <a href={PROFILE.contacts.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={PROFILE.contacts.github} target="_blank" rel="noreferrer">
              GitHub ({PROFILE.contacts.githubHandle})
            </a>
            <a href={PUBLICATIONS[0].url} target="_blank" rel="noreferrer">
              IEEE Xplore (Doc 11502364)
            </a>
          </div>
        </header>

        <p style={{ margin: '0 0 14px', fontSize: '12.5px', lineHeight: 1.5, color: '#27272a' }}>
          {PROFILE.bioManifesto}
        </p>

        {/* Education */}
        <section style={{ marginBottom: '14px' }}>
          <h2 style={cvHeadingStyle}>EDUCATION</h2>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 700 }}>
            <span>{PROFILE.education.school}</span>
            <span>{PROFILE.education.period}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#3f3f46' }}>
            <span>
              {PROFILE.education.degree} (GPA: {PROFILE.education.gpa})
            </span>
            <span>{PROFILE.education.location}</span>
          </div>
        </section>

        {/* Experience */}
        <section style={{ marginBottom: '14px' }}>
          <h2 style={cvHeadingStyle}>EXPERIENCE</h2>
          {EXPERIENCE.map((exp) => (
            <div key={exp.company}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', fontWeight: 700 }}>
                <span>{exp.company}</span>
                <span>{exp.period}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontStyle: 'italic', color: '#3f3f46', marginBottom: '6px' }}>
                <span>{exp.role}</span>
                <span>{exp.location}</span>
              </div>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '12px', lineHeight: 1.48, color: '#27272a' }}>
                {exp.highlights.map((h) => (
                  <li key={h.label} style={{ marginBottom: '3px' }}>
                    <strong>{h.label}:</strong> {h.detail} (<strong>{h.metric}</strong>)
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Projects */}
        <section style={{ marginBottom: '14px' }}>
          <h2 style={cvHeadingStyle}>FEATURED PROJECTS</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {FEATURED_PROJECTS.map((proj) => (
              <div key={proj.slug}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px' }}>
                  <span>
                    <strong>{proj.title}</strong> | <em>{proj.stack.join(', ')}</em>
                  </span>
                  <span style={{ fontWeight: 600, fontSize: '11.5px', color: '#0e5484' }}>2026</span>
                </div>
                <div style={{ fontSize: '11.8px', color: '#27272a', lineHeight: 1.45, marginTop: '2px' }}>
                  {proj.description} <strong>Impact:</strong> {proj.metric}.
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Publications & Certifications */}
        <section style={{ marginBottom: '14px' }}>
          <h2 style={cvHeadingStyle}>PUBLICATIONS &amp; CERTIFICATIONS</h2>
          <div style={{ fontSize: '12px', lineHeight: 1.5, color: '#27272a' }}>
            <div>
              <strong>IEEE Xplore (Doc {PUBLICATIONS[0].docId}):</strong> {PUBLICATIONS[0].title} —{' '}
              {PUBLICATIONS[0].metric}.
            </div>
            {CERTIFICATIONS.map((c) => (
              <div key={c.code}>
                <strong>
                  {c.issuer} ({c.code}):
                </strong>{' '}
                {c.name} — {c.detail}
              </div>
            ))}
          </div>
        </section>

        {/* Skills & Languages */}
        <section>
          <h2 style={cvHeadingStyle}>TECHNICAL SKILLS &amp; LANGUAGES</h2>
          <div style={{ fontSize: '11.8px', lineHeight: 1.5, color: '#27272a' }}>
            {SKILLS_MATRIX.map((g) => (
              <div key={g.category}>
                <strong>{g.category}:</strong> {g.items.join(', ')}
              </div>
            ))}
            <div>
              <strong>Languages:</strong>{' '}
              {PROFILE.languages.map((l) => `${l.name} (${l.level})`).join(', ')}
            </div>
          </div>
        </section>
      </article>
    </div>
  );
}

const cvHeadingStyle: React.CSSProperties = {
  fontSize: '12px',
  letterSpacing: '0.08em',
  color: '#0f4539',
  borderBottom: '1px solid #18181b',
  paddingBottom: '2px',
  margin: '0 0 8px',
};
