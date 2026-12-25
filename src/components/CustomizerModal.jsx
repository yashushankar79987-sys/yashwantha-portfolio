import React, { useState, useEffect } from 'react'
import { Plus, Trash2, X, Copy, LogOut, Download } from 'lucide-react'

export default function CustomizerModal({
  isOpen,
  onClose,
  ownerEmail,
  onLogout,
  phone,
  onSavePhone,
  tagline,
  onSaveTagline,
  certificates,
  onAddCertificate,
  onDeleteCertificate,
  onNotify
}) {
  const [phoneInput, setPhoneInput] = useState(phone || '')
  const [taglineInput, setTaglineInput] = useState(tagline || '')
  const [title, setTitle] = useState('')
  const [issuer, setIssuer] = useState('')
  const [date, setDate] = useState('')
  const [credentialUrl, setCredentialUrl] = useState('')
  const [note, setNote] = useState('')

  useEffect(() => {
    setPhoneInput(phone || '')
    setTaglineInput(tagline || '')
  }, [phone, tagline, isOpen])

  if (!isOpen) return null

  const handleSaveDetails = (e) => {
    e.preventDefault()
    onSavePhone(phoneInput.trim())
    onSaveTagline(taglineInput.trim())
    onNotify('Owner updates saved to live portfolio!')
  }

  const handleAddCert = (e) => {
    e.preventDefault()
    if (!title.trim() || !issuer.trim()) return
    onAddCertificate({
      id: `cert-${Date.now()}`,
      title: title.trim(),
      issuer: issuer.trim(),
      date: date.trim() || '2026',
      credentialUrl: credentialUrl.trim() || 'https://www.linkedin.com/in/yashwantha-b-u-5a740942b',
      note: note.trim() || 'Verified credential',
      isCustom: true
    })
    setTitle('')
    setIssuer('')
    setDate('')
    setCredentialUrl('')
    setNote('')
    onNotify('Certificate added!')
  }

  const buildConfigExport = () =>
    JSON.stringify(
      {
        phone: phoneInput.trim(),
        tagline: taglineInput.trim(),
        customCertificates: certificates.filter((c) => c.isCustom)
      },
      null,
      2
    )

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(buildConfigExport())
      onNotify('Copied owner config JSON! Paste into src/data/portfolio.js to make permanent.')
    } catch {
      onNotify('Could not copy automatically.')
    }
  }

  const handleDownloadJson = () => {
    const blob = new Blob([buildConfigExport()], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'portfolio-owner-updates.json'
    a.click()
    URL.revokeObjectURL(url)
    onNotify('Downloaded portfolio-owner-updates.json')
  }

  const customCerts = certificates.filter((c) => c.isCustom)

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span className="eyebrow">Owner Studio • {ownerEmail}</span>
            <h2 className="section-title" style={{ marginBottom: 4 }}>
              Edit Portfolio Details
            </h2>
            <p className="section-sub" style={{ fontSize: '0.88rem' }}>
              Visible only to you. Update your WhatsApp/mobile number, hero bio, and LinkedIn or GitHub certificates.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button className="icon-pill" onClick={onLogout} title="Sign out of owner edit mode">
              <LogOut size={14} />
              <span>Lock</span>
            </button>
            <button className="close-btn" onClick={onClose} aria-label="Close studio editor">
              <X size={18} />
            </button>
          </div>
        </div>

        <form onSubmit={handleSaveDetails} className="glass-panel" style={{ padding: 18, marginBottom: 20, display: 'grid', gap: 12 }}>
          <div className="field">
            <label>WhatsApp / Mobile Number (with country code, e.g. +91 98XXXXXXXX)</label>
            <input
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder="+91 98XXXXXXXX"
            />
          </div>
          <div className="field">
            <label>Hero Tagline / Bio</label>
            <textarea
              rows={2}
              value={taglineInput}
              onChange={(e) => setTaglineInput(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button type="submit" className="btn btn-primary" style={{ padding: '10px 18px' }}>
              Save Phone & Bio
            </button>
          </div>
        </form>

        <form onSubmit={handleAddCert} className="glass-panel" style={{ padding: 18, marginBottom: 20 }}>
          <h4 style={{ fontFamily: 'var(--font-display)', marginBottom: 12 }}>
            Add Certificate (LinkedIn / GitHub / Course)
          </h4>
          <div style={{ display: 'grid', gap: 10 }}>
            <div className="field">
              <label>Certificate Title *</label>
              <input
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Python for Data Science / Hackathon Winner"
              />
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div className="field">
                <label>Issuing Organization *</label>
                <input
                  required
                  value={issuer}
                  onChange={(e) => setIssuer(e.target.value)}
                  placeholder="e.g. Coursera / NPTEL / Google"
                />
              </div>
              <div className="field">
                <label>Issued Date</label>
                <input
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="e.g. Dec 2026"
                />
              </div>
            </div>
            <div className="field">
              <label>Credential URL (optional)</label>
              <input
                value={credentialUrl}
                onChange={(e) => setCredentialUrl(e.target.value)}
                placeholder="https://..."
              />
            </div>
            <div className="field">
              <label>Short Note (optional)</label>
              <input
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Skills covered or project highlight"
              />
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginTop: 4 }}>
              <button type="submit" className="btn btn-primary">
                <Plus size={16} />
                <span>Add Certificate</span>
              </button>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="btn btn-secondary" onClick={handleCopyJson}>
                  <Copy size={15} />
                  <span>Copy JSON</span>
                </button>
                <button type="button" className="btn btn-secondary" onClick={handleDownloadJson}>
                  <Download size={15} />
                  <span>Export</span>
                </button>
              </div>
            </div>
          </div>
        </form>

        {customCerts.length > 0 && (
          <div style={{ display: 'grid', gap: 8 }}>
            <span className="eyebrow">Custom Added Certificates ({customCerts.length})</span>
            {customCerts.map((cert) => (
              <div
                key={cert.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px 14px',
                  borderRadius: 12,
                  border: '1px solid var(--border)'
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.92rem' }}>{cert.title}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {cert.issuer} • {cert.date}
                  </div>
                </div>
                <button
                  className="close-btn"
                  onClick={() => onDeleteCertificate(cert.id)}
                  aria-label="Remove certificate"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
