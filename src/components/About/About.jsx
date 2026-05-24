// src/components/About/About.jsx
export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }} className="about-grid">

          {/* Left — Photo */}
          <div style={{ position: 'relative' }}>
            <div style={{
              width: '100%', aspectRatio: '4/5', borderRadius: '24px',
              border: '1px solid var(--border)',
              position: 'relative', overflow: 'hidden',
            }}>
              <img
                src="/photo.jpg"
                alt="Okun Pamilerin"
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'top',
                  borderRadius: '24px',
                }}
              />

              {/* Decorative corner */}
              <div style={{
                position: 'absolute', bottom: 0, right: 0,
                width: 120, height: 120,
                background: 'linear-gradient(135deg, transparent 50%, var(--accent-glow) 100%)',
                borderRadius: '24px 0 24px 0',
              }} />
            </div>

            {/* Floating badge */}
            <div style={{
              position: 'absolute', bottom: '2rem', left: '-1.5rem',
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: '14px', padding: '1rem 1.25rem',
              boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
              animation: 'float 3s ease-in-out infinite',
            }}>
              <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '22px', color: 'var(--accent)' }}>2+</p>
              <p style={{ fontSize: '12px', color: 'var(--text-2)', marginTop: '2px' }}>Years Coding</p>
            </div>

            {/* Decorative dots */}
            <div style={{
              position: 'absolute', top: '-1rem', right: '-1rem',
              width: 80, height: 80,
              backgroundImage: 'radial-gradient(circle, var(--text-3) 1px, transparent 1px)',
              backgroundSize: '10px 10px',
              opacity: 0.5,
            }} />
          </div>

          {/* Right — Content */}
          <div>
            <span className="section-tag">About Me</span>
            <h2 className="section-title">
              A Developer Who Cares About Results
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-2)', fontSize: '16px' }}>
              <p>
                I'm Pamilerin — a Full-Stack Web Developer studying Industrial Relations
                and Personnel Management at Lagos State University. My path into tech wasn't
                traditional, and that's exactly what makes my perspective different.
              </p>
              <p>
                I started with curiosity — wondering how websites actually work behind the scenes.
                That curiosity turned into a skill set. Today I build complete web applications
                from the database all the way to the interface users interact with.
              </p>
              <p>
                My goal is simple: build things that solve real problems for real people —
                whether that's a business in Lagos or a client across the globe.
              </p>
            </div>

            {/* Quick facts */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '2rem' }}>
              {[
                { icon: '🎓', label: 'University', value: 'Lagos State University' },
                { icon: '📍', label: 'Location',   value: 'Lagos, Nigeria' },
                { icon: '💼', label: 'Available',  value: 'Freelance & Full-time' },
                { icon: '🌐', label: 'Focus',      value: 'Full-Stack Development' },
              ].map(f => (
                <div key={f.label} style={{
                  background: 'var(--surface)', border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-sm)', padding: '1rem',
                }}>
                  <p style={{ fontSize: '20px', marginBottom: '4px' }}>{f.icon}</p>
                  <p style={{ fontSize: '11px', color: 'var(--text-3)', fontFamily: 'var(--font-display)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{f.label}</p>
                  <p style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text)', marginTop: '2px' }}>{f.value}</p>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              <a href="#contact" className="btn btn-primary">Work With Me</a>
              <a href="/cv.pdf" download className="btn btn-outline">Download CV</a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  )
}