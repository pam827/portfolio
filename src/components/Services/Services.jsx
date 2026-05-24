// src/components/Services/Services.jsx

const SERVICES = [
  {
    icon: '🌐',
    title: 'Website Development',
    description: 'Clean, fast, and responsive websites that represent your brand professionally. From landing pages to multi-page business sites.',
    features: ['Responsive Design', 'Fast Loading', 'SEO Friendly', 'Cross-browser'],
    color: '#10b981',
  },
  {
    icon: '⚙️',
    title: 'Web Application Development',
    description: 'Full-stack web apps with user authentication, databases, and dynamic features. Built to scale and built to last.',
    features: ['User Auth', 'Database Design', 'REST APIs', 'Admin Dashboard'],
    color: '#f5a623',
    featured: true,
  },
  {
    icon: '🎨',
    title: 'UI/UX Design & Implementation',
    description: 'Modern, intuitive interfaces that users actually enjoy. I translate ideas into clean designs and then bring them to life with code.',
    features: ['Modern UI', 'User-friendly', 'Mobile First', 'Animations'],
    color: '#6366f1',
  },
  {
    icon: '🛒',
    title: 'E-Commerce Solutions',
    description: 'Online stores with product management, shopping carts, and payment integration. Get your business selling online fast.',
    features: ['Product Catalog', 'Shopping Cart', 'Order Management', 'Analytics'],
    color: '#ec4899',
  },
  {
    icon: '🔧',
    title: 'Website Maintenance',
    description: 'Ongoing support, bug fixes, updates, and performance improvements to keep your website running at its best.',
    features: ['Bug Fixes', 'Updates', 'Performance', 'Security'],
    color: '#3b82f6',
  },
  {
    icon: '📊',
    title: 'Dashboard & Admin Panels',
    description: 'Custom dashboards with data visualization, reports, and management tools tailored to your business needs.',
    features: ['Data Charts', 'Reports', 'User Management', 'Custom Metrics'],
    color: '#14b8a6',
  },
]

export default function Services() {
  return (
    <section id="services" className="section" style={{ background: 'var(--bg-2)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <span className="section-tag">What I Offer</span>
          <h2 className="section-title">Services</h2>
          <p style={{ color: 'var(--text-2)', maxWidth: 480, margin: '0 auto', fontSize: '16px' }}>
            End-to-end web solutions tailored for businesses and individuals in Lagos and beyond.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {SERVICES.map(s => (
            <ServiceCard key={s.title} service={s} />
          ))}
        </div>

        {/* CTA */}
        <div style={{
          marginTop: '3rem', textAlign: 'center',
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderRadius: 'var(--radius)', padding: '3rem',
        }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontSize: '1.75rem', marginBottom: '0.75rem' }}>
            Have a project in mind?
          </h3>
          <p style={{ color: 'var(--text-2)', marginBottom: '1.75rem', maxWidth: 400, margin: '0 auto 1.75rem' }}>
            Let's talk about your idea and figure out the best way to bring it to life.
          </p>
          <a href="#contact" className="btn btn-primary" style={{ fontSize: '15px', padding: '0.85rem 2.5rem' }}>
            Start a Project →
          </a>
        </div>
      </div>
    </section>
  )
}

function ServiceCard({ service: s }) {
  return (
    <div className="card" style={{
      position: 'relative', overflow: 'hidden',
      borderTop: s.featured ? `2px solid ${s.color}` : '1px solid var(--border)',
    }}>
      {s.featured && (
        <div style={{
          position: 'absolute', top: '1rem', right: '1rem',
          background: s.color + '20', color: s.color,
          fontSize: '10px', fontFamily: 'var(--font-display)', fontWeight: 700,
          letterSpacing: '0.1em', padding: '3px 10px', borderRadius: '99px',
          border: `1px solid ${s.color}40`,
        }}>POPULAR</div>
      )}

      <div style={{
        width: 48, height: 48, borderRadius: '12px', display: 'flex',
        alignItems: 'center', justifyContent: 'center', fontSize: '24px',
        background: s.color + '18', marginBottom: '1.25rem',
      }}>{s.icon}</div>

      <h3 style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '17px', marginBottom: '0.75rem' }}>
        {s.title}
      </h3>
      <p style={{ color: 'var(--text-2)', fontSize: '14px', lineHeight: 1.6, marginBottom: '1.25rem' }}>
        {s.description}
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {s.features.map(f => (
          <span key={f} style={{
            fontSize: '11px', padding: '3px 10px', borderRadius: '99px',
            background: 'var(--bg-3)', color: 'var(--text-2)',
            fontFamily: 'var(--font-display)', fontWeight: 500,
          }}>✓ {f}</span>
        ))}
      </div>
    </div>
  )
}
