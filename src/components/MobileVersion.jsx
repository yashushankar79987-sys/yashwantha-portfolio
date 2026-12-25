import React, { useState } from 'react'
import {
  Award,
  Briefcase,
  Camera,
  Check,
  Code2,
  Copy,
  Edit3,
  ExternalLink,
  Github,
  Home,
  Laptop,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  Send,
  Sun,
  User
} from 'lucide-react'

export default function MobileVersion({
  data,
  theme,
  setTheme,
  lens,
  setLens,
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
  onOpenOwnerAuth,
  onOpenCustomizer
}) {
  const [activeTab, setActiveTab] = useState('home')
  const activePersona = data.personas[lens]

  const jumpTo = (tab, sectionId) => {
    setActiveTab(tab)
    const el = document.getElementById(sectionId)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="mobile-shell-outer">
      {/* Banner shown only on large laptop screens when previewing Mobile version */}
      <div className="mobile-preview-banner">
        <span>Mobile App Version Preview</span>
        <button className="icon-pill" onClick={() => onSwitchVersion('laptop')}>
          <Laptop size={13} />
          <span>Switch to Laptop Version</span>
        </button>
      </div>

      <div className="mobile-device-frame">
        {/* Compact Mobile Top App Bar */}
        <header className="mob-topbar">
          <div className="brand">
            <span className="brand-badge">{data.identity.monogram}</span>
            <div>
              <div style={{ fontSize: '0.94rem', lineHeight: 1.1 }}>{data.identity.name}</div>
              <div style={{ fontSize: '0.68rem', color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>
                DEV • PRO VIDEO EDITOR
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
            <button
              className="mob-icon-btn"
              onClick={() => setTheme(theme === 'obsidian' ? 'paper' : 'obsidian')}
              aria-label="Toggle theme"
            >
              {theme === 'obsidian' ? <Sun size={15} /> : <Moon size={15} />}
            </button>
          </div>
        </header>

        <div className="mob-content">
          {/* Mobile Hero Card */}
          <section id="mob-home" className="mob-hero-card">
            <div className="mob-profile-row">
              <img
                src={data.identity.avatar}
                alt={`${data.identity.name} portrait`}
                className="mob-avatar"
              />
              <div>
                <div className="mob-status">
                  <span className="pulse-dot" />
                  <span>Available • BLR</span>
                </div>
                <h1 className="mob-title">{data.identity.name}</h1>
                <p className="mob-subtitle">
                  CSE @ {data.identity.university} • {data.identity.community}
                </p>
              </div>
            </div>

            <p className="mob-bio">{tagline}</p>

            {/* Dual Lens Pill */}
            <div className="mob-lens-row">
              <button
                className={`mob-lens-pill ${lens === 'developer' ? 'active' : ''}`}
                onClick={() => setLens('developer')}
              >
                <Code2 size={14} />
                <span>Developer &amp; Hacker</span>
              </button>
              <button
                className={`mob-lens-pill ${lens === 'creator' ? 'active' : ''}`}
                onClick={() => setLens('creator')}
              >
                <Camera size={14} />
                <span>Pro Video Editor</span>
              </button>
            </div>

            <div className="mob-lens-note">
              <span className="lens-badge">{activePersona.badge}</span>
              <p>{activePersona.headline}</p>
            </div>

            {/* One-Tap Thumb Action Grid */}
            <div className="mob-quick-grid">
              {whatsappDigits && (
                <a
                  href={`https://wa.me/${whatsappDigits}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mob-action-chip whatsapp"
                >
                  <MessageCircle size={16} />
                  <span>WhatsApp</span>
                </a>
              )}
              <a href={`mailto:${data.contact.email}`} className="mob-action-chip primary">
                <Mail size={16} />
                <span>Email</span>
              </a>
              {phone && (
                <a href={`tel:${phone}`} className="mob-action-chip">
                  <Phone size={16} />
                  <span>Call</span>
                </a>
              )}
              <a
                href={data.contact.github}
                target="_blank"
                rel="noreferrer"
                className="mob-action-chip"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>
              <a
                href={data.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="mob-action-chip"
              >
                <Linkedin size={16} />
                <span>LinkedIn</span>
              </a>
            </div>
          </section>

          {/* Horizontal Stat Strip */}
          <div className="mob-stats-scroll">
            {data.stats.map((stat) => (
              <div className="mob-stat-pill" key={stat.label}>
                <div className="stat-val" style={{ fontSize: '1.35rem' }}>{stat.value}</div>
                <div style={{ fontSize: '0.78rem', fontWeight: 600 }}>{stat.label}</div>
                <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{stat.detail}</div>
              </div>
            ))}
          </div>

          {/* Mobile Projects Carousel / Cards */}
          <section id="mob-work" className="mob-section">
            <div className="mob-section-head">
              <span className="eyebrow">Creative Builds</span>
              <h2>Projects &amp; Websites</h2>
            </div>

            <div className="mob-filter-scroll">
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

            <div className="mob-projects-stack">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="mob-project-card"
                  onClick={() => onSelectProject(project)}
                  role="button"
                  tabIndex={0}
                >
                  <div className="project-top" style={{ marginBottom: 10 }}>
                    <span className="project-cat">{project.category}</span>
                    <span className="project-vis" style={{ color: project.accent }}>
                      {project.visibility}
                    </span>
                  </div>
                  <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem', marginBottom: 4 }}>
                    {project.title}
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)', marginBottom: 12 }}>
                    {project.summary}
                  </p>
                  <div className="tag-row" style={{ marginBottom: 10 }}>
                    {project.stack.slice(0, 3).map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="project-footer" style={{ paddingTop: 10 }}>
                    <small style={{ color: 'var(--text-subtle)' }}>{project.liveNote}</small>
                    <span>
                      Details <ExternalLink size={13} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Mobile About, Skills, Journey & Certificates */}
          <section id="mob-about" className="mob-section">
            <div className="mob-section-head">
              <span className="eyebrow">Profile &amp; Craft</span>
              <h2>About, Skills &amp; Certs</h2>
            </div>

            <div className="mob-card" style={{ marginBottom: 14 }}>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.05rem', marginBottom: 8 }}>
                Developer, Hacker &amp; Professional Video Editor
              </h3>
              <div style={{ display: 'grid', gap: 10, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                {data.identity.extendedBio.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              <div style={{ marginTop: 12, fontSize: '0.8rem', color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <MapPin size={14} />
                <span>{data.identity.location}</span>
              </div>
            </div>

            <div className="mob-skills-stack">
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

            <div className="mob-section-head" style={{ marginTop: 22 }}>
              <span className="eyebrow">Timeline</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>Journey</h3>
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              {data.journey.map((item, idx) => (
                <div className="mob-card" key={idx}>
                  <div className="timeline-period">{item.period} • {item.type}</div>
                  <h4 style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', margin: '4px 0 2px' }}>
                    {item.title}
                  </h4>
                  <div style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: 6 }}>
                    {item.org}
                  </div>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>{item.description}</p>
                </div>
              ))}
            </div>

            <div className="mob-section-head" style={{ marginTop: 22 }}>
              <span className="eyebrow">Credentials</span>
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem' }}>Certificates</h3>
            </div>
            <div style={{ display: 'grid', gap: 10 }}>
              {displayedCertificates.map((cert) => (
                <div className="mob-card" key={cert.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '0.98rem' }}>
                        {cert.title}
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        {cert.issuer} • {cert.date}
                      </div>
                    </div>
                    <div className="cert-icon" style={{ width: 34, height: 34 }}>
                      <Award size={16} />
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
                      marginTop: 10,
                      fontSize: '0.82rem',
                      color: 'var(--accent)',
                      fontWeight: 600
                    }}
                  >
                    <span>Verify</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              ))}
            </div>
          </section>

          {/* Mobile Direct Contact Studio */}
          <section id="mob-contact" className="mob-section">
            <div className="mob-section-head">
              <span className="eyebrow">Direct Message</span>
              <h2>Email or WhatsApp Me</h2>
            </div>

            <div className="mob-card" style={{ marginBottom: 12, display: 'grid', gap: 10 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                <div style={{ minWidth: 0 }}>
                  <div className="contact-meta-label">EMAIL</div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 600, overflowWrap: 'anywhere' }}>
                    {data.contact.email}
                  </div>
                </div>
                <button className="icon-pill" onClick={onCopyEmail}>
                  {copiedEmail ? <Check size={13} /> : <Copy size={13} />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {phone && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
                  <div>
                    <div className="contact-meta-label">WHATSAPP / MOBILE</div>
                    <div style={{ fontSize: '0.88rem', fontWeight: 600 }}>{phone}</div>
                  </div>
                  <a
                    href={`https://wa.me/${whatsappDigits}`}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-pill"
                    style={{ borderColor: '#22c55e', color: '#22c55e' }}
                  >
                    <MessageCircle size={13} />
                    <span>Chat</span>
                  </a>
                </div>
              )}
            </div>

            <form className="mob-card contact-form" onSubmit={onSendEmail}>
              <div className="field">
                <label htmlFor="m-name">Your Name</label>
                <input
                  id="m-name"
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  placeholder="Your name"
                />
              </div>
              <div className="field">
                <label htmlFor="m-msg">Message</label>
                <textarea
                  id="m-msg"
                  rows={3}
                  required
                  value={contactForm.message}
                  onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                  placeholder="Write your message..."
                />
              </div>
              <div className="mob-send-pair">
                <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center', padding: '11px 12px' }}>
                  <Send size={15} />
                  <span>Email</span>
                </button>
                <button
                  type="button"
                  onClick={onSendWhatsApp}
                  className={`btn btn-whatsapp ${!whatsappDigits ? 'disabled' : ''}`}
                  style={{ justifyContent: 'center', padding: '11px 12px' }}
                >
                  <MessageCircle size={15} />
                  <span>WhatsApp</span>
                </button>
              </div>
            </form>

            <div className="mob-footer">
              <span>© 2026 {data.identity.name}</span>
              <button className="owner-link" onClick={onOpenOwnerAuth}>
                <Lock size={12} />
                <span>{isOwner ? 'Owner Studio' : 'Owner'}</span>
              </button>
            </div>
          </section>
        </div>

        {/* Sticky Mobile Bottom Tab Dock */}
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
            <span>Work</span>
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
