// src/components/shared/Navbar.jsx
import { useState, useEffect } from 'react'
import { useTheme } from '../../context/ThemeContext'

const LINKS = [
  { label: 'About',    href: '#about' },
  { label: 'Skills',   href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Contact',  href: '#contact' },
]

export default function Navbar() {
  const { dark, toggle } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      padding: '1rem 0',
      background: scrolled ? (dark ? 'rgba(8,12,20,0.92)' : 'rgba(248,247,244,0.92)') : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      transition: 'all .3s',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        {/* Logo */}
        <a href="#home" style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '20px', color: 'var(--text)', textDecoration: 'none', letterSpacing: '-0.02em' }}>
          PAM<span style={{ color: 'var(--accent)' }}>.</span>
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2.5rem' }} className="nav-links">
          {LINKS.map(l => (
            <a key={l.href} href={l.href} style={{
              fontFamily: 'var(--font-display)', fontWeight: 500, fontSize: '14px',
              color: 'var(--text-2)', textDecoration: 'none', transition: 'color .2s',
            }}
            onMouseEnter={e => e.target.style.color = 'var(--accent)'}
            onMouseLeave={e => e.target.style.color = 'var(--text-2)'}
            onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Right side */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {/* Theme toggle */}
          <button onClick={toggle} style={{
            background: 'var(--surface)', border: '1px solid var(--border)',
            borderRadius: '99px', width: 40, height: 40, cursor: 'pointer',
            fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all .2s',
          }}>
            {dark ? '☀️' : '🌙'}
          </button>

          {/* Hire me */}
          <a href="#contact" className="btn btn-primary" style={{ padding: '0.55rem 1.25rem', fontSize: '13px' }} onClick={() => setMenuOpen(false)}>
            Hire Me
          </a>

          {/* Mobile burger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="burger" style={{
            background: 'none', border: 'none', cursor: 'pointer',
            display: 'none', flexDirection: 'column', gap: '5px', padding: '4px',
          }}>
            <span style={{ width: 22, height: 2, background: 'var(--text)', display: 'block', transition: 'all .2s', transform: menuOpen ? 'rotate(45deg) translateY(7px)' : 'none' }} />
            <span style={{ width: 22, height: 2, background: 'var(--text)', display: 'block', opacity: menuOpen ? 0 : 1, transition: 'opacity .2s' }} />
            <span style={{ width: 22, height: 2, background: 'var(--text)', display: 'block', transition: 'all .2s', transform: menuOpen ? 'rotate(-45deg) translateY(-7px)' : 'none' }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: dark ? 'rgba(8,12,20,0.98)' : 'rgba(248,247,244,0.98)',
          borderTop: '1px solid var(--border)',
          padding: '1.5rem',
          display: 'flex', flexDirection: 'column', gap: '1.25rem',
        }}>
          {LINKS.map(l => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} style={{
              fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: '18px',
              color: 'var(--text)', textDecoration: 'none',
            }}>{l.label}</a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-links { display: none !important; }
          .burger { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
