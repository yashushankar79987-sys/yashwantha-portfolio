import React from 'react'
import {
  ArrowRight,
  Award,
  Camera,
  CheckCircle2,
  Code2,
  Edit3,
  ExternalLink,
  Film,
  Github,
  Globe,
  Laptop,
  Linkedin,
  Lock,
  Mail,
  Send,
  Smartphone,
  Terminal
} from 'lucide-react'

const SKILL_ICONS = {
  video: Film,
  code: Code2,
  globe: Globe,
  camera: Camera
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
  tagline,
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
  return (
    <>
      {/* Clean White Sticky Header */}
      <header className="ed-header">
        <div className="ed-header-inner">
          <a href="#top" className="ed-brand">
            <span className="ed-logo">{data.identity.monogram}</span>
            <div>
              <div className="ed-brand-name">{data.identity.fullName}</div>
              <div className="ed-brand-sub">{data.identity.roleHeadline}</div>
            </div>
          </a>

          <nav className="ed-nav" aria-label="Primary navigation">
            <a href="#top" className="active">Home</a>
            <a href="#skills">Skills</a>
            <a href="#about">About</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#certificates">Certificates</a>
            <a href="#contact">Contact</a>
          </nav>

          <div className="ed-header-actions">
            <div className="version-pill" role="group" aria-label="Website version">
              <button
                className={`ver-btn ${versionMode === 'laptop' ? 'active' : ''}`}
                onClick={() => onSwitchVersion('laptop')}
                title="Laptop version"
              >
                <Laptop size={13} />
                <span>Laptop</span>
              </button>
              <button
                className={`ver-btn ${versionMode === 'mobile' ? 'active' : ''}`}
                onClick={() => onSwitchVersion('mobile')}
                title="Switch to Mobile version"
              >
                <Smartphone size={13} />
                <span>Mobile</span>
              </button>
            </div>

            {isOwner && (
              <button
                className="icon-pill"
                style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
                onClick={onOpenCustomizer}
              >
                <Edit3 size={13} />
                <span>Edit</span>
              </button>
            )}

            <button
              className="icon-pill"
              onClick={onOpenTerminal}
              title="Open interactive terminal (Ctrl+K)"
            >
              <Terminal size={13} />
            </button>

            <a href="#contact" className="btn-red" style={{ padding: '9px 18px', fontSize: '0.82rem' }}>
              <span>Hire Me</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Band */}
      <section id="top" className="ed-hero-band">
        <div className="container ed-hero-grid">
          <div>
            <span className="ed-eyebrow">HELLO, I&apos;M</span>
            <h1 className="ed-hero-title">
              {data.identity.name} <span>{data.identity.lastName}</span>
            </h1>
            <div className="ed-hero-role">{data.identity.roleHeadline}</div>
            <p className="ed-hero-desc">{tagline}</p>

            <div className="ed-hero-ctas">
              <a href="#portfolio" className="btn-red">
                <span>View My Work</span>
                <ArrowRight size={16} />
              </a>
              <a href="#contact" className="btn-outline">
                <span>Hire Me</span>
                <Mail size={15} />
              </a>
            </div>

            <div className="ed-social-row">
              <a
                href={data.contact.github}
                target="_blank"
                rel="noreferrer"
                className="ed-social-btn"
                title="GitHub"
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>
              <a
                href={data.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="ed-social-btn"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={data.identity.communityUrl}
                target="_blank"
                rel="noreferrer"
                className="ed-social-btn"
                title="Sturdydo"
                aria-label="Sturdydo"
              >
                <Camera size={16} />
              </a>
              <button
                onClick={onOpenTerminal}
                className="ed-social-btn"
                title="Terminal (Ctrl+K)"
                aria-label="Interactive Terminal"
              >
                <Terminal size={15} />
              </button>
            </div>
          </div>

          <div className="ed-hero-visual">
            <div className="ed-red-shape" aria-hidden="true" />
            <div className="ed-hero-photo-wrap">
              <img
                src={data.identity.avatar}
                alt={`${data.identity.fullName} portrait`}
              />
            </div>

            <div className="ed-script-note">
              Crafting Code
              <br />
              &amp; Cinema
            </div>

            <a href="#skills" className="ed-scroll-down">
              <span>Scroll</span>
              <span>Down</span>
              <span className="ed-scroll-line" />
              <span>↓</span>
            </a>
          </div>
        </div>
      </section>

      {/* Section 2: My Skills */}
      <section id="skills" className="ed-section">
        <div className="container ed-skills-layout">
          <div>
            <span className="ed-eyebrow red">MY SKILLS</span>
            <h2 className="ed-section-title">
              Skills That Bring
              <br />
              Ideas to Life
            </h2>
            <p className="ed-section-copy">
              I combine Python, OpenCV, and modern web frameworks with professional video editing and storytelling to craft impactful products and media.
            </p>
            <a href="#portfolio" className="btn-red-outline">
              <span>Explore Projects</span>
              <ArrowRight size={15} />
            </a>
          </div>

          <div className="ed-skills-cards">
            {data.featuredSkills.map((skill) => {
              const Icon = SKILL_ICONS[skill.icon] || Code2
              return (
                <div className="ed-skill-card" key={skill.id}>
                  <div className="ed-skill-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <div className="ed-skill-name">{skill.name}</div>
                    <div className="ed-skill-sub">{skill.sub}</div>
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
        </div>
      </section>

      {/* Section 3: About Me */}
      <section id="about" className="ed-section-soft">
        <div className="container ed-about-grid">
          <div className="ed-about-visual">
            <div className="ed-thinker-note">
              Creative
              <br />
              Thinker ⤵
            </div>
            <div className="ed-about-red-accent" aria-hidden="true" />
            <div className="ed-about-photo">
              <img
                src={data.identity.avatar}
                alt={`${data.identity.fullName} working`}
              />
            </div>

            <div className="ed-floating-badge">
              <div className="ed-floating-badge-icon">
                <Film size={18} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: '1.05rem', lineHeight: 1.1 }}>
                  Pro Editor
                </div>
                <div style={{ fontSize: '0.74rem', color: 'var(--text-subtle)' }}>
                  Developer &amp; Sturdydo Media
                </div>
              </div>
            </div>
          </div>

          <div style={{ position: 'relative' }}>
            <div className="ed-dot-matrix" aria-hidden="true" />
            <span className="ed-eyebrow red">ABOUT ME</span>
            <h2 className="ed-section-title" style={{ marginBottom: 4 }}>
              I&apos;m {data.identity.fullName}
            </h2>
            <div style={{ fontSize: '1.15rem', fontWeight: 600, color: '#3b404a', marginBottom: 14 }}>
              {data.identity.roleHeadline}
            </div>

            <div style={{ display: 'grid', gap: 12, color: 'var(--text-muted)', fontSize: '0.94rem' }}>
              {data.identity.extendedBio.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="ed-metrics-row">
              {data.aboutMetrics.map((m) => (
                <div key={m.label}>
                  <div className="ed-metric-val">{m.value}</div>
                  <div className="ed-metric-label">{m.label}</div>
                </div>
              ))}
            </div>

            <a href="#contact" className="btn-red">
              <span>Let&apos;s Work Together</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Section 4: Featured Projects */}
      <section id="portfolio" className="ed-section">
        <div className="container">
          <div className="ed-projects-head">
            <div>
              <span className="ed-eyebrow red">MY PORTFOLIO</span>
              <h2 className="ed-section-title" style={{ marginBottom: 6 }}>
                Featured Projects
              </h2>
              <p className="ed-section-copy" style={{ marginBottom: 0 }}>
                A collection of my recent engineering builds from GitHub — click any card to inspect its stack &amp; details.
              </p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 10 }}>
              <a
                href={data.contact.github}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '0.84rem', display: 'inline-flex', alignItems: 'center', gap: 5 }}
              >
                <span>View All on GitHub</span>
                <ArrowRight size={14} />
              </a>
              <div className="ed-filter-row">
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
            </div>
          </div>

          <div className="ed-projects-grid">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="ed-project-card"
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onSelectProject(project)
                }}
              >
                <div className="ed-project-thumb" style={{ background: project.thumbBg }}>
                  <span className="ed-thumb-badge">{project.category}</span>
                  <div>
                    <div className="ed-thumb-title">{project.title}</div>
                    <div className="ed-thumb-stack">{project.stack.slice(0, 3).join(' • ')}</div>
                  </div>
                </div>

                <div className="ed-project-body">
                  <div>
                    <div className="ed-project-name">{project.title}</div>
                    <div className="ed-project-sub">{project.liveNote}</div>
                  </div>
                  <span className="ed-arrow-circle">
                    <ArrowRight size={15} />
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Credentials & Certificates */}
      <section id="certificates" className="ed-section-soft">
        <div className="container">
          <div className="ed-projects-head">
            <div>
              <span className="ed-eyebrow red">CREDENTIALS &amp; COMMUNITY</span>
              <h2 className="ed-section-title" style={{ marginBottom: 4 }}>
                Certificates &amp; Experience
              </h2>
            </div>
            {isOwner && (
              <button className="btn-red-outline" onClick={onOpenCustomizer}>
                <Edit3 size={15} />
                <span>Manage Certificates</span>
              </button>
            )}
          </div>

          <div className="ed-certs-grid">
            {displayedCertificates.map((cert) => (
              <div key={cert.id} className="ed-cert-card">
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                    <div>
                      <h3 style={{ fontSize: '1.02rem', fontWeight: 700, marginBottom: 3 }}>
                        {cert.title}
                      </h3>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-subtle)' }}>
                        {cert.issuer} • {cert.date}
                      </div>
                    </div>
                    <div className="ed-skill-icon" style={{ width: 36, height: 36 }}>
                      <Award size={18} />
                    </div>
                  </div>
                  {cert.note && (
                    <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', marginTop: 10 }}>
                      {cert.note}
                    </p>
                  )}
                </div>

                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    color: 'var(--accent)',
                    fontWeight: 600,
                    fontSize: '0.82rem'
                  }}
                >
                  <span>Verify Credential</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: Dark CTA Banner + Formspree Direct Message */}
      <section id="contact" className="ed-section">
        <div className="container">
          <div className="ed-cta-banner">
            <div className="ed-cta-content">
              <span className="ed-eyebrow red" style={{ marginBottom: 4 }}>
                LET&apos;S TALK
              </span>
              <h2>Got a Project or Video Edit in Mind?</h2>
              <p>
                I&apos;m always open to software builds, hackathon collaborations, and professional video editing projects.
              </p>
            </div>
            <a href="#direct-form" className="btn-red" style={{ position: 'relative', zIndex: 1 }}>
              <span>Contact Me</span>
              <ArrowRight size={16} />
            </a>
          </div>

          <div id="direct-form" className="ed-contact-wrap">
            <div className="ed-white-panel" style={{ display: 'grid', gap: 14 }}>
              <span className="ed-eyebrow red" style={{ marginBottom: 0 }}>
                DIRECT INBOX
              </span>
              <h3 style={{ fontSize: '1.35rem', fontWeight: 800 }}>
                Send a Private Message
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                Use this form to send me a message directly. Your inquiry goes straight to my private inbox — no external redirects or exposed contact info.
              </p>

              <div style={{ paddingTop: 10, borderTop: '1px solid var(--border)', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <a href={data.contact.github} target="_blank" rel="noreferrer" className="btn-outline" style={{ padding: '9px 16px', fontSize: '0.82rem' }}>
                  <Github size={15} />
                  <span>GitHub</span>
                </a>
                <a href={data.contact.linkedin} target="_blank" rel="noreferrer" className="btn-outline" style={{ padding: '9px 16px', fontSize: '0.82rem' }}>
                  <Linkedin size={15} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            <div className="ed-white-panel">
              {formState.status === 'success' ? (
                <div style={{ display: 'grid', gap: 12, textAlign: 'center', padding: '22px 10px' }}>
                  <div className="ed-skill-icon" style={{ margin: '0 auto', width: 52, height: 52 }}>
                    <CheckCircle2 size={26} />
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Message Received!</h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    Thanks for reaching out. Your message has been sent directly and I&apos;ll reply soon.
                  </p>
                  <button
                    type="button"
                    className="btn-outline"
                    style={{ margin: '4px auto 0' }}
                    onClick={resetFormStatus}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={onSubmitContact}>
                  <div className="field">
                    <label htmlFor="c-name">Your Name</label>
                    <input
                      id="c-name"
                      name="name"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="Your name"
                    />
                  </div>
                  <div className="field">
                    <label htmlFor="c-email">Your Email</label>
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
                  <div className="field">
                    <label htmlFor="c-message">Message</label>
                    <textarea
                      id="c-message"
                      name="message"
                      rows={4}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      placeholder="Tell me about your project or video edit..."
                    />
                  </div>

                  {formState.status === 'error' && (
                    <p style={{ color: 'var(--accent)', fontSize: '0.84rem', fontWeight: 600 }}>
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
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="ed-footer">
        <div className="container">
          <div className="ed-footer-top">
            <a href="#top" className="ed-brand">
              <span className="ed-logo">{data.identity.monogram}</span>
              <div>
                <div className="ed-brand-name">{data.identity.fullName}</div>
                <div className="ed-brand-sub">{data.identity.roleHeadline}</div>
              </div>
            </a>

            <div className="ed-nav" style={{ display: 'flex', flexWrap: 'wrap', gap: 18 }}>
              <a href="#top">Home</a>
              <a href="#skills">Skills</a>
              <a href="#about">About</a>
              <a href="#portfolio">Portfolio</a>
              <a href="#certificates">Certificates</a>
              <a href="#contact">Contact</a>
            </div>

            <div className="ed-social-row">
              <a href={data.contact.github} target="_blank" rel="noreferrer" className="ed-social-btn" aria-label="GitHub">
                <Github size={15} />
              </a>
              <a href={data.contact.linkedin} target="_blank" rel="noreferrer" className="ed-social-btn" aria-label="LinkedIn">
                <Linkedin size={15} />
              </a>
              <a href={data.identity.communityUrl} target="_blank" rel="noreferrer" className="ed-social-btn" aria-label="Sturdydo">
                <Camera size={15} />
              </a>
            </div>
          </div>

          <div className="ed-footer-bottom">
            <span>© 2026 {data.identity.fullName}. All rights reserved.</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span>Designed &amp; Built in Bengaluru</span>
              <button
                className="owner-link"
                onClick={onOpenOwnerAuth}
                title={isOwner ? 'Open Owner Editor' : 'Owner Sign In'}
              >
                <Lock size={12} />
                <span>{isOwner ? 'Owner Studio' : 'Owner'}</span>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
