import React, { useState, useEffect, useMemo } from 'react'
import {
  Award,
  Camera,
  Check,
  Code2,
  Copy,
  Edit3,
  ExternalLink,
  Github,
  Linkedin,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Moon,
  Send,
  Sparkles,
  Sun,
  Terminal
} from 'lucide-react'
import { portfolioData } from './data/portfolio'
import TerminalModal from './components/TerminalModal'
import ProjectModal from './components/ProjectModal'
import CustomizerModal from './components/CustomizerModal'
import OwnerLoginModal from './components/OwnerLoginModal'

const STORAGE_CERT_KEY = 'yashwantha_portfolio_certs_v2'
const STORAGE_PHONE_KEY = 'yashwantha_portfolio_phone_v2'
const STORAGE_TAGLINE_KEY = 'yashwantha_portfolio_tagline_v2'
const OWNER_SESSION_KEY = 'yashwantha_owner_session_v1'

export default function App() {
  const [theme, setTheme] = useState('obsidian')
  const [lens, setLens] = useState('developer')
  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [ownerLoginOpen, setOwnerLoginOpen] = useState(false)
  const [customizerOpen, setCustomizerOpen] = useState(false)
  const [cursor, setCursor] = useState({ x: 50, y: 20 })
  const [toast, setToast] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const [ownerEmail, setOwnerEmail] = useState(() => {
    try {
      return sessionStorage.getItem(OWNER_SESSION_KEY) || ''
    } catch {
      return ''
    }
  })

  const isOwner =
    ownerEmail.toLowerCase() === portfolioData.owner.allowedEmail.toLowerCase()

  const [phone, setPhone] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_PHONE_KEY) || portfolioData.contact.phone || ''
    } catch {
      return portfolioData.contact.phone || ''
    }
  })

  const [tagline, setTagline] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_TAGLINE_KEY) || portfolioData.identity.tagline
    } catch {
      return portfolioData.identity.tagline
    }
  })

  const [customCerts, setCustomCerts] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CERT_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [contactForm, setContactForm] = useState({
    name: '',
    senderContact: '',
    message: ''
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('data-lens', lens)
  }, [lens])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setTerminalOpen((prev) => !prev)
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault()
        if (isOwner) {
          setCustomizerOpen(true)
        } else {
          setOwnerLoginOpen(true)
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOwner])

  const notify = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3000)
  }

  const handleMouseMove = (e) => {
    const x = Math.round((e.clientX / window.innerWidth) * 100)
    const y = Math.round((e.clientY / window.innerHeight) * 100)
    setCursor({ x, y })
  }

  const handleOwnerLoginSuccess = (verifiedEmail) => {
    setOwnerEmail(verifiedEmail)
    try {
      sessionStorage.setItem(OWNER_SESSION_KEY, verifiedEmail)
    } catch {
      // Ignore storage restrictions
    }
    setOwnerLoginOpen(false)
    setCustomizerOpen(true)
    notify(`Owner mode unlocked for ${verifiedEmail}`)
  }

  const handleOwnerLogout = () => {
    setOwnerEmail('')
    try {
      sessionStorage.removeItem(OWNER_SESSION_KEY)
    } catch {
      // Ignore storage restrictions
    }
    setCustomizerOpen(false)
    notify('Owner editing locked')
  }

  const handleSavePhone = (nextPhone) => {
    setPhone(nextPhone)
    try {
      localStorage.setItem(STORAGE_PHONE_KEY, nextPhone)
    } catch {
      // Ignore storage errors
    }
  }

  const handleSaveTagline = (nextTagline) => {
    const finalTagline = nextTagline || portfolioData.identity.tagline
    setTagline(finalTagline)
    try {
      localStorage.setItem(STORAGE_TAGLINE_KEY, finalTagline)
    } catch {
      // Ignore storage errors
    }
  }

  const handleAddCertificate = (cert) => {
    const updated = [...customCerts, cert]
    setCustomCerts(updated)
    try {
      localStorage.setItem(STORAGE_CERT_KEY, JSON.stringify(updated))
    } catch {
      // Ignore storage errors
    }
  }

  const handleDeleteCertificate = (id) => {
    const updated = customCerts.filter((c) => c.id !== id)
    setCustomCerts(updated)
    try {
      localStorage.setItem(STORAGE_CERT_KEY, JSON.stringify(updated))
    } catch {
      // Ignore storage errors
    }
  }

  const displayedCertificates = useMemo(
    () => [...portfolioData.certificates, ...customCerts],
    [customCerts]
  )

  const categories = ['All', 'AI & Computer Vision', 'Web & Games', 'ML & NLP']

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return portfolioData.projects
    return portfolioData.projects.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  const whatsappDigits = useMemo(() => phone.replace(/\D/g, ''), [phone])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioData.contact.email)
      setCopiedEmail(true)
      notify('Copied email to clipboard!')
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      notify(portfolioData.contact.email)
    }
  }

  const buildMessageText = () => {
    const sender = contactForm.name.trim() || 'A visitor'
    const replyTo = contactForm.senderContact.trim()
      ? `\nContact: ${contactForm.senderContact.trim()}`
      : ''
    return `Hi Yashwantha,\n\n${contactForm.message.trim()}${replyTo}\n\n— ${sender}`
  }

  const handleSendEmail = (e) => {
    e.preventDefault()
    if (!contactForm.message.trim()) {
      notify('Please write a message first.')
      return
    }
    const sub = encodeURIComponent(
      `Portfolio Message from ${contactForm.name.trim() || 'Visitor'}`
    )
    const body = encodeURIComponent(buildMessageText())
    window.location.href = `mailto:${portfolioData.contact.email}?subject=${sub}&body=${body}`
    notify('Opening your email app to send directly...')
  }

  const handleSendWhatsApp = () => {
    if (!whatsappDigits) {
      notify('WhatsApp mobile number is not configured yet.')
      return
    }
    if (!contactForm.message.trim()) {
      notify('Please write a short message first.')
      return
    }
    const text = encodeURIComponent(buildMessageText())
    window.open(`https://wa.me/${whatsappDigits}?text=${text}`, '_blank', 'noopener,noreferrer')
    notify('Opening WhatsApp chat with your message...')
  }

  const activePersona = portfolioData.personas[lens]

  return (
    <div onMouseMove={handleMouseMove}>
      <div className="bg-canvas" />
      <div
        className="cursor-glow"
        style={{
          background:
            lens === 'developer'
              ? `radial-gradient(620px circle at ${cursor.x}% ${cursor.y}%, rgba(16, 185, 129, 0.12), transparent 65%)`
              : `radial-gradient(620px circle at ${cursor.x}% ${cursor.y}%, rgba(245, 158, 11, 0.14), transparent 65%)`
        }}
      />

      {/* Sticky Glass Navbar */}
      <header className="topbar">
        <a href="#top" className="brand">
          <span className="brand-badge">{portfolioData.identity.monogram}</span>
          <span>{portfolioData.identity.name}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a href="#projects">Projects</a>
          <a href="#about">About & Stack</a>
          <a href="#journey">Journey</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-actions">
          {isOwner && (
            <button
              className="icon-pill"
              style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
              onClick={() => setCustomizerOpen(true)}
            >
              <Edit3 size={14} />
              <span>Edit Mode</span>
            </button>
          )}

          <button
            className="icon-pill"
            onClick={() => setTerminalOpen(true)}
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
        {/* Hero Section */}
        <section className="hero">
          <div>
            <div className="availability-pill">
              <span className="pulse-dot" />
              <span>{portfolioData.identity.availability}</span>
            </div>

            <h1 className="hero-title">
              Code for the <span className="gradient-text">Public</span>.
              <br />
              Stories behind the <span className="gradient-text">Lens</span>.
            </h1>

            <p className="hero-lead">{tagline}</p>

            {/* Dual Lens Switcher */}
            <div className="lens-switcher" role="tablist" aria-label="Persona Lens">
              <button
                className={`lens-btn ${lens === 'developer' ? 'active' : ''}`}
                onClick={() => setLens('developer')}
              >
                <Code2 size={16} />
                <span>Developer & Hacker</span>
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
                <span>Explore Websites & Builds</span>
              </a>
              <a
                href={portfolioData.contact.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Github size={17} />
                <span>GitHub</span>
              </a>
              <a
                href={portfolioData.contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <Linkedin size={17} />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          {/* Viewfinder Portrait Card */}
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
                  src={portfolioData.identity.avatar}
                  alt={`${portfolioData.identity.name} portrait`}
                />
                <span className="crop-corner crop-tl" />
                <span className="crop-corner crop-tr" />
                <span className="crop-corner crop-bl" />
                <span className="crop-corner crop-br" />
              </div>

              <div className="viewfinder-footer">
                <div>
                  <div className="vf-name">{portfolioData.identity.name}</div>
                  <div className="vf-sub">
                    CSE @ {portfolioData.identity.university}
                  </div>
                </div>
                <span className="vf-chip">@ {portfolioData.identity.community}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Ribbon */}
        <section className="stats-ribbon" aria-label="Highlights">
          {portfolioData.stats.map((stat) => (
            <div className="stat-card" key={stat.label}>
              <div className="stat-val">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
              <div className="stat-detail">{stat.detail}</div>
            </div>
          ))}
        </section>

        {/* Projects Section */}
        <section id="projects" className="section">
          <div className="section-header">
            <div>
              <span className="eyebrow">01 / Creative Websites & Builds</span>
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
                onClick={() => setSelectedProject(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setSelectedProject(project)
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

        {/* About & Skills */}
        <section id="about" className="section">
          <div className="section-header">
            <div>
              <span className="eyebrow">02 / Identity & Craft</span>
              <h2 className="section-title">About Me & Technical Stack</h2>
            </div>
          </div>

          <div className="bento-two">
            <div className="glass-panel">
              <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', marginBottom: 14 }}>
                Developer, Hacker &amp; Professional Video Editor
              </h3>
              <div className="bio-paragraphs">
                {portfolioData.identity.extendedBio.map((para, idx) => (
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
                  {portfolioData.identity.location}
                </span>
                <a
                  href={portfolioData.identity.communityUrl}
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
              {portfolioData.skills.map((group) => (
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
              <span className="eyebrow">03 / Education & Experience</span>
              <h2 className="section-title">Timeline & Community Impact</h2>
            </div>
          </div>

          <div className="timeline">
            {portfolioData.journey.map((item, idx) => (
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
              <h2 className="section-title">Certificates & Badges</h2>
              <p className="section-sub">
                Community credentials, open-source milestones, and verified LinkedIn achievements.
              </p>
            </div>
            {isOwner && (
              <button className="btn btn-secondary" onClick={() => setCustomizerOpen(true)}>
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

        {/* Contact Studio — Direct Email & WhatsApp */}
        <section id="contact" className="section">
          <div className="section-header">
            <div>
              <span className="eyebrow">05 / Direct Contact</span>
              <h2 className="section-title">Message Me Directly via Email or WhatsApp</h2>
              <p className="section-sub">
                Send a message directly to my personal email or WhatsApp mobile number for collaborations, hackathon builds, or Sturdydo media work.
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
                    <div className="contact-meta-val">{portfolioData.contact.email}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button className="icon-pill" onClick={copyEmail}>
                    {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                  <a
                    href={`mailto:${portfolioData.contact.email}`}
                    className="icon-pill primary"
                  >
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
                    <div className="contact-meta-label">WHATSAPP / MOBILE</div>
                    <div className="contact-meta-val">
                      {phone || 'WhatsApp mobile number pending setup'}
                    </div>
                  </div>
                </div>
                {whatsappDigits ? (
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
                ) : (
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-subtle)' }}>
                    Pending
                  </span>
                )}
              </div>

              <a
                href={portfolioData.contact.github}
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
                    <div className="contact-meta-val">{portfolioData.contact.githubHandle}</div>
                  </div>
                </div>
                <ExternalLink size={16} style={{ color: 'var(--text-muted)' }} />
              </a>

              <a
                href={portfolioData.contact.linkedin}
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
                    <div className="contact-meta-val">{portfolioData.contact.linkedinHandle}</div>
                  </div>
                </div>
                <ExternalLink size={16} style={{ color: 'var(--text-muted)' }} />
              </a>
            </div>

            <form className="glass-panel contact-form" onSubmit={handleSendEmail}>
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
                  onClick={handleSendWhatsApp}
                  className={`btn btn-whatsapp ${!whatsappDigits ? 'disabled' : ''}`}
                  style={{ justifyContent: 'center' }}
                  title={
                    whatsappDigits
                      ? 'Send this message directly on WhatsApp'
                      : 'WhatsApp number not added yet'
                  }
                >
                  <MessageCircle size={17} />
                  <span>Send via WhatsApp</span>
                </button>
              </div>
              {!whatsappDigits && (
                <p style={{ fontSize: '0.78rem', color: 'var(--text-subtle)' }}>
                  WhatsApp direct send activates once the owner mobile number is set. Email send is live now.
                </p>
              )}
            </form>
          </div>
        </section>

        <footer>
          <span>© 2026 {portfolioData.identity.name} • Bengaluru</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem' }}>
              Press Ctrl+K for terminal
            </span>
            <button
              className="owner-link"
              onClick={() => (isOwner ? setCustomizerOpen(true) : setOwnerLoginOpen(true))}
              title={isOwner ? 'Open Owner Editor' : 'Owner Sign In'}
            >
              <Lock size={13} />
              <span>{isOwner ? 'Owner Studio' : 'Owner'}</span>
            </button>
          </div>
        </footer>
      </main>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <TerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        data={{ ...portfolioData, identity: { ...portfolioData.identity, tagline } }}
        certificates={displayedCertificates}
        phone={phone}
        isOwner={isOwner}
        onOpenOwnerAuth={() => (isOwner ? setCustomizerOpen(true) : setOwnerLoginOpen(true))}
      />
      <OwnerLoginModal
        isOpen={ownerLoginOpen}
        onClose={() => setOwnerLoginOpen(false)}
        allowedEmail={portfolioData.owner.allowedEmail}
        expectedHash={portfolioData.owner.passcodeHash}
        onSuccess={handleOwnerLoginSuccess}
      />
      {isOwner && (
        <CustomizerModal
          isOpen={customizerOpen}
          onClose={() => setCustomizerOpen(false)}
          ownerEmail={ownerEmail}
          onLogout={handleOwnerLogout}
          phone={phone}
          onSavePhone={handleSavePhone}
          tagline={tagline}
          onSaveTagline={handleSaveTagline}
          certificates={displayedCertificates}
          onAddCertificate={handleAddCertificate}
          onDeleteCertificate={handleDeleteCertificate}
          onNotify={notify}
        />
      )}

      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}
