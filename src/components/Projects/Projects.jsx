// src/components/Projects/Projects.jsx
import { useState } from 'react'

const PROJECTS = [
  {
    title: 'Personal Finance Tracker',
    description: 'A full-stack finance management app with JWT authentication, transaction tracking, budget planning, savings goals, and an interactive dashboard with charts.',
    tags: ['React', 'PHP', 'MySQL', 'Chart.js'],
    github: 'https://github.com/pam827/finance-tracker',
    demo: '#',
    emoji: '💰',
    color: '#10b981',
  },
  {
    title: 'Phorladen Global Services',
    description: 'A professional business website for a global services company. Features service listings, lead generation forms, and a clean corporate design.',
    tags: ['React', 'PHP', 'MySQL', 'CSS'],
    github: 'https://github.com/pam827/phorladen',
    demo: '#',
    emoji: '🌍',
    color: '#6366f1',
  },
  {
    title: 'Facebook Clone',
    description: 'A social media platform clone replicating core Facebook features including user authentication, posts, news feed, and user profiles.',
    tags: ['React', 'PHP', 'MySQL'],
    github: 'https://github.com/pam827/facebook-clone',
    demo: '#',
    emoji: '📘',
    color: '#1877f2',
  },
  {
    title: 'E-Commerce Platform',
    description: 'A full-featured online store with product listings, shopping cart, checkout flow, and admin dashboard for managing inventory and orders.',
    tags: ['React', 'PHP', 'MySQL', 'REST API'],
    github: 'https://github.com/pam827',
    demo: '#',
    emoji: '🛒',
    color: '#f59e0b',
  },
]

export default function Projects() {
  const [showAll, setShowAll] = useState(false)
  const displayed = showAll ? PROJECTS : PROJECTS.slice(0, 3)

  return (
    <section id="projects" className="section">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="section-tag">My Work</span>
            <h2 className="section-title" style={{ marginBottom: 0 }}>Featured Projects</h2>
          </div>
          <a href="https://github.com/pam827" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ fontSize: '13px' }}>
            View All on GitHub ↗
          </a>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
          {displayed.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>

        {!showAll && PROJECTS.length > 3 && (
          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <button onClick={() => setShowAll(true)} className="btn btn-outline">
              Show More Projects
            </button>
          </div>
        )}
      </div>
    </section>
  )
}

function ProjectCard({ project: p }) {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{
          width: 52, height: 52, borderRadius: '14px', display: 'flex',
          alignItems: 'center', justifyContent: 'center', fontSize: '26px',
          background: p.color + '18', flexShrink: 0,
        }}>{p.emoji}</div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <a href={p.github} target="_blank" rel="noreferrer" style={{
            width: 34, height: 34, borderRadius: '50%', display: 'flex',
            alignItems: 'center', justifyContent: 'center', fontSize: '12px',
            fontFamily: 'var(--font-display)', fontWeight: 700,
            background: 'var(--bg-3)', border: '1px solid var(--border)',
            textDecoration: 'none', transition: 'all .2s', color: 'var(--text)',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text)' }}
          title="GitHub">GH</a>
          <a href={p.demo} target="_blank" rel="noreferrer" style={{
            width: 34, height: 34, borderRadius: '50%', display: 'flex',
            alignItems: 'center', justifyContent: 'center', fontSize: '14px',
            background: 'var(--bg-3)', border: '1px solid var(--border)',
            textDecoration: 'none', transition: 'all .2s', color: 'var(--text)',
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text)' }}
          title="Live Demo">↗</a>
        </div>
      </div>

      <div style={{ flex: 1 }}>
        <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '17px', marginBottom: '8px' }}>{p.title}</h3>
        <p style={{ color: 'var(--text-2)', fontSize: '14px', lineHeight: 1.6 }}>{p.description}</p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', paddingTop: '0.75rem', borderTop: '1px solid var(--border)' }}>
        {p.tags.map(t => (
          <span key={t} style={{
            fontSize: '11px', fontFamily: 'var(--font-display)', fontWeight: 600,
            padding: '3px 10px', borderRadius: '99px',
            background: p.color + '15', color: p.color,
            border: `1px solid ${p.color}30`,
          }}>{t}</span>
        ))}
      </div>
    </div>
  )
}