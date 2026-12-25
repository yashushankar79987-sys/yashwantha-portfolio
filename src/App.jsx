import React, { useState, useEffect, useMemo } from 'react'
import { portfolioData } from './data/portfolio'
import LaptopVersion from './components/LaptopVersion'
import MobileVersion from './components/MobileVersion'
import TerminalModal from './components/TerminalModal'
import ProjectModal from './components/ProjectModal'
import CustomizerModal from './components/CustomizerModal'
import OwnerLoginModal from './components/OwnerLoginModal'

const STORAGE_CERT_KEY = 'yashwantha_portfolio_certs_v2'
const STORAGE_TAGLINE_KEY = 'yashwantha_portfolio_tagline_v2'
const OWNER_SESSION_KEY = 'yashwantha_owner_session_v2'

function detectInitialVersion() {
  if (typeof window === 'undefined') return 'laptop'
  const params = new URLSearchParams(window.location.search)
  const mode = params.get('mode')
  if (mode === 'mobile' || mode === 'laptop') return mode
  return window.innerWidth < 768 ? 'mobile' : 'laptop'
}

export default function App() {
  const [theme, setTheme] = useState('obsidian')
  const [lens, setLens] = useState('developer')
  const [versionMode, setVersionMode] = useState(detectInitialVersion)
  const [hasManualVersion, setHasManualVersion] = useState(() => {
    if (typeof window === 'undefined') return false
    const mode = new URLSearchParams(window.location.search).get('mode')
    return mode === 'mobile' || mode === 'laptop'
  })

  const [activeCategory, setActiveCategory] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [ownerLoginOpen, setOwnerLoginOpen] = useState(false)
  const [customizerOpen, setCustomizerOpen] = useState(false)
  const [cursor, setCursor] = useState({ x: 50, y: 20 })
  const [toast, setToast] = useState('')

  const [ownerSession, setOwnerSession] = useState(() => {
    try {
      const raw = sessionStorage.getItem(OWNER_SESSION_KEY)
      return raw ? JSON.parse(raw) : { email: '', hash: '' }
    } catch {
      return { email: '', hash: '' }
    }
  })

  const isOwner = ownerSession.hash === portfolioData.owner.allowedEmailHash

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
    email: '',
    message: ''
  })
  const [formState, setFormState] = useState({
    status: 'idle', // 'idle' | 'submitting' | 'success' | 'error'
    errorMessage: ''
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    document.documentElement.setAttribute('data-lens', lens)
  }, [lens])

  useEffect(() => {
    const onResize = () => {
      if (!hasManualVersion) {
        setVersionMode(window.innerWidth < 768 ? 'mobile' : 'laptop')
      }
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [hasManualVersion])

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

  const handleSwitchVersion = (nextMode) => {
    setHasManualVersion(true)
    setVersionMode(nextMode)
    const url = new URL(window.location.href)
    url.searchParams.set('mode', nextMode)
    window.history.replaceState({}, '', url.toString())
    notify(`Switched to ${nextMode === 'mobile' ? 'Mobile App' : 'Laptop Studio'} version`)
  }

  const handleMouseMove = (e) => {
    const x = Math.round((e.clientX / window.innerWidth) * 100)
    const y = Math.round((e.clientY / window.innerHeight) * 100)
    setCursor({ x, y })
  }

  const handleOwnerLoginSuccess = (verifiedEmail, emailHash) => {
    const next = { email: verifiedEmail, hash: emailHash }
    setOwnerSession(next)
    try {
      sessionStorage.setItem(OWNER_SESSION_KEY, JSON.stringify(next))
    } catch {
      // Ignore storage restrictions
    }
    setOwnerLoginOpen(false)
    setCustomizerOpen(true)
    notify(`Owner mode unlocked for ${verifiedEmail}`)
  }

  const handleOwnerLogout = () => {
    setOwnerSession({ email: '', hash: '' })
    try {
      sessionStorage.removeItem(OWNER_SESSION_KEY)
    } catch {
      // Ignore storage restrictions
    }
    setCustomizerOpen(false)
    notify('Owner editing locked')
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

  const handleSubmitFormspree = async (e) => {
    e.preventDefault()
    if (!contactForm.name.trim() || !contactForm.email.trim() || !contactForm.message.trim()) {
      setFormState({ status: 'error', errorMessage: 'Please fill out your name, email, and message.' })
      return
    }

    setFormState({ status: 'submitting', errorMessage: '' })
    try {
      const response = await fetch(portfolioData.contact.formspreeEndpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: contactForm.name.trim(),
          email: contactForm.email.trim(),
          message: contactForm.message.trim()
        })
      })

      if (response.ok) {
        setFormState({ status: 'success', errorMessage: '' })
        setContactForm({ name: '', email: '', message: '' })
        notify('Message sent successfully!')
      } else {
        const result = await response.json().catch(() => null)
        const errMsg =
          result?.errors?.map((err) => err.message).join(', ') ||
          'Could not send message. Please try again.'
        setFormState({ status: 'error', errorMessage: errMsg })
      }
    } catch {
      setFormState({
        status: 'error',
        errorMessage: 'Network error while sending. Please check your connection and retry.'
      })
    }
  }

  const openOwnerAuth = () => (isOwner ? setCustomizerOpen(true) : setOwnerLoginOpen(true))

  const sharedProps = {
    data: portfolioData,
    theme,
    setTheme,
    lens,
    setLens,
    versionMode,
    onSwitchVersion: handleSwitchVersion,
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
    resetFormStatus: () => setFormState({ status: 'idle', errorMessage: '' }),
    onSubmitContact: handleSubmitFormspree,
    onSelectProject: setSelectedProject,
    onOpenTerminal: () => setTerminalOpen(true),
    onOpenOwnerAuth: openOwnerAuth,
    onOpenCustomizer: () => setCustomizerOpen(true)
  }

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

      {versionMode === 'mobile' ? (
        <MobileVersion {...sharedProps} />
      ) : (
        <LaptopVersion {...sharedProps} />
      )}

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <TerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        data={{ ...portfolioData, identity: { ...portfolioData.identity, tagline } }}
        certificates={displayedCertificates}
        isOwner={isOwner}
        onOpenOwnerAuth={openOwnerAuth}
      />
      <OwnerLoginModal
        isOpen={ownerLoginOpen}
        onClose={() => setOwnerLoginOpen(false)}
        allowedEmailHash={portfolioData.owner.allowedEmailHash}
        expectedHash={portfolioData.owner.passcodeHash}
        onSuccess={handleOwnerLoginSuccess}
      />
      {isOwner && (
        <CustomizerModal
          isOpen={customizerOpen}
          onClose={() => setCustomizerOpen(false)}
          ownerEmail={ownerSession.email}
          onLogout={handleOwnerLogout}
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
