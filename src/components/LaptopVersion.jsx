import React from 'react'
import {
  Award,
  Camera,
  Check,
  Code2,
  Copy,
  Edit3,
  ExternalLink,
  Github,
  Laptop,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  Send,
  Smartphone,
  Sparkles,
  Sun,
  Terminal
} from 'lucide-react'

export default function LaptopVersion({
  data,
  theme,
  setTheme,
  lens,
  setLens,
  versionMode,
  onSwitchVersion,
  activeCategory,
  setActiveCategory,
  categories,
  filteredProjects,
  displayedCertificates,
  phone,
  whatsappDigits,
  tagline,
  isOwner,
  copiedEmail,
  onCopyEmail,
  contactForm,
  setContactForm,
  onSendEmail,
  onSendWhatsApp,
  onSelectProject,
  onOpenTerminal,
  onOpenOwnerAuth,
  onOpenCustomizer
}) {
  const activePersona = data.personas[lens]

  return (
    <>
      <header className="topbar">
        <a href="#top" className="brand">
          <span className="brand-badge">{data.identity.monogram}</span>
          <span>{data.identity.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#projects">Projects</a>
          <a href="#about">About &amp; Stack</a>
          <a href="#journey">Journey</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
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
              <Edit3 size={14} />
              <span>Edit</span>
            </button>
          )}

          <button
            className="icon-pill"
            onClick={onOpenTerminal}
            title="Open interactive terminal (Ctrl+K)"
          >
            <Terminal size={14} />
            <span>Ctrl+K</span>
          </button>

          <button
            className="icon-pill"
            onClick={() => setTheme(theme === 'obsidian' ? 'paper' : 'obsidian')}
            aria-label="Toggle theme"
          >
            {theme === 'obsidian' ? <Sun size={15} /> : <Moon size={15} />}
          </button>

          <a href="#contact" className="icon-pill primary">
            <span>Contact</span>
          </a>
        </div>
      </header>

      <main id="top" className="container">
        {/* Hero */}
        <section className="hero">
          <div>
            <div className="availability-pill">
              <span className="pulse-dot" />
              <span>{data.identity.availability}</span>
            </div>

            <h1 className="hero-title">
              Code for the <span className="gradient-text">Public</span>.
              <br />
              Stories behind the <span className="gradient-text">Lens</span>.
            </h1>

            <p className="hero-lead">{tagline}</p>

            <div className="lens-switcher" role="tablist" aria-label="Persona Lens">
              <button
                className={`lens-btn ${lens === 'developer' ? 'active' : ''}`}
                onClick={() => setLens('developer')}
              >
                <Code2 size={16} />
                <span>Developer &amp; Hacker</span>
              </button>
              <button
                className={`lens-btn ${lens === 'creator' ? 'active' : ''}`}
                onClick={() => setLens('creator')}
              >
                <Camera size={16} />
                <span>Pro Video Editor</span>
              </button>
            </div>

            <div className="lens-card">
              <span className="lens-badge">{activePersona.badge}</span>
              <h3>{activePersona.headline}</h3>
              <ul className="lens-list">
                {activePersona.highlights.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="hero-cta">
              <a href="#projects" className="btn btn-primary">
                <Sparkles size={17} />
                <span>Explore Websites &amp; Builds</span>
              </a>
              <a
                href={data.contact.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Github size={17} />
                <span>GitHub</span>
              </a>
              <a
                href={data.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Linkedin size={17} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="portrait-stage">
            <div className="viewfinder-card">
              <div className="viewfinder-top">
                <span className="rec-tag">
                  <span className="rec-dot" />
                  <span>LIVE_PORTFOLIO // 2026</span>
                </span>
                <span>BLR • 12.97° N, 77.59° E</span>
              </div>

              <div className="photo-frame">
                <img
                  src={data.identity.avatar}
                  alt={`${data.identity.name} portrait`}
                />
                <span className="crop-corner crop-tl" />
                <span className="crop-corner crop-tr" />
                <span className="crop-corner crop-bl" />
                <span className="crop-corner crop-br" />
              </div>

              <div className="viewfinder-footer">
                <div>
                  <div className="vf-name">{data.identity.name}</div>
                  <div className="vf-sub">CSE @ {data.identity.university}</div>
                </div>
                <span className="vf-chip">@ {data.identity.community}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="stats-ribbon" aria-label="Highlights">
          {data.stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <div className="stat-val">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-detail">{stat.detail}</div>
            </div>
          ))}
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <div className="section-header">
            <div>
              <span className="eyebrow">01 / Creative Websites &amp; Builds</span>
              <h2 className="section-title">Featured GitHub Engineering</h2>
              <p className="section-sub">
                Interactive web apps, computer vision tools, and machine learning backends from my GitHub. Click any build to inspect its architecture.
              </p>
            </div>

            <div className="filter-tabs">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`filter-tab ${activeCategory === cat ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                className="project-card"
                onClick={() => onSelectProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onSelectProject(project)
                }}
              >
                <div>
                  <div className="project-top">
                    <span className="project-cat">{project.category}</span>
                    <span className="project-vis" style={{ color: project.accent }}>
                      {project.visibility}
                    </span>
                  </div>
                  <h3>{project.title}</h3>
                  <div className="project-repo">/{project.repoName}</div>
                  <p className="project-summary">{project.summary}</p>
                </div>

                <div>
                  <div className="tag-row">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-footer">
                    <small style={{ color: 'var(--text-subtle)' }}>{project.liveNote}</small>
                    <span>
                      Inspect <ExternalLink size={14} />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* About & Stack */}
        <section id="about" className="section">
          <div className="section-header">
            <div>
              <span className="eyebrow">02 / Identity &amp; Craft</span>
              <h2 className="section-title">About Me &amp; Technical Stack</h2>
            </div>
          </div>

          <div className="bento-two">
            <div className="glass-panel">
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: 14 }}>
                Developer, Hacker &amp; Professional Video Editor
              </h3>
              <div className="bio-paragraphs">
                {data.identity.extendedBio.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
              <div
                style={{
                  marginTop: 20,
                  paddingTop: 16,
                  borderTop: '1px solid var(--border)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 16,
                  fontSize: '0.86rem',
                  color: 'var(--text-muted)'
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={15} style={{ color: 'var(--accent)' }} />
                  {data.identity.location}
                </span>
                <a
                  href={data.identity.communityUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'var(--accent)' }}
                >
                  <Camera size={15} />
                  Sturdydo Community
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>

            <div className="skills-grid">
              {data.skills.map((group) => (
                <div className="skill-box" key={group.group}>
                  <h4>{group.group}</h4>
                  <div className="skill-chips">
                    {group.items.map((item) => (
                      <span className="skill-chip" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Journey */}
        <section id="journey" className="section">
          <div className="section-header">
            <div>
              <span className="eyebrow">03 / Education &amp; Experience</span>
              <h2 className="section-title">Timeline &amp; Community Impact</h2>
            </div>
          </div>

          <div className="timeline">
            {data.journey.map((item, idx) => (
              <div className="timeline-item" key={idx}>
                <div>
                  <div className="timeline-period">{item.period}</div>
                  <div className="timeline-type">{item.type}</div>
                </div>
                <div className="timeline-body">
                  <h4>{item.title}</h4>
                  <div className="timeline-org">{item.org}</div>
                  <p className="timeline-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Certificates */}
        <section id="certificates" className="section">
          <div className="section-header">
            <div>
              <span className="eyebrow">04 / Credentials</span>
              <h2 className="section-title">Certificates &amp; Badges</h2>
              <p className="section-sub">
                Community credentials, open-source milestones, and verified LinkedIn achievements.
              </p>
            </div>
            {isOwner && (
              <button className="btn btn-secondary" onClick={onOpenCustomizer}>
                <Edit3 size={16} />
                <span>Manage Certificates</span>
              </button>
            )}
          </div>

          <div className="certs-grid">
            {displayedCertificates.map((cert) => (
              <div key={cert.id} className="cert-card">
                <div>
                  <div className="cert-header">
                    <div>
                      <h3 className="cert-title">{cert.title}</h3>
                      <div className="cert-issuer">
                        {cert.issuer} • {cert.date}
                      </div>
                    </div>
                    <div className="cert-icon">
                      <Award size={20} />
                    </div>
                  </div>
                  {cert.note && (
                    <p className="cert-note" style={{ marginTop: 12 }}>
                      {cert.note}
                    </p>
                  )}
                </div>

                <div className="cert-actions">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      color: 'var(--accent)',
                      fontWeight: 600
                    }}
                  >
                    <span>Verify Credential</span>
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <div className="section-header">
            <div>
              <span className="eyebrow">05 / Direct Contact</span>
              <h2 className="section-title">Message Me Directly via Email or WhatsApp</h2>
              <p className="section-sub">
                Send a message directly to my personal email or WhatsApp mobile number for collaborations, hackathon builds, or video editing work.
              </p>
            </div>
          </div>

          <div className="contact-grid">
            <div className="contact-cards">
              <div className="contact-tile">
                <div className="contact-left">
                  <div className="cert-icon">
                    <Mail size={18} />
                  </div>
                  <div>
                    <div className="contact-meta-label">PERSONAL EMAIL</div>
                    <div className="contact-meta-val">{data.contact.email}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="icon-pill" onClick={onCopyEmail}>
                    {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                  <a href={`mailto:${data.contact.email}`} className="icon-pill primary">
                    <span>Email</span>
                  </a>
                </div>
              </div>

              <div className="contact-tile">
                <div className="contact-left">
                  <div className="cert-icon" style={{ color: '#22c55e', background: 'rgba(34, 197, 94, 0.14)' }}>
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <div className="contact-meta-label">WHATSAPP &amp; MOBILE</div>
                    <div className="contact-meta-val">{phone || 'Not configured'}</div>
                  </div>
                </div>
                {whatsappDigits && (
                  <div style={{ display: 'flex', gap: 8 }}>
                    <a href={`tel:${phone}`} className="icon-pill">
                      <Phone size={13} />
                      <span>Call</span>
                    </a>
                    <a
                      href={`https://wa.me/${whatsappDigits}`}
                      target="_blank"
                      rel="noreferrer"
                      className="icon-pill"
                      style={{ borderColor: '#22c55e', color: '#22c55e' }}
                    >
                      <MessageCircle size={14} />
                      <span>Chat</span>
                    </a>
                  </div>
                )}
              </div>

              <a
                href={data.contact.github}
                target="_blank"
                rel="noreferrer"
                className="contact-tile"
              >
                <div className="contact-left">
                  <div className="cert-icon">
                    <Github size={18} />
                  </div>
                  <div>
                    <div className="contact-meta-label">GITHUB</div>
                    <div className="contact-meta-val">{data.contact.githubHandle}</div>
                  </div>
                </div>
                <ExternalLink size={16} style={{ color: 'var(--text-muted)' }} />
              </a>

              <a
                href={data.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="contact-tile"
              >
                <div className="contact-left">
                  <div className="cert-icon">
                    <Linkedin size={18} />
                  </div>
                  <div>
                    <div className="contact-meta-label">LINKEDIN</div>
                    <div className="contact-meta-val">{data.contact.linkedinHandle}</div>
                  </div>
                </div>
                <ExternalLink size={16} style={{ color: 'var(--text-muted)' }} />
              </a>
            </div>

            <form className="glass-panel contact-form" onSubmit={onSendEmail}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>
                Send a Direct Message
              </h3>
              <div className="field">
                <label htmlFor="c-name">Your Name</label>
                <input
                  id="c-name"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="Your name"
                />
              </div>
              <div className="field">
                <label htmlFor="c-reply">Your Email or Phone (optional)</label>
                <input
                  id="c-reply"
                  value={contactForm.senderContact}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, senderContact: e.target.value })
                  }
                  placeholder="How can I reach you back?"
                />
              </div>
              <div className="field">
                <label htmlFor="c-message">Message</label>
                <textarea
                  id="c-message"
                  rows={4}
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Write your message here..."
                />
              </div>

              <div className="direct-send-actions">
                <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>
                  <Send size={16} />
                  <span>Send via Email</span>
                </button>
                <button
                  type="button"
                  onClick={onSendWhatsApp}
                  className={`btn btn-whatsapp ${!whatsappDigits ? 'disabled' : ''}`}
                  style={{ justifyContent: 'center' }}
                >
                  <MessageCircle size={17} />
                  <span>Send via WhatsApp</span>
                </button>
              </div>
            </form>
          </div>
        </section>

        <footer>
          <span>© 2026 {data.identity.name} • Bengaluru</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
              Press Ctrl+K for terminal
            </span>
            <button
              className="owner-link"
              onClick={onOpenOwnerAuth}
              title={isOwner ? 'Open Owner Editor' : 'Owner Sign In'}
            >
              <Lock size={13} />
              <span>{isOwner ? 'Owner Studio' : 'Owner'}</span>
            </button>
          </div>
        </footer>
      </main>
    </>
  )
}
