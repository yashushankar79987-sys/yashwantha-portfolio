import React, { useState, useRef, useEffect } from 'react'
import { X } from 'lucide-react'

export default function TerminalModal({
  isOpen,
  onClose,
  data,
  certificates,
  phone,
  isOwner,
  onOpenOwnerAuth
}) {
  const [history, setHistory] = useState([
    {
      type: 'output',
      text: `YashwanthaOS v1.0 — Interactive Portfolio Shell\nType "help" to explore commands (whoami, projects, skills, sturdydo, certs, contact, clear).`
    }
  ])
  const [input, setInput] = useState('')
  const inputRef = useRef(null)
  const bodyRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 60)
    }
  }, [isOpen])

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [history])

  if (!isOpen) return null

  const runCommand = (raw) => {
    const cmd = raw.trim().toLowerCase()
    if (!cmd) return

    if (cmd === 'clear') {
      setHistory([])
      return
    }

    if (cmd === 'owner' || cmd === 'edit') {
      onClose()
      onOpenOwnerAuth()
      return
    }

    let response = ''
    if (cmd === 'help') {
      response = [
        'Available commands:',
        '  whoami     — Identity, university & bio',
        '  projects   — Featured GitHub builds',
        '  skills     — Technical & creative stack',
        '  sturdydo   — Community media & event work',
        '  certs      — Licenses & certifications',
        '  contact    — Email, WhatsApp, GitHub & LinkedIn',
        '  clear      — Clear terminal output'
      ].join('\n')
    } else if (cmd === 'whoami') {
      response = `${data.identity.name} — ${data.identity.rolePrimary} & ${data.identity.roleSecondary}\nUniversity: ${data.identity.university} (${data.identity.degree})\nLocation: ${data.identity.location}\nBio: "${data.identity.tagline}"`
    } else if (cmd === 'projects') {
      response = data.projects
        .map(
          (p, idx) =>
            `${idx + 1}. ${p.title} [${p.repoName}] (${p.visibility})\n   ${p.summary}\n   Stack: ${p.stack.join(', ')}\n   Repo: ${p.githubUrl}`
        )
        .join('\n\n')
    } else if (cmd === 'skills') {
      response = data.skills
        .map((s) => `[${s.group}]\n  • ${s.items.join(' | ')}`)
        .join('\n\n')
    } else if (cmd === 'sturdydo') {
      response = `Community: Sturdydo (${data.identity.communityUrl})\nRole: Video Editing, Photography & Event Media Coverage\nHighlights: Covering Bengaluru student tech events & hackathons such as Build Bengaluru 2.0.`
    } else if (cmd === 'certs') {
      response = certificates.map((c) => `• ${c.title} — ${c.issuer} (${c.date})`).join('\n')
    } else if (cmd === 'contact') {
      response = `Email:    ${data.contact.email}\nWhatsApp: ${phone || '(configure via owner mode)'}\nGitHub:   ${data.contact.github}\nLinkedIn: ${data.contact.linkedin}`
    } else {
      response = `Command not found: "${cmd}". Type "help" for available commands.`
    }

    setHistory((prev) => [
      ...prev,
      { type: 'cmd', text: `yashwantha@blr:~$ ${raw}` },
      { type: 'output', text: response }
    ])
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    runCommand(input)
    setInput('')
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="terminal-window" onClick={(e) => e.stopPropagation()}>
        <div className="terminal-bar">
          <div className="traffic-dots">
            <span style={{ background: '#ef4444' }} />
            <span style={{ background: '#f59e0b' }} />
            <span style={{ background: '#10b981' }} />
          </div>
          <span>
            yashwantha@bengaluru: ~/portfolio {isOwner ? '[OWNER]' : ''}
          </span>
          <button className="close-btn" onClick={onClose} aria-label="Close terminal">
            <X size={16} />
          </button>
        </div>

        <div className="terminal-body" ref={bodyRef}>
          {history.map((item, i) => (
            <div
              key={i}
              className="term-line"
              style={{ color: item.type === 'cmd' ? '#38bdf8' : '#d1d5db' }}
            >
              {item.text}
            </div>
          ))}
        </div>

        <form className="term-input-row" onSubmit={handleSubmit}>
          <span style={{ color: '#10b981' }}>$</span>
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command (try: projects, whoami, sturdydo, help)..."
          />
        </form>
      </div>
    </div>
  )
}
