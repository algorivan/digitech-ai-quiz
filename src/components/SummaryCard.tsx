import { useState } from 'react'
import {
  Check,
  CloudCheck,
  Copy,
  Database,
  Download,
  RefreshCw,
  RotateCcw,
} from 'lucide-react'
import {
  ACT2_AI_TYPES,
  buildZoomSummaryText,
  type DivisionInfo,
  getReadinessProfile,
  MAX_SCORE,
} from '../data/quizData'
import {
  downloadSubmissionJson,
  type QuizSubmissionPayload,
  type SubmissionResult,
} from '../services/submissionService'
import { DiagramSpotlight } from './DiagramSpotlight'

interface SummaryCardProps {
  participantName: string
  institution: string
  division: DivisionInfo
  score: number
  payload: QuizSubmissionPayload
  syncResult: SubmissionResult
  isSyncing: boolean
  onRetrySync: () => void
  onReviewSlides: () => void
  onResetAll: () => void
}

export function SummaryCard({
  participantName,
  institution,
  division,
  score,
  payload,
  syncResult,
  isSyncing,
  onRetrySync,
  onReviewSlides,
  onResetAll,
}: SummaryCardProps) {
  const [copied, setCopied] = useState(false)
  const profile = getReadinessProfile(score)
  const zoomText = buildZoomSummaryText({
    name: participantName,
    institution,
    divisionName: division.name,
    score,
    profileTitle: profile.title,
  })

  const handleCopyZoom = async () => {
    try {
      await navigator.clipboard.writeText(zoomText)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      const area = document.createElement('textarea')
      area.value = zoomText
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      document.body.removeChild(area)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    }
  }

  return (
    <section className="card-stage" aria-labelledby="summary-title">
      <div className="slide-header">
        <div className="slide-kicker">
          <span className="slide-kicker-num">SELESAI</span>
          <span>/</span>
          <span>Kartu Peta AI 2026</span>
        </div>
        <span className="slide-mode-tag is-quiz">Siap Masuk Sesi PPT</span>
      </div>

      <div className="summary-top-grid">
        <DiagramSpotlight
          imageName="hero-ecosystem.webp"
          alt="Lencana visual ekosistem AI bisnis 2026"
          badge="Misi Selesai"
          caption={`${participantName} · ${division.name}`}
        />

        <div className="summary-hero">
          <div>
            <div className="summary-profile-kicker">Profil Kesiapan AI</div>
            <h2 id="summary-title" className="summary-profile-name">
              {profile.title}
            </h2>
            <p className="summary-profile-desc">{profile.tagline}</p>
          </div>

          <div className="score-bar-card" aria-label={`Skor akhir ${score} dari ${MAX_SCORE}`}>
            <div>
              <div className="score-big">
                {score}/{MAX_SCORE}
              </div>
              <div className="score-caption">Skor Peta AI · Divisi {division.name}</div>
            </div>
            <span className="ppt-pill">Simpan → Slide 2 &amp; 13</span>
          </div>
        </div>
      </div>

      <div className="zoom-copy-box">
        <div className="zoom-copy-head">
          <span className="zoom-copy-title">Salin &amp; Kirim ke Chat Zoom</span>
          <button
            type="button"
            id="btn-copy-zoom-summary"
            className="btn btn-primary"
            style={{ padding: '0.5rem 0.95rem', fontSize: 'var(--text-xs)' }}
            onClick={handleCopyZoom}
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Tersalin!' : 'Salin untuk Chat Zoom'}
          </button>
        </div>
        <pre className="zoom-preview">{zoomText}</pre>
      </div>

      <div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.4rem',
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: '0.9rem',
              fontWeight: 900,
              color: 'var(--ink-heading)',
            }}
          >
            Cheat Sheet 5 Mesin AI (Siap Screenshot)
          </h3>
          <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--ink-muted)' }}>
            Fokus PPT nanti: {division.pptDocument}
          </span>
        </div>

        <div className="cheatsheet-grid">
          {ACT2_AI_TYPES.map((item) => (
            <div key={item.id} className="cheat-item">
              <div className="cheat-title">{item.shortName}</div>
              <div className="cheat-analogy">{item.analogy}</div>
              <p className="cheat-when">{item.cheatWhen}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="sync-strip" role="status" aria-live="polite">
        <span className="sync-status">
          {syncResult.status === 'synced' ? (
            <CloudCheck size={15} color="var(--success-ink)" />
          ) : (
            <Database size={15} color="var(--brand-primary)" />
          )}
          <span>{isSyncing ? 'Mengirim hasil ke database...' : syncResult.message}</span>
        </span>

        <div style={{ display: 'inline-flex', gap: '0.4rem', flexWrap: 'wrap' }}>
          {syncResult.status === 'error' && (
            <button
              type="button"
              id="btn-retry-sync"
              className="btn btn-secondary"
              style={{ padding: '0.32rem 0.65rem', fontSize: '0.72rem' }}
              onClick={onRetrySync}
              disabled={isSyncing}
            >
              <RefreshCw size={13} />
              Kirim Ulang
            </button>
          )}
          <button
            type="button"
            id="btn-download-json"
            className="btn btn-ghost"
            style={{ padding: '0.32rem 0.65rem', fontSize: '0.72rem' }}
            onClick={() => downloadSubmissionJson(payload)}
          >
            <Download size={13} />
            Unduh JSON
          </button>
        </div>
      </div>

      <div className="btn-row">
        <button type="button" id="btn-review-slides" className="btn btn-secondary" onClick={onReviewSlides}>
          Tinjau Diagram Materi
        </button>
        <button type="button" id="btn-reset-quiz" className="btn btn-ghost" onClick={onResetAll}>
          <RotateCcw size={15} />
          Ulangi Kuis
        </button>
      </div>
    </section>
  )
}
