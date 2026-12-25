import React, { useState } from 'react'
import { Lock, ShieldAlert, X } from 'lucide-react'

async function sha256Hex(value) {
  const bytes = new TextEncoder().encode(value)
  const digest = await window.crypto.subtle.digest('SHA-256', bytes)
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
}

export default function OwnerLoginModal({
  isOpen,
  onClose,
  allowedEmailHash,
  expectedHash,
  onSuccess
}) {
  const [email, setEmail] = useState('')
  const [passcode, setPasscode] = useState('')
  const [error, setError] = useState('')
  const [checking, setChecking] = useState(false)

  if (!isOpen) return null

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const normalizedEmail = email.trim().toLowerCase()

    setChecking(true)
    try {
      const [emailHash, passcodeHash] = await Promise.all([
        sha256Hex(normalizedEmail),
        sha256Hex(passcode)
      ])

      if (emailHash !== allowedEmailHash) {
        setError('Access denied: Only the portfolio owner email ID can enable editing.')
        setChecking(false)
        return
      }

      if (passcodeHash !== expectedHash) {
        setError('Invalid owner passcode. Editing remains locked.')
        setChecking(false)
        return
      }

      setEmail('')
      setPasscode('')
      setError('')
      onSuccess(normalizedEmail, emailHash)
    } catch {
      setError('Browser cryptography unavailable in this context.')
    } finally {
      setChecking(false)
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" style={{ width: 'min(460px, 100%)' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span className="eyebrow">Owner Authentication</span>
            <h2 className="section-title" style={{ fontSize: '1.5rem', marginBottom: 4 }}>
              Unlock Portfolio Editor
            </h2>
            <p className="section-sub" style={{ fontSize: '0.86rem' }}>
              Editing is restricted strictly to the portfolio owner&apos;s personal email ID.
            </p>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close owner login">
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="field">
            <label htmlFor="owner-email">Personal Email ID</label>
            <input
              id="owner-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your personal email ID"
            />
          </div>

          <div className="field">
            <label htmlFor="owner-passcode">Owner Passcode</label>
            <input
              id="owner-passcode"
              type="password"
              required
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter owner passcode"
            />
          </div>

          {error && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 12px',
                borderRadius: 10,
                background: 'rgba(239, 68, 68, 0.12)',
                border: '1px solid rgba(239, 68, 68, 0.35)',
                color: '#fca5a5',
                fontSize: '0.84rem'
              }}
            >
              <ShieldAlert size={16} style={{ flexShrink: 0 }} />
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className="btn btn-primary" disabled={checking} style={{ justifyContent: 'center' }}>
            <Lock size={16} />
            <span>{checking ? 'Verifying...' : 'Verify & Unlock Editor'}</span>
          </button>
        </form>
      </div>
    </div>
  )
}
