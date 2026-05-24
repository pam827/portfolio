// src/components/Hero/Hero.jsx
import { useEffect, useRef } from 'react'

export default function Hero() {
  const heroRef = useRef(null)

  useEffect(() => {
    const els = heroRef.current?.querySelectorAll('[data-delay]')
    els?.forEach(el => {
      el.style.opacity = 0
      el.style.transform = 'translateY(32px)'
      setTimeout(() => {
        el.style.transition = 'opacity 0.7s ease, transform 0.7s ease'
        el.style.opacity = 1
        el.style.transform = 'translateY(0)'
      }, +el.dataset.delay)
    })
  }, [])

  return (
    <section id="home" ref={heroRef} style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      paddingTop: '5rem',
    }}>
      {/* Background orbs */}
      <div style={{
        position: 'absolute', top: '15%', right: '10%',
        width: 500, height: 500, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(245,166,35,0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', left: '5%',
        width: 400, height: 400, borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Grid texture */}
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        opacity: 0.4,
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: 760 }}>
          {/* Status badge */}
          <div data-delay="100" style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            background: 'rgba(245,166,35,0.1)', border: '1px solid rgba(245,166,35,0.25)',
            borderRadius: '99px', padding: '6px 16px', marginBottom: '2rem',
          }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#22c55e', display: 'inline-block', animation: 'pulse-glow 2s infinite' }} />
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '12px', fontWeight: 600, color: 'var(--accent)', letterSpacing: '0.05em' }}>
              Available for work
            </span>
          </div>

          {/* Tagline */}
          <p data-delay="200" style={{
            fontFamily: 'var(--font-display)', fontSize: '13px', fontWeight: 700,
            letterSpacing: '0.2em', textTransform: 'uppercase',
            color: 'var(--text-2)', marginBottom: '1rem',
          }}>
            Hi, I'm Okun Pamilerin
          </p>

          {/* Main headline */}
          <h1 data-delay="300" style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(3rem, 7vw, 5.5rem)',
            fontWeight: 800,
            lineHeight: 1.05,
            letterSpacing: '-0.03em',
            marginBottom: '1.5rem',
            color: 'var(--text)',
          }}>
            I Build Web Apps
            <br />
            That <span style={{
              background: 'linear-gradient(135deg, var(--accent), var(--accent-2))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>Actually Work.</span>
          </h1>

          {/* Sub */}
          <p data-delay="400" style={{
            fontSize: '18px', color: 'var(--text-2)', maxWidth: 540,
            marginBottom: '2.5rem', lineHeight: 1.7, fontWeight: 300,
          }}>
            Full-Stack Developer based in Lagos, Nigeria. I design and build fast, 
            clean, and functional web experiences — from landing pages to complex web applications.
          </p>

          {/* CTAs */}
          <div data-delay="500" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a href="#projects" className="btn btn-primary" style={{ fontSize: '15px', padding: '0.85rem 2rem' }}>
              View My Work →
            </a>
            <a href="#contact" className="btn btn-outline" style={{ fontSize: '15px', padding: '0.85rem 2rem' }}>
              Let's Talk
            </a>
          </div>

          {/* Stats */}
          <div data-delay="600" style={{
            display: 'flex', gap: '2.5rem', marginTop: '4rem',
            paddingTop: '2.5rem', borderTop: '1px solid var(--border)',
            flexWrap: 'wrap',
          }}>
            {[
              { num: '5+', label: 'Projects Built' },
              { num: '2+', label: 'Years Learning' },
              { num: '6', label: 'Tech Skills' },
            ].map(s => (
              <div key={s.label}>
                <p style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, color: 'var(--accent)', lineHeight: 1 }}>{s.num}</p>
                <p style={{ fontSize: '13px', color: 'var(--text-2)', marginTop: '4px' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        animation: 'float 2s ease-in-out infinite',
      }}>
        <span style={{ fontSize: '11px', color: 'var(--text-3)', letterSpacing: '0.1em', fontFamily: 'var(--font-display)' }}>SCROLL</span>
        <div style={{ width: 1, height: 40, background: 'linear-gradient(to bottom, var(--accent), transparent)' }} />
      </div>
    </section>
  )
}
