// src/components/Contact/Contact.jsx
import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'

const SOCIALS = [
  { label: 'GitHub',   href: 'https://github.com/pam827',                          icon: 'GH' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/pamilerin-okun-95aa27294', icon: 'in' },
  { label: 'Twitter',  href: '#',                                                   icon: '𝕏'  },
  { label: 'WhatsApp', href: 'https://wa.me/2349065297894',                        icon: '💬' },
]

const SERVICE_ID  = 'pamilerin'
const TEMPLATE_ID = 'template_1uoypux'
const PUBLIC_KEY  = 'mFWIvJTukB3Q6Jstd'

export default function Contact() {
  const formRef = useRef()
  const [form, setForm]     = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState(null)

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('sending')

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    }

    setTimeout(() => setStatus(null), 5000)
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">Let's Work Together</h2>
          <p style={{ color: 'var(--text-2)', maxWidth: 480, margin: '0 auto', fontSize: '16px' }}>
            Have a project idea or just want to say hi? My inbox is always open.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '3rem', alignItems: 'start' }} className="contact-grid">

          {/* Left */}
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.4rem', marginBottom: '1rem' }}>
              Ready to bring your idea to life?
            </h3>
            <p style={{ color: 'var(--text-2)', fontSize: '15px', marginBottom: '2rem', lineHeight: 1.7 }}>
              Whether you need a full website, a web app, or just want to discuss a project —
              I'd love to hear from you. I typically respond within 24 hours.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              {[
                { icon: '📧', label: 'Email',         value: 'ipamilerin3@gmail.com',  href: 'mailto:ipamilerin3@gmail.com' },
                { icon: '📞', label: 'Phone',         value: '09065297894',             href: 'tel:+2349065297894' },
                { icon: '🐙', label: 'GitHub',        value: 'github.com/pam827',      href: 'https://github.com/pam827' },
                { icon: '📍', label: 'Location',      value: 'Lagos, Nigeria',          href: null },
                { icon: '⏰', label: 'Response Time', value: 'Within 24 hours',         href: null },
              ].map(c => (
                <div key={c.label} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{
                    width: 40, height: 40, borderRadius: '10px', display: 'flex',
                    alignItems: 'center', justifyContent: 'center', fontSize: '18px',
                    background: 'var(--surface)', border: '1px solid var(--border)', flexShrink: 0,
                  }}>{c.icon}</span>
                  <div>
                    <p style={{ fontSize: '11px', color: 'var(--text-3)', fontFamily: 'var(--font-display)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{c.label}</p>
                    {c.href
                      ? <a href={c.href} style={{ fontSize: '14px', color: 'var(--accent)', textDecoration: 'none' }}>{c.value}</a>
                      : <p style={{ fontSize: '14px', color: 'var(--text)' }}>{c.value}</p>
                    }
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div>
              <p style={{ fontSize: '12px', color: 'var(--text-3)', fontFamily: 'var(--font-display)', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '12px' }}>Find me on</p>
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                {SOCIALS.map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" style={{
                    display: 'flex', alignItems: 'center', gap: '6px',
                    background: 'var(--surface)', border: '1px solid var(--border)',
                    borderRadius: '8px', padding: '8px 14px',
                    fontSize: '13px', fontFamily: 'var(--font-display)', fontWeight: 600,
                    color: 'var(--text-2)', textDecoration: 'none', transition: 'all .2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--accent)'; e.currentTarget.style.color = 'var(--accent)' }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-2)' }}
                  >
                    <span>{s.icon}</span>{s.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Form */}
          <div className="card" style={{ padding: '2rem' }}>
            {status === 'success' && (
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '10px', padding: '1rem 1.25rem', marginBottom: '1.25rem', color: '#15803d', fontSize: '14px', fontWeight: 500 }}>
                ✓ Message sent! I'll get back to you within 24 hours.
              </div>
            )}
            {status === 'error' && (
              <div style={{ background: '#fef2f2', border: '1px solid #fecaca', borderRadius: '10px', padding: '1rem 1.25rem', marginBottom: '1.25rem', color: '#dc2626', fontSize: '14px' }}>
                Something went wrong. Email me directly at ipamilerin3@gmail.com
              </div>
            )}

            <form ref={formRef} onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="form-row">
                <Field label="Your Name"     type="text"  name="from_name"  value={form.name}    onChange={set('name')}    placeholder="John Doe"         required />
                <Field label="Email Address" type="email" name="from_email" value={form.email}   onChange={set('email')}   placeholder="john@email.com"   required />
              </div>
              <Field   label="Subject"       type="text"  name="subject"    value={form.subject} onChange={set('subject')} placeholder="Project Inquiry"  required />

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-2)', fontFamily: 'var(--font-display)' }}>Message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={set('message')}
                  required
                  placeholder="Tell me about your project..."
                  rows={5}
                  style={{
                    width: '100%', padding: '0.75rem 1rem', borderRadius: '10px',
                    border: '1px solid var(--border)', background: 'var(--bg-3)',
                    color: 'var(--text)', fontSize: '14px', resize: 'vertical',
                    fontFamily: 'var(--font-body)', outline: 'none', transition: 'border .2s',
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--accent)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border)'}
                />
              </div>

              <button type="submit" className="btn btn-primary" disabled={status === 'sending'} style={{ width: '100%', justifyContent: 'center', padding: '0.85rem', fontSize: '15px', marginTop: '0.5rem' }}>
                {status === 'sending' ? 'Sending...' : 'Send Message →'}
              </button>
            </form>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function Field({ label, ...props }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
      <label style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-2)', fontFamily: 'var(--font-display)' }}>{label}</label>
      <input
        style={{
          width: '100%', padding: '0.75rem 1rem', borderRadius: '10px',
          border: '1px solid var(--border)', background: 'var(--bg-3)',
          color: 'var(--text)', fontSize: '14px', outline: 'none', transition: 'border .2s',
          fontFamily: 'var(--font-body)',
        }}
        onFocus={e => e.target.style.borderColor = 'var(--accent)'}
        onBlur={e => e.target.style.borderColor = 'var(--border)'}
        {...props}
      />
    </div>
  )
}