import React from 'react'
import { ExternalLink, Github, Lock, CheckCircle2, X } from 'lucide-react'

export default function ProjectModal({ project, onClose }) {
  if (!project) return null

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <div>
            <span className="eyebrow" style={{ color: project.accent }}>
              {project.category} • {project.year}
            </span>
            <h2 className="section-title" style={{ marginBottom: 4 }}>
              {project.title}
            </h2>
            <p className="project-repo" style={{ marginBottom: 0 }}>
              github.com/yashushankar79987-sys/{project.repoName} • {project.visibility}
            </p>
          </div>
          <button className="close-btn" onClick={onClose} aria-label="Close project details">
            <X size={18} />
          </button>
        </div>

        <p style={{ color: 'var(--text-muted)', marginBottom: 20, fontSize: '0.98rem' }}>
          {project.description}
        </p>

        <div style={{ marginBottom: 20 }}>
          <h4
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: 'var(--accent)',
              marginBottom: 10,
              textTransform: 'uppercase'
            }}
          >
            Engineering Highlights
          </h4>
          <div style={{ display: 'grid', gap: 8 }}>
            {project.highlights.map((item, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 9,
                  color: 'var(--text-muted)',
                  fontSize: '0.92rem'
                }}
              >
                <CheckCircle2 size={16} style={{ color: project.accent, marginTop: 3, flexShrink: 0 }} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginBottom: 24 }}>
          <h4
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '0.78rem',
              color: 'var(--text-subtle)',
              marginBottom: 10,
              textTransform: 'uppercase'
            }}
          >
            Tech Stack
          </h4>
          <div className="tag-row" style={{ marginBottom: 0 }}>
            {project.stack.map((tech) => (
              <span key={tech} className="tech-tag">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {project.liveNote}
          </span>
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            {project.visibility === 'Private Repo' ? <Lock size={16} /> : <Github size={16} />}
            <span>Open on GitHub</span>
            <ExternalLink size={15} />
          </a>
        </div>
      </div>
    </div>
  )
}
