// src/components/Skills/Skills.jsx

const SKILLS = [
  { name: 'HTML5',       level: 90, icon: '🌐', color: '#e34f26' },
  { name: 'CSS3',        level: 85, icon: '🎨', color: '#1572b6' },
  { name: 'JavaScript',  level: 78, icon: '⚡', color: '#f7df1e' },
  { name: 'React',       level: 75, icon: '⚛️', color: '#61dafb' },
  { name: 'PHP',         level: 80, icon: '🐘', color: '#777bb4' },
  { name: 'MySQL',       level: 75, icon: '🗄️', color: '#4479a1' },
]

const TOOLS = [
  'VS Code', 'Git & GitHub', 'Vite', 'REST APIs',
  'Responsive Design', 'XAMPP', 'Figma (Basic)', 'Linux CLI',
]

export default function Skills() {
  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-2)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-tag">What I Know</span>
          <h2 className="section-title">Skills & Technologies</h2>
          <p style={{ color: 'var(--text-2)', maxWidth: 480, margin: '0 auto', fontSize: '16px' }}>
            A focused stack that lets me build complete products — from database design to polished interfaces.
          </p>
        </div>

        {/* Skill bars */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '3rem' }} className="skills-grid">
          {SKILLS.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} delay={i * 80} />
          ))}
        </div>

        {/* Tools */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', padding: '2rem',
        }}>
          <p style={{
            fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '13px',
            letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-3)',
            marginBottom: '1.25rem',
          }}>Tools & Environment</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {TOOLS.map(t => (
              <span key={t} style={{
                background: 'var(--bg-3)', border: '1px solid var(--border)',
                borderRadius: '99px', padding: '6px 16px',
                fontSize: '13px', fontFamily: 'var(--font-display)', fontWeight: 500,
                color: 'var(--text-2)', transition: 'all .2s', cursor: 'default',
              }}
              onMouseEnter={e => { e.target.style.borderColor = 'var(--accent)'; e.target.style.color = 'var(--accent)' }}
              onMouseLeave={e => { e.target.style.borderColor = 'var(--border)'; e.target.style.color = 'var(--text-2)' }}
              >{t}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .skills-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function SkillBar({ skill, delay }) {
  return (
    <div className="card" style={{ padding: '1.25rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{
            width: 36, height: 36, borderRadius: '10px', display: 'flex',
            alignItems: 'center', justifyContent: 'center', fontSize: '18px',
            background: skill.color + '18',
          }}>{skill.icon}</span>
          <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '15px' }}>{skill.name}</span>
        </div>
        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--accent)', fontSize: '14px' }}>
          {skill.level}%
        </span>
      </div>
      <div style={{ height: 6, background: 'var(--bg-3)', borderRadius: 3, overflow: 'hidden' }}>
        <div style={{
          height: '100%',
          width: `${skill.level}%`,
          background: `linear-gradient(90deg, ${skill.color}, ${skill.color}cc)`,
          borderRadius: 3,
          animation: `fadeIn 1s ease ${delay}ms both`,
          transformOrigin: 'left',
        }} />
      </div>
    </div>
  )
}
