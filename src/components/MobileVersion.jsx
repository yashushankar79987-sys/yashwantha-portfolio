import React, { useState } from 'react'
import {
  ArrowRight,
  Award,
  Briefcase,
  Camera,
  CheckCircle2,
  Code2,
  Edit3,
  ExternalLink,
  Film,
  Github,
  Globe,
  Home,
  Laptop,
  Linkedin,
  Lock,
  Mail,
  MessageCircle,
  Send,
  User
} from 'lucide-react'

const SKILL_ICONS = {
  video: Film,
  code: Code2,
  globe: Globe,
  camera: Camera
}

export default function MobileVersion({
  data,
  onSwitchVersion,
  activeCategory,
  setActiveCategory,
  categories,
  filteredProjects,
  displayedCertificates,
  tagline,
  isOwner,
  contactForm,
  setContactForm,
  formState,
  resetFormStatus,
  onSubmitContact,
  onSelectProject,
  onOpenOwnerAuth,
  onOpenCustomizer
}) {
  const [activeTab, setActiveTab] = useState('home')

  const jumpTo = (tab, sectionId) => {
    setActiveTab(tab)
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="mobile-shell-outer">
      <div className="mobile-preview-banner">
        <span>Mobile App Version Preview</span>
        <button className="icon-pill" onClick={() => onSwitchVersion('laptop')}>
          <Laptop size={13} />
          <span>Switch to Laptop Version</span>
        </button>
      </div>

      <div className="mobile-device-frame">
        {/* Mobile Top Bar */}
        <header className="mob-topbar">
          <div className="ed-brand">
            <span className="ed-logo" style={{ width: 34, height: 34, fontSize: '0.88rem' }}>
              {data.identity.monogram}
            </span>
            <div>
              <div className="ed-brand-name" style={{ fontSize: '0.9rem' }}>
                {data.identity.fullName}
              </div>
              <div className="ed-brand-sub" style={{ fontSize: '0.68rem' }}>
                {data.identity.roleHeadline}
              </div>
            </div>
          </div>

          <div className="mob-top-actions">
            {isOwner && (
              <button
                className="mob-icon-btn"
                style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
                onClick={onOpenCustomizer}
                aria-label="Owner Edit"
              >
                <Edit3 size={15} />
              </button>
            )}
            <button
              className="mob-icon-btn"
              onClick={() => onSwitchVersion('laptop')}
              title="Switch to Laptop Version"
              aria-label="Switch to Laptop Version"
            >
              <Laptop size={15} />
            </button>
          </div>
        </header>

        <div className="mob-content">
          {/* Mobile Hero Card */}
          <section id="mob-home" className="mob-hero-card">
            <div className="mob-hero-visual">
              <div className="mob-red-backdrop" aria-hidden="true" />
              <img
                src={data.identity.avatar}
                alt={`${data.identity.fullName} portrait`}
                className="mob-avatar"
              />
            </div>

            <div style={{ textAlign: 'center', marginBottom: 14 }}>
              <span className="ed-eyebrow" style={{ marginBottom: 4 }}>
                HELLO, I&apos;M
              </span>
              <h1 style={{ fontSize: '1.85rem', fontWeight: 800, lineHeight: 1.08 }}>
                {data.identity.name}{' '}
                <span style={{ color: 'var(--accent)' }}>{data.identity.lastName}</span>
              </h1>
              <div style={{ fontSize: '0.95rem', fontWeight: 700, color: '#3b404a', marginTop: 4 }}>
                {data.identity.roleHeadline}
              </div>
              <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 8 }}>
                {tagline}
              </p>
            </div>

            <div className="mob-quick-grid">
              <button
                type="button"
                onClick={() => jumpTo('contact', 'mob-contact')}
                className="mob-action-chip primary"
              >
                <Mail size={14} />
                <span>Hire Me</span>
              </button>
              <a
                href={data.contact.github}
                target="_blank"
                rel="noreferrer"
                className="mob-action-chip"
              >
                <Github size={14} />
                <span>GitHub</span>
              </a>
              <a
                href={data.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="mob-action-chip"
              >
                <Linkedin size={14} />
                <span>LinkedIn</span>
              </a>
            </div>
          </section>

          {/* Mobile Skills Cards */}
          <section className="mob-section">
            <div>
              <span className="ed-eyebrow red" style={{ marginBottom: 2 }}>
                MY SKILLS
              </span>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800 }}>
                Skills That Bring Ideas to Life
              </h2>
            </div>

            <div className="mob-skills-grid">
              {data.featuredSkills.map((skill) => {
                const Icon = SKILL_ICONS[skill.icon] || Code2
                return (
                  <div className="ed-skill-card" key={skill.id} style={{ padding: 14 }}>
                    <div className="ed-skill-icon" style={{ width: 34, height: 34 }}>
                      <Icon size={17} />
                    </div>
                    <div>
                      <div className="ed-skill-name" style={{ fontSize: '0.86rem' }}>
                        {skill.name}
                      </div>
                      <div className="ed-skill-sub" style={{ fontSize: '0.7rem' }}>
                        {skill.sub}
                      </div>
                    </div>
                    <div className="ed-progress-row">
                      <div className="ed-progress-track">
                        <div
                          className="ed-progress-fill"
                          style={{ width: `${skill.percent}%` }}
                        />
                      </div>
                      <span className="ed-progress-pct">{skill.percent}%</span>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Mobile Featured Projects */}
          <section id="mob-work" className="mob-section">
            <div>
              <span className="ed-eyebrow red" style={{ marginBottom: 2 }}>
                MY PORTFOLIO
              </span>
              <h2 style={{ fontSize: '1.35rem', fontWeight: 800 }}>Featured Projects</h2>
            </div>

            <div className="mob-filter-scroll">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`ed-filter-btn ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div style={{ display: 'grid', gap: 12 }}>
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="ed-project-card"
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                >
                  <div
                    className="ed-project-thumb"
                    style={{ background: project.thumbBg, height: 132, padding: 14 }}
                  >
                    <span className="ed-thumb-badge">{project.category}</span>
                    <div>
                      <div className="ed-thumb-title" style={{ fontSize: '1.15rem' }}>
                        {project.title}
                      </div>
                      <div className="ed-thumb-stack">
                        {project.stack.slice(0, 3).join(' • ')}
                      </div>
                    </div>
                  </div>

                  <div className="ed-project-body" style={{ padding: '12px 14px' }}>
                    <div>
                      <div className="ed-project-name" style={{ fontSize: '0.92rem' }}>
                        {project.title}
                      </div>
                      <div className="ed-project-sub">{project.liveNote}</div>
                    </div>
                    <span className="ed-arrow-circle">
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Mobile About & Certificates */}
          <section id="mob-about" className="mob-section">
            <div className="mob-card">
              <span className="ed-eyebrow red" style={{ marginBottom: 4 }}>
                ABOUT ME
              </span>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: 8 }}>
                I&apos;m {data.identity.fullName}
              </h2>
              <div style={{ display: 'grid', gap: 10, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                {data.identity.extendedBio.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div className="ed-metrics-row" style={{ margin: '14px 0 6px', padding: '12px 0' }}>
                {data.aboutMetrics.map((m) => (
                  <div key={m.label}>
                    <div className="ed-metric-val" style={{ fontSize: '1.18rem' }}>{m.value}</div>
                    <div className="ed-metric-label" style={{ fontSize: '0.68rem' }}>{m.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="ed-eyebrow red" style={{ marginBottom: 2 }}>
                CREDENTIALS
              </span>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>Certificates &amp; Badges</h3>
            </div>

            <div style={{ display: 'grid', gap: 10 }}>
              {displayedCertificates.map((cert) => (
                <div className="mob-card" key={cert.id} style={{ padding: 14 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{cert.title}</div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--text-subtle)' }}>
                        {cert.issuer} • {cert.date}
                      </div>
                    </div>
                    <div className="ed-skill-icon" style={{ width: 32, height: 32 }}>
                      <Award size={15} />
                    </div>
                  </div>
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      marginTop: 8,
                      fontSize: '0.78rem',
                      color: 'var(--accent)',
                      fontWeight: 600
                    }}
                  >
                    <span>Verify</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* Mobile Dark CTA + Formspree Form */}
          <section id="mob-contact" className="mob-section">
            <div className="ed-cta-banner" style={{ padding: '22px 18px', marginBottom: 4, borderRadius: 20 }}>
              <div className="ed-cta-content">
                <span className="ed-eyebrow red" style={{ marginBottom: 2 }}>LET&apos;S TALK</span>
                <h2 style={{ fontSize: '1.28rem', marginBottom: 4 }}>Got a Project in Mind?</h2>
                <p style={{ fontSize: '0.8rem' }}>
                  Send a message directly to my private inbox.
                </p>
              </div>
            </div>

            <div className="mob-card">
              {formState.status === 'success' ? (
                <div style={{ display: 'grid', gap: 10, textAlign: 'center', padding: '14px 6px' }}>
                  <div className="ed-skill-icon" style={{ margin: '0 auto', width: 44, height: 44 }}>
                    <CheckCircle2 size={22} />
                  </div>
                  <h3 style={{ fontSize: '1.08rem', fontWeight: 800 }}>Message Sent!</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    Thanks for reaching out. I&apos;ll reply to your email soon.
                  </p>
                  <button
                    type="button"
                    className="btn-outline"
                    style={{ margin: '4px auto 0', padding: '8px 14px', fontSize: '0.8rem' }}
                    onClick={resetFormStatus}
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={onSubmitContact}>
                  <div className="field">
                    <label htmlFor="m-name">Your Name</label>
                    <input
                      id="m-name"
                      name="name"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="m-email">Your Email</label>
                    <input
                      id="m-email"
                      name="email"
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="m-msg">Message</label>
                    <textarea
                      id="m-msg"
                      name="message"
                      rows={3}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Write your message..."
                    />
                  </div>

                  {formState.status === 'error' && (
                    <p style={{ color: 'var(--accent)', fontSize: '0.78rem', fontWeight: 600 }}>
                      {formState.errorMessage}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="btn-red"
                    disabled={formState.status === 'submitting'}
                    style={{ justifyContent: 'center' }}
                  >
                    <Send size={15} />
                    <span>
                      {formState.status === 'submitting' ? 'Sending...' : 'Send Message'}
                    </span>
                  </button>
                </form>
              )}
            </div>

            <div className="mob-footer">
              <span>© 2026 {data.identity.fullName}</span>
              <button className="owner-link" onClick={onOpenOwnerAuth}>
                <Lock size={12} />
                <span>{isOwner ? 'Owner Studio' : 'Owner'}</span>
              </button>
            </div>
          </section>
        </div>

        {/* Sticky Bottom Tab Dock */}
        <nav className="mob-bottom-dock" aria-label="Mobile navigation">
          <button
            className={`mob-tab ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => jumpTo('home', 'mob-home')}
          >
            <Home size={18} />
            <span>Home</span>
          </button>
          <button
            className={`mob-tab ${activeTab === 'work' ? 'active' : ''}`}
            onClick={() => jumpTo('work', 'mob-work')}
          >
            <Briefcase size={18} />
            <span>Projects</span>
          </button>
          <button
            className={`mob-tab ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => jumpTo('about', 'mob-about')}
          >
            <User size={18} />
            <span>About</span>
          </button>
          <button
            className={`mob-tab ${activeTab === 'contact' ? 'active' : ''}`}
            onClick={() => jumpTo('contact', 'mob-contact')}
          >
            <MessageCircle size={18} />
            <span>Contact</span>
          </button>
        </nav>
      </div>
    </div>
  )
}
