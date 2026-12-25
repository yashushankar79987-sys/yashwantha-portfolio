import React, { useState } from 'react'
import {
  Award,
  CheckCircle2,
  Edit3,
  ExternalLink,
  Github,
  Laptop,
  Lock,
  Mail
} from 'lucide-react'
import { PixelProjectEmblem, ToolIcon } from './ToolIcons'

export default function MobileVersion({
  data,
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
  onOpenOwnerAuth,
  onOpenCustomizer
}) {
  const [activeTab, setActiveTab] = useState('about')

  const jumpTo = (tab, id) => {
    setActiveTab(tab)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <div className="mobile-shell-outer">
      <div className="mobile-preview-banner">
        <span>Mobile Version Preview</span>
        <div style={{ display: 'flex', gap: 6 }}>
          {isOwner && (
            <button
              className="icon-pill"
              style={{ borderColor: 'var(--blue)', color: 'var(--blue)' }}
              onClick={onOpenCustomizer}
            >
              <Edit3 size={12} />
            </button>
          )}
          <button className="icon-pill" onClick={() => onSwitchVersion('laptop')}>
            <Laptop size={12} />
            <span>Laptop</span>
          </button>
        </div>
      </div>

      <div className="mobile-device-frame">
        {/* Sticky Floating Dark Pill Bar */}
        <div className="mob-sticky-pill-bar">
          <nav className="mob-nav-pill" aria-label="Mobile navigation">
            <button
              className={activeTab === 'about' ? 'active' : ''}
              onClick={() => jumpTo('about', 'mob-about')}
            >
              About
            </button>
            <button
              className={activeTab === 'work' ? 'active' : ''}
              onClick={() => jumpTo('work', 'mob-work')}
            >
              Work
            </button>
            <button
              className={activeTab === 'tools' ? 'active' : ''}
              onClick={() => jumpTo('tools', 'mob-tools')}
            >
              Tools
            </button>
            <button
              className={activeTab === 'resume' ? 'active' : ''}
              onClick={() => jumpTo('resume', 'mob-resume')}
            >
              Resume
            </button>
            <button
              className={activeTab === 'contact' ? 'active' : ''}
              onClick={() => jumpTo('contact', 'mob-contact')}
            >
              Contact
            </button>
          </nav>
        </div>

        <div className="mob-content">
          {/* Screen 1: Mega Name + Hashtags + Blue PORT FOLIO Card */}
          <section id="mob-top" style={{ display: 'grid', gap: 14 }}>
            <h1 className="mob-mega-name">
              {data.identity.firstName} <span>{data.identity.lastName}</span>
            </h1>

            <div className="cb-tags-list">
              {data.identity.hashtags.map((row, idx) => (
                <div
                  className="cb-tag-row"
                  key={idx}
                  style={{ justifyContent: 'flex-start', fontSize: '0.78rem', padding: '7px 0' }}
                >
                  {row.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              ))}
            </div>

            <div className="cb-blue-hero-card" style={{ minHeight: 235, padding: '20px 22px' }}>
              <div className="cb-blue-hero-top">
                <p className="cb-blue-hero-lead" style={{ fontSize: '0.84rem' }}>
                  {data.identity.roleHeadline}
                </p>
              </div>

              <div className="cb-blue-hero-bottom" style={{ marginTop: 22 }}>
                <span className="cb-year-script" style={{ fontSize: '1.8rem' }}>
                  2026
                </span>
                <div className="cb-portfolio-word" style={{ fontSize: '2.9rem' }}>
                  PORT
                  <br />
                  FOLIO
                </div>
              </div>
            </div>
          </section>

          {/* Screen 2: Grayscale Portrait + Bio + Black/Blue/Light Cards */}
          <section id="mob-about" style={{ display: 'grid', gap: 14, scrollMarginTop: 64 }}>
            <div className="cb-portrait-card" style={{ minHeight: 270 }}>
              <img
                src={data.identity.avatar}
                alt={`${data.identity.fullName} portrait`}
              />
              <div className="cb-portrait-overlay" style={{ fontSize: '1.4rem' }}>
                HELLO, I&apos;M
                <br />
                YASHWANTHA
              </div>
            </div>

            <p className="cb-about-copy" style={{ fontSize: '1.08rem', marginBottom: 0 }}>
              {data.identity.aboutStatement}
            </p>

            <div className="cb-stack-cards">
              <a
                href={data.contact.github}
                target="_blank"
                rel="noreferrer"
                className="cb-action-card black"
                style={{ minHeight: 84, padding: '15px 18px' }}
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
                style={{ minHeight: 84, padding: '15px 18px' }}
              >
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 800 }}>
                  IN
                </span>
                <div className="cb-action-label">
                  <span>LinkedIn</span>
                  <ExternalLink size={14} />
                </div>
              </a>

              <button
                type="button"
                onClick={() => jumpTo('contact', 'mob-contact')}
                className="cb-action-card light"
                style={{ minHeight: 84, padding: '15px 18px', textAlign: 'left' }}
              >
                <Mail size={19} />
                <div className="cb-action-label">
                  <span>Message me</span>
                  <ExternalLink size={14} />
                </div>
              </button>
            </div>
          </section>

          {/* Manifesto Mini Band */}
          <section className="cb-manifesto-band" style={{ padding: '44px 0' }}>
            <div className="cb-crosshair-circle" style={{ minHeight: 190 }}>
              <div className="cb-crosshair-ring" style={{ width: 170, height: 170 }} aria-hidden="true" />
              <div className="cb-manifesto-text" style={{ fontSize: '2.1rem' }}>
                CODE WITH CARE
                <span className="cb-manifesto-plus" style={{ fontSize: '1.4rem', margin: '6px 0' }}>+</span>
                CUT WITH RHYTHM
              </div>
            </div>
          </section>

          {/* Screen 3: Selected Work with Pixel Emblems */}
          <section id="mob-work" style={{ display: 'grid', gap: 14, scrollMarginTop: 64 }}>
            <h2 className="cb-section-heading" style={{ fontSize: '2.2rem', marginBottom: 0 }}>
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

            <div style={{ display: 'grid', gap: 14 }}>
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="cb-work-card"
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                >
                  <div className="cb-work-emblem-box" style={{ height: 146 }}>
                    <span className="cb-work-cat-tag">{project.category}</span>
                    <PixelProjectEmblem type={project.emblem} />
                  </div>

                  <div>
                    <h3 className="cb-work-title" style={{ fontSize: '1.35rem' }}>
                      {project.title}
                    </h3>
                    <p className="cb-work-summary">{project.summary}</p>
                  </div>

                  <span className="cb-work-wide-pill">
                    {project.visibility === 'Private Repo' ? 'Private repository' : 'View code'}
                  </span>
                </article>
              ))}
            </div>
          </section>

          {/* Tools I Use */}
          <section id="mob-tools" style={{ display: 'grid', gap: 16, scrollMarginTop: 64 }}>
            <h2 className="cb-section-heading" style={{ fontSize: '2.2rem', marginBottom: 0 }}>
              TOOLS I <span>USE</span>
            </h2>

            {data.toolCategories.map((group) => (
              <div key={group.label} style={{ display: 'grid', gap: 10 }}>
                <div className="cb-tool-cat">{group.label}</div>
                <div className="mob-tools-2col">
                  {group.items.map((tool) => (
                    <div
                      className="cb-tool-tile"
                      key={tool.id}
                      style={{ width: '100%', height: 84 }}
                    >
                      <ToolIcon id={tool.id} />
                      <span className="cb-tool-name">{tool.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </section>

          {/* Resume & Certificates */}
          <section id="mob-resume" style={{ display: 'grid', gap: 12, scrollMarginTop: 64 }}>
            <h2 className="cb-section-heading" style={{ fontSize: '2.2rem', marginBottom: 4 }}>
              RESUME
            </h2>

            {data.journey.map((item, idx) => (
              <div className="cb-resume-row" key={idx}>
                <div>
                  <span className="cb-bento-pill-year">{item.period}</span>
                </div>
                <h3 style={{ fontSize: '0.96rem', fontWeight: 700 }}>{item.title}</h3>
                <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                  {item.org}
                </div>
                <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>{item.description}</p>
              </div>
            ))}

            {displayedCertificates.map((cert) => (
              <div className="cb-resume-row" key={cert.id}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <div>
                    <span className="cb-bento-pill-year">{cert.date}</span>
                    <h3 style={{ fontSize: '0.96rem', fontWeight: 700 }}>{cert.title}</h3>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', fontWeight: 600 }}>
                      {cert.issuer}
                    </div>
                  </div>
                  <Award size={16} style={{ color: 'var(--blue)', flexShrink: 0 }} />
                </div>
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
                  <span>Verify</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            ))}
          </section>

          {/* Dark "FROM SHOOT TO SCREEN" */}
          <section className="cb-shoot-band" style={{ borderRadius: 18, padding: '24px 16px' }}>
            <h2 className="cb-section-heading" style={{ color: '#ffffff', fontSize: '1.9rem', marginBottom: 14 }}>
              FROM SHOOT TO SCREEN
            </h2>
            <div className="cb-nle-grid">
              <div className="cb-nle-col">
                <div className="cb-nle-head">Shoot</div>
                <div className="cb-nle-clip">Event footage &amp; B-roll</div>
              </div>
              <div className="cb-nle-col">
                <div className="cb-nle-head">Cut</div>
                <div className="cb-nle-clip">Reels &amp; aftermovies</div>
              </div>
              <div className="cb-nle-col">
                <div className="cb-nle-head">Deliver</div>
                <div className="cb-nle-clip">Community edits</div>
              </div>
            </div>
          </section>

          {/* Screen 4: Cobalt Blue LET'S WORK TOGETHER + Formspree */}
          <section id="mob-contact" style={{ scrollMarginTop: 64 }}>
            <div
              className="cb-contact-blue-card"
              style={{ gridTemplateColumns: '1fr', padding: '26px 20px', gap: 22 }}
            >
              <div>
                <h2 className="cb-contact-title" style={{ fontSize: '2.2rem', marginBottom: 10 }}>
                  LET&apos;S WORK
                  <br />
                  TOGETHER
                </h2>
                <p className="cb-contact-lead" style={{ fontSize: '0.86rem' }}>
                  Tell me what you&apos;re building or filming. I&apos;m open to internships, hackathon teams, and professional video editing collaborations.
                </p>
              </div>

              {formState.status === 'success' ? (
                <div style={{ display: 'grid', gap: 12, padding: '8px 0' }}>
                  <CheckCircle2 size={32} />
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', textTransform: 'uppercase' }}>
                    Message Sent!
                  </h3>
                  <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.86rem' }}>
                    Thanks for reaching out. I&apos;ll reply soon.
                  </p>
                  <button type="button" className="cb-send-pill" onClick={resetFormStatus}>
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="cb-underline-form" onSubmit={onSubmitContact}>
                  <div className="cb-under-field">
                    <label htmlFor="m-name">Your name</label>
                    <input
                      id="m-name"
                      name="name"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="cb-under-field">
                    <label htmlFor="m-email">Your email</label>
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
                  <div className="cb-under-field">
                    <label htmlFor="m-msg">Your message</label>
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
                    <p style={{ color: '#ffd4d4', fontSize: '0.8rem' }}>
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

            <div className="cb-footer" style={{ paddingBottom: 8 }}>
              <span>© 2026 {data.identity.fullName}</span>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                <button className="owner-link" onClick={() => onSwitchVersion('laptop')}>
                  <Laptop size={12} />
                  <span>Laptop</span>
                </button>
                <button className="owner-link" onClick={onOpenOwnerAuth}>
                  <Lock size={12} />
                  <span>{isOwner ? 'Owner Studio' : 'Owner'}</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
