// src/components/Footer/Footer.jsx
export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer style={{
      background: 'var(--bg-2)',
      borderTop: '1px solid var(--border)',
      padding: '3rem 0',
    }}>
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
          {/* Logo */}
          <div>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '22px', marginBottom: '4px' }}>
              PAM<span style={{ color: 'var(--accent)' }}>.</span>
            </p>
            <p style={{ fontSize: '13px', color: 'var(--text-3)' }}>
              Full-Stack Developer · Lagos, Nigeria
            </p>
          </div>

          {/* Links */}
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            {['#about', '#skills', '#projects', '#services', '#contact'].map(href => (
              <a key={href} href={href} style={{
                fontSize: '13px', color: 'var(--text-3)', textDecoration: 'none',
                fontFamily: 'var(--font-display)', fontWeight: 500, textTransform: 'capitalize',
                transition: 'color .2s',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--accent)'}
              onMouseLeave={e => e.target.style.color = 'var(--text-3)'}
              >{href.replace('#', '')}</a>
            ))}
          </div>

          {/* Copyright */}
          <p style={{ fontSize: '13px', color: 'var(--text-3)' }}>
            © {year} Okun Pamilerin. All rights reserved.
          </p>
        </div>

        {/* Tagline */}
        <div style={{ textAlign: 'center', marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
          <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '13px', color: 'var(--text-3)', letterSpacing: '0.1em' }}>
            "FROM IDEA TO LIVE WEBSITE — I MAKE IT HAPPEN."
          </p>
        </div>
      </div>
    </footer>
  )
}
