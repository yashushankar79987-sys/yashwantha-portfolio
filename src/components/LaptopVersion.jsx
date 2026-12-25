import React, { useState } from 'react'
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Edit3,
  ExternalLink,
  Github,
  Laptop,
  Lock,
  Mail,
  Smartphone,
  Terminal
} from 'lucide-react'
import { PixelProjectEmblem, ToolIcon } from './ToolIcons'

const PROJECT_ICONS = {
  'kisan-leaf-doctor': ['python', 'fastapi', 'opencv', 'numpy', 'vercel'],
  wordmind: ['python', 'flask', 'c', 'streamlit', 'vercel'],
  'anti-meghana-ml': ['python', 'flask', 'sklearn', 'sqlite']
}

export default function LaptopVersion({
  data,
  versionMode,
  onSwitchVersion,
  activeCategory,
  setActiveCategory,
  categories,
  filteredProjects,
  displayedCertificates,
  isOwner,
  contactForm,
  setContactForm,
  formState,
  resetFormStatus,
  onSubmitContact,
  onSelectProject,
  onOpenTerminal,
  onOpenOwnerAuth,
  onOpenCustomizer
}) {
  const [activeNav, setActiveNav] = useState('about')

  return (
    <>
      {/* Centered Floating Dark Pill Navbar */}
      <div className="cb-nav-wrap">
        <div className="cb-nav-spacer">
          <div className="version-pill" role="group" aria-label="Website version">
            <button
              className={`ver-btn ${versionMode === 'laptop' ? 'active' : ''}`}
              onClick={() => onSwitchVersion('laptop')}
            >
              <Laptop size={12} />
              <span>Laptop</span>
            </button>
            <button
              className={`ver-btn ${versionMode === 'mobile' ? 'active' : ''}`}
              onClick={() => onSwitchVersion('mobile')}
            >
              <Smartphone size={12} />
              <span>Mobile</span>
            </button>
          </div>
        </div>

        <nav className="cb-nav-pill" aria-label="Primary navigation">
          <a
            href="#about"
            className={`cb-nav-link ${activeNav === 'about' ? 'active' : ''}`}
            onClick={() => setActiveNav('about')}
          >
            About
          </a>
          <a
            href="#work"
            className={`cb-nav-link ${activeNav === 'work' ? 'active' : ''}`}
            onClick={() => setActiveNav('work')}
          >
            Work
          </a>
          <a
            href="#tools"
            className={`cb-nav-link ${activeNav === 'tools' ? 'active' : ''}`}
            onClick={() => setActiveNav('tools')}
          >
            Tools
          </a>
          <a
            href="#resume"
            className={`cb-nav-link ${activeNav === 'resume' ? 'active' : ''}`}
            onClick={() => setActiveNav('resume')}
          >
            Resume
          </a>
          <a
            href="#contact"
            className={`cb-nav-link ${activeNav === 'contact' ? 'active' : ''}`}
            onClick={() => setActiveNav('contact')}
          >
            Contact
          </a>
        </nav>

        <div className="cb-nav-right">
          {isOwner && (
            <button
              className="icon-pill"
              style={{ borderColor: 'var(--blue)', color: 'var(--blue)' }}
              onClick={onOpenCustomizer}
            >
              <Edit3 size={13} />
              <span>Edit</span>
            </button>
          )}
          <button
            className="icon-pill"
            onClick={onOpenTerminal}
            title="Open terminal (Ctrl+K)"
          >
            <Terminal size={13} />
            <span>Ctrl+K</span>
          </button>
        </div>
      </div>

      {/* Hero */}
      <main className="container">
        <section className="cb-hero">
          <h1 className="cb-mega-name">
            {data.identity.firstName} <span>{data.identity.lastName}</span>
          </h1>

          <div className="cb-hero-grid">
            <div className="cb-hero-left">
              <div className="cb-arrow-wrap" aria-hidden="true">
                <svg className="cb-diag-arrow" viewBox="0 0 64 64" fill="none">
                  <path
                    d="M12 12L52 52M52 52H22M52 52V22"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="square"
                  />
                </svg>
              </div>

              <div className="cb-tags-list">
                {data.identity.hashtags.map((row, idx) => (
                  <div className="cb-tag-row" key={idx}>
                    {row.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            <div className="cb-blue-hero-card">
              <div className="cb-blue-hero-top">
                <p className="cb-blue-hero-lead">{data.identity.roleHeadline}</p>
              </div>

              <div className="cb-blue-hero-bottom">
                <span className="cb-year-script">2026</span>
                <div className="cb-portfolio-word">
                  PORT
                  <br />
                  FOLIO
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About: Grayscale Portrait + Bio + 3 Action Cards */}
        <section id="about" className="cb-section">
          <div className="cb-about-split">
            <div className="cb-portrait-card">
              <img
                src={data.identity.avatar}
                alt={`${data.identity.fullName} portrait`}
              />
              <div className="cb-portrait-overlay">
                HELLO, I&apos;M
                <br />
                YASHWANTHA
              </div>
            </div>

            <div className="cb-about-right">
              <p className="cb-about-copy" style={{ marginBottom: 0 }}>
                {data.identity.aboutStatement}
              </p>

              <div className="cb-triple-cards">
                <a
                  href={data.contact.github}
                  target="_blank"
                  rel="noreferrer"
                  className="cb-action-card black"
                >
                  <Github size={20} />
                  <div className="cb-action-label">
                    <span>GitHub</span>
                    <ExternalLink size={14} />
                  </div>
                </a>

                <a
                  href={data.contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="cb-action-card blue"
                >
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 800 }}>
                    IN
                  </span>
                  <div className="cb-action-label">
                    <span>LinkedIn</span>
                    <ExternalLink size={14} />
                  </div>
                </a>

                <a href="#contact" className="cb-action-card light">
                  <Mail size={19} />
                  <div className="cb-action-label">
                    <span>Message me</span>
                    <ArrowRight size={14} />
                  </div>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Statement Manifesto Band */}
        <section className="cb-manifesto-band" aria-label="Philosophy">
          <div className="cb-crosshair-circle">
            <div className="cb-crosshair-ring" aria-hidden="true" />
            <div className="cb-manifesto-text">
              CODE WITH CARE
              <span className="cb-manifesto-plus">+</span>
              CUT WITH RHYTHM
            </div>
          </div>
        </section>

        {/* Selected Work (Wide Horizontal Cards with Cobalt Pixel Emblem) */}
        <section id="work" className="cb-section">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, marginBottom: 22 }}>
            <h2 className="cb-section-heading" style={{ marginBottom: 0 }}>
              SELECTED <span>WORK</span>
            </h2>

            <div className="cb-filter-row" style={{ marginBottom: 0 }}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`cb-filter-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="cb-work-stack">
            {filteredProjects.map((project) => {
              const icons = PROJECT_ICONS[project.id] || ['python']
              return (
                <article
                  key={project.id}
                  className="cb-work-wide-card"
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') onSelectProject(project)
                  }}
                >
                  <div className="cb-work-wide-left">
                    <div>
                      <h3 className="cb-work-title" style={{ fontSize: '2rem', marginBottom: 8 }}>
                        {project.title}
                      </h3>
                      <p className="cb-work-summary" style={{ fontSize: '0.92rem', maxWidth: '42ch' }}>
                        {project.summary}
                      </p>
                      <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginTop: 14 }}>
                        {icons.map((ic) => (
                          <span
                            key={ic}
                            style={{
                              width: 28,
                              height: 28,
                              display: 'grid',
                              placeItems: 'center',
                              filter: 'grayscale(100%) contrast(1.2)'
                            }}
                          >
                            <ToolIcon id={ic} />
                          </span>
                        ))}
                      </div>
                    </div>

                    <span className="cb-work-wide-pill">
                      {project.visibility === 'Private Repo' ? 'Private repository' : 'View code'}
                    </span>
                  </div>

                  <div className="cb-work-wide-blue">
                    <PixelProjectEmblem type={project.emblem} />
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        {/* Tools I Use */}
        <section id="tools" className="cb-section">
          <h2 className="cb-section-heading">
            TOOLS I <span>USE</span>
          </h2>

          <div className="cb-tools-table">
            {data.toolCategories.map((group) => (
              <div className="cb-tool-row" key={group.label}>
                <div className="cb-tool-cat">{group.label}</div>
                <div className="cb-tool-tiles">
                  {group.items.map((tool) => (
                    <div className="cb-tool-tile" key={tool.id}>
                      <ToolIcon id={tool.id} />
                      <span className="cb-tool-name">{tool.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Resume & Certificates Bento */}
        <section id="resume" className="cb-section">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16, marginBottom: 24 }}>
            <h2 className="cb-section-heading" style={{ marginBottom: 0 }}>
              RESUME
            </h2>
            {isOwner && (
              <button className="icon-pill" onClick={onOpenCustomizer}>
                <Edit3 size={13} />
                <span>Manage Certificates</span>
              </button>
            )}
          </div>

          <div className="cb-resume-bento">
            {data.journey.map((item, idx) => (
              <div className="cb-resume-row" key={idx}>
                <div>
                  <span className="cb-bento-pill-year">{item.period}</span>
                </div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{item.title}</h3>
                <div style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-muted)' }}>
                  {item.org}
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  {item.description}
                </p>
              </div>
            ))}

            {displayedCertificates.map((cert) => (
              <div className="cb-resume-row" key={cert.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                  <div>
                    <span className="cb-bento-pill-year">{cert.date}</span>
                    <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{cert.title}</h3>
                    <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                      {cert.issuer}
                    </div>
                  </div>
                  <Award size={17} style={{ color: 'var(--blue)', flexShrink: 0 }} />
                </div>
                {cert.note && (
                  <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>{cert.note}</p>
                )}
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 4,
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: 'var(--blue)'
                  }}
                >
                  <span>Verify Credential</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Full-Width Dark "FROM SHOOT TO SCREEN" NLE Timeline Section */}
      <section className="cb-shoot-band">
        <div className="container">
          <h2 className="cb-section-heading" style={{ color: '#ffffff', marginBottom: 24 }}>
            FROM SHOOT TO SCREEN
          </h2>

          <div className="cb-nle-grid">
            <div className="cb-nle-col">
              <div className="cb-nle-head">Shoot</div>
              <div className="cb-nle-clip">Event footage &amp; B-roll</div>
              <div className="cb-nle-clip muted">Build Bengaluru 2.0 • Sturdydo</div>
            </div>
            <div className="cb-nle-col">
              <div className="cb-nle-head">Cut</div>
              <div className="cb-nle-clip">Reels &amp; aftermovies</div>
              <div className="cb-nle-clip muted">Pacing, sound design &amp; color grade</div>
            </div>
            <div className="cb-nle-col">
              <div className="cb-nle-head">Deliver</div>
              <div className="cb-nle-clip">Community &amp; launch edits</div>
              <div className="cb-nle-clip muted">High-retention vertical &amp; 16:9 cuts</div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Bleed Cobalt Blue "LET'S WORK TOGETHER" Formspree Band */}
      <section id="contact" className="cb-contact-full-band">
        <div className="container cb-contact-full-grid">
          <div>
            <h2 className="cb-contact-title">
              LET&apos;S WORK
              <br />
              TOGETHER
            </h2>
            <p className="cb-contact-lead">
              Tell me what you&apos;re building or filming. I&apos;m open to internships, hackathon teams, and professional video editing collaborations.
            </p>
          </div>

          <div>
            {formState.status === 'success' ? (
              <div style={{ display: 'grid', gap: 14, padding: '12px 0' }}>
                <CheckCircle2 size={36} />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', textTransform: 'uppercase' }}>
                  Message Sent!
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.92rem' }}>
                  Thanks for reaching out. Your message was delivered directly and I&apos;ll reply soon.
                </p>
                <button
                  type="button"
                  className="cb-send-pill"
                  onClick={resetFormStatus}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="cb-underline-form" onSubmit={onSubmitContact}>
                <div className="cb-under-field">
                  <label htmlFor="c-name">Your name</label>
                  <input
                    id="c-name"
                    name="name"
                    required
                    value={contactForm.name}
                    onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                    placeholder="Your name"
                  />
                </div>
                <div className="cb-under-field">
                  <label htmlFor="c-email">Your email</label>
                  <input
                    id="c-email"
                    name="email"
                    type="email"
                    required
                    value={contactForm.email}
                    onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                    placeholder="you@example.com"
                  />
                </div>
                <div className="cb-under-field">
                  <label htmlFor="c-message">Your message</label>
                  <textarea
                    id="c-message"
                    name="message"
                    rows={3}
                    required
                    value={contactForm.message}
                    onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                    placeholder="Tell me what you're building or filming..."
                  />
                </div>

                {formState.status === 'error' && (
                  <p style={{ color: '#ffd4d4', fontSize: '0.84rem' }}>
                    {formState.errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  className="cb-send-pill"
                  disabled={formState.status === 'submitting'}
                >
                  <span>
                    {formState.status === 'submitting' ? 'Sending...' : 'Send message'}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="container cb-footer">
        <span>© 2026 {data.identity.fullName} • Bengaluru</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
            Press Ctrl+K for terminal
          </span>
          <button
            className="owner-link"
            onClick={onOpenOwnerAuth}
            title={isOwner ? 'Open Owner Editor' : 'Owner Sign In'}
          >
            <Lock size={12} />
            <span>{isOwner ? 'Owner Studio' : 'Owner'}</span>
          </button>
        </div>
      </footer>
    </>
  )
}
