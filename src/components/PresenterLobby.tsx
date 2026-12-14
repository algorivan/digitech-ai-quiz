import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import {
  Check,
  Copy,
  Layers,
  Pause,
  Play,
  RotateCcw,
  UserCheck,
  X,
} from 'lucide-react'
import { ACT2_AI_TYPES, CHAPTER_OVERVIEW, WEBINAR_META } from '../data/quizData'
import { DiagramSpotlight } from './DiagramSpotlight'

interface PresenterLobbyProps {
  onExitPresenter: () => void
}

function formatSeconds(totalSec: number): string {
  const clamped = Math.max(0, totalSec)
  const mins = Math.floor(clamped / 60)
  const secs = clamped % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export function PresenterLobby({ onExitPresenter }: PresenterLobbyProps) {
  const [durationSec, setDurationSec] = useState(15 * 60)
  const [remainingSec, setRemainingSec] = useState(15 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [qrDataUrl, setQrDataUrl] = useState<string>('')
  const [copiedLink, setCopiedLink] = useState(false)
  const [showQuickPeek, setShowQuickPeek] = useState(false)

  const participantUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://algorivan.github.io/digitech-ai-quiz/'

  useEffect(() => {
    let active = true
    QRCode.toDataURL(participantUrl, {
      width: 240,
      margin: 1,
      color: {
        dark: '#2B135B',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url)
      })
      .catch(() => {
        if (active) setQrDataUrl('')
      })
    return () => {
      active = false
    }
  }, [participantUrl])

  useEffect(() => {
    if (!isRunning) return
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          setIsRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [isRunning])

  const applyPreset = (minutes: number) => {
    const secs = minutes * 60
    setIsRunning(false)
    setDurationSec(secs)
    setRemainingSec(secs)
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(participantUrl)
      setCopiedLink(true)
      window.setTimeout(() => setCopiedLink(false), 2200)
    } catch {
      // Ignore if clipboard unavailable
    }
  }

  return (
    <div className="presenter-shell">
      <header className="presenter-header">
        <div>
          <strong style={{ color: 'var(--ink-heading)' }}>{WEBINAR_META.institution}</strong>
          {'  /  '}
          <span>{WEBINAR_META.eventType}</span>
          {'  ·  '}
          <span>{WEBINAR_META.date}</span>
        </div>
        <div>
          {WEBINAR_META.speaker} — {WEBINAR_META.speakerRole}
        </div>
      </header>

      <main className="presenter-grid">
        <section className="presenter-card" aria-labelledby="presenter-main-title">
          <div>
            <div
              className="slide-kicker"
              style={{
                marginBottom: '0.45rem',
                fontSize: '0.74rem',
                fontWeight: 900,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              <span>PRA-SESI 15 MENIT</span>
              <span>/</span>
              <span>SELF-PACED · AI AGENT &amp; AUTOMATION</span>
            </div>

            <h1 id="presenter-main-title" className="display-title">
              Peta AI Ekonomi &amp; Bisnis 2026
            </h1>
          </div>

          <DiagramSpotlight
            imageName="act3-automation-vs-agent.webp"
            alt="Diagram ilustrasi perbandingan AI Automation vs AI Agent di dunia ekonomi dan bisnis"
            badge="Visual · AI Automation vs AI Agent"
            caption="Scan QR di kanan → Jelajahi 5 babak diagram & kuis → Kirim skor ke Chat Zoom"
            compact
          />

          <div className="presenter-steps">
            <div className="presenter-step">
              <div className="presenter-step-num">01 · MASUK</div>
              <div className="presenter-step-title">Nama + Pilih 1 Divisi</div>
            </div>
            <div className="presenter-step">
              <div className="presenter-step-num">02 · JELAJAH</div>
              <div className="presenter-step-title">5 Diagram + 5 Kuis</div>
            </div>
            <div className="presenter-step">
              <div className="presenter-step-num">03 · BAGIKAN</div>
              <div className="presenter-step-title">Tempel Skor di Zoom</div>
            </div>
          </div>

          <div className="presenter-chapters" aria-label="Lima babak kuis">
            {CHAPTER_OVERVIEW.map((ch) => (
              <div key={ch.num} className="presenter-chapter-chip">
                <div className="presenter-chapter-num">
                  {ch.num} · {ch.duration}
                </div>
                <div className="presenter-chapter-name">{ch.title}</div>
              </div>
            ))}
          </div>
        </section>

        <aside className="presenter-card" aria-label="Timer dan QR Code Kuis">
          <div className="timer-panel">
            <div className="timer-label">
              {remainingSec === 0 ? 'WAKTU HABIS · MASUK PPT' : 'HITUNG MUNDUR PRA-SESI'}
            </div>
            <div className="timer-digits" id="presenter-timer-display">
              {formatSeconds(remainingSec)}
            </div>
            <div className="timer-controls">
              <button
                type="button"
                id="btn-timer-toggle"
                className="timer-btn is-primary"
                onClick={() => setIsRunning((r) => !r)}
              >
                {isRunning ? <Pause size={14} /> : <Play size={14} />}
                {isRunning ? 'Jeda' : 'Mulai'}
              </button>
              <button
                type="button"
                id="btn-timer-reset"
                className="timer-btn"
                onClick={() => {
                  setIsRunning(false)
                  setRemainingSec(durationSec)
                }}
              >
                <RotateCcw size={14} />
                Reset
              </button>
              <button type="button" className="timer-btn" onClick={() => applyPreset(10)}>
                10 mnt
              </button>
              <button type="button" className="timer-btn" onClick={() => applyPreset(15)}>
                15 mnt
              </button>
            </div>
          </div>

          <div className="qr-panel">
            <div style={{ fontSize: '0.86rem', fontWeight: 900, color: 'var(--ink-heading)' }}>
              Scan QR dari HP / Klik Link di Chat Zoom
            </div>
            <div className="qr-frame">
              {qrDataUrl ? (
                <img src={qrDataUrl} alt={`QR Code menuju ${participantUrl}`} />
              ) : (
                <div style={{ width: 184, height: 184, display: 'grid', placeItems: 'center', fontSize: '0.78rem' }}>
                  Memuat QR...
                </div>
              )}
            </div>
            <div className="qr-url">{participantUrl}</div>
            <button
              type="button"
              id="btn-copy-quiz-link"
              className="btn btn-secondary"
              style={{ width: '100%' }}
              onClick={handleCopyLink}
            >
              {copiedLink ? <Check size={15} /> : <Copy size={15} />}
              {copiedLink ? 'Tautan Disalin!' : 'Salin Tautan Kuis'}
            </button>
          </div>
        </aside>
      </main>

      <footer
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '0.75rem',
        }}
      >
        <button
          type="button"
          id="btn-open-quick-peek"
          className="btn btn-primary"
          onClick={() => setShowQuickPeek(true)}
        >
          <Layers size={16} />
          Rekap Visual 5 Jenis AI (Transisi PPT)
        </button>

        <button
          type="button"
          id="btn-exit-presenter"
          className="btn btn-secondary"
          onClick={onExitPresenter}
        >
          <UserCheck size={16} />
          Mode Peserta
        </button>
      </footer>

      {showQuickPeek && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-peek-title"
          onClick={() => setShowQuickPeek(false)}
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
                paddingBottom: '0.75rem',
                marginBottom: '1rem',
                borderBottom: '1px solid var(--border-hairline)',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 900,
                    color: 'var(--brand-primary)',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                  }}
                >
                  REKAP 60 DETIK MENUJU SLIDE 1 PPT
                </div>
                <h2 id="quick-peek-title" className="section-title" style={{ margin: '0.1rem 0 0' }}>
                  Peta 5 Mesin AI di Ekonomi &amp; Bisnis
                </h2>
              </div>
              <button
                type="button"
                id="btn-close-quick-peek"
                className="btn btn-ghost"
                onClick={() => setShowQuickPeek(false)}
                aria-label="Tutup ringkasan"
              >
                <X size={20} />
              </button>
            </div>

            <div className="cheatsheet-grid" style={{ margin: 0 }}>
              {ACT2_AI_TYPES.map((item) => (
                <div key={item.id} className="cheat-item">
                  <div className="cheat-title">{item.shortName}</div>
                  <div className="cheat-analogy">{item.analogy}</div>
                  <p className="cheat-when">{item.cheatWhen}</p>
                  <div className="tool-chip-list" style={{ marginTop: '0.5rem' }}>
                    {item.tools2026.slice(0, 3).map((t) => (
                      <span key={t} className="tool-chip" style={{ fontSize: '0.66rem' }}>
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
