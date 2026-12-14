import { ArrowRight, Check, Monitor } from 'lucide-react'
import {
  DIVISIONS,
  type DivisionId,
  ONBOARDING_DESCRIPTION,
  WEBINAR_META,
} from '../data/quizData'
import { DiagramSpotlight } from './DiagramSpotlight'

interface OnboardingCardProps {
  participantName: string
  institution: string
  selectedDivision: DivisionId | null
  onChangeName: (value: string) => void
  onChangeInstitution: (value: string) => void
  onSelectDivision: (division: DivisionId) => void
  onStart: () => void
  onOpenPresenter: () => void
}

export function OnboardingCard({
  participantName,
  institution,
  selectedDivision,
  onChangeName,
  onChangeInstitution,
  onSelectDivision,
  onStart,
  onOpenPresenter,
}: OnboardingCardProps) {
  const canStart = participantName.trim().length >= 2 && selectedDivision !== null

  return (
    <section className="card-stage" aria-labelledby="onboarding-title">
      <div className="slide-header">
        <div className="slide-kicker">
          <span className="slide-kicker-num">00</span>
          <span>/</span>
          <span>{WEBINAR_META.institution} · {WEBINAR_META.eventType}</span>
        </div>
        <span className="slide-mode-tag">Pra-Sesi 15 Menit</span>
      </div>

      <div className="onboarding-hero-split">
        <div>
          <h1 id="onboarding-title" className="display-title">
            Peta AI Ekonomi &amp; Bisnis 2026
          </h1>

          <p className="lead-description">{ONBOARDING_DESCRIPTION}</p>

          <ul className="highlight-list" style={{ marginTop: '0.65rem' }}>
            <li>
              <span className="highlight-dot" />
              <span>Bandingkan Chatbot, AI Automation &amp; AI Agent lewat diagram visual.</span>
            </li>
            <li>
              <span className="highlight-dot" />
              <span>5 babak interaktif (~12 mnt) · Self-paced tanpa login.</span>
            </li>
            <li>
              <span className="highlight-dot" />
              <span>Menyambung langsung ke studi kasus sesi PPT utama.</span>
            </li>
          </ul>

          <div className="hero-speaker-strip">
            <span className="hero-speaker-name">{WEBINAR_META.speaker}</span>
            <span className="hero-speaker-meta">· {WEBINAR_META.date}</span>
          </div>
        </div>

        <DiagramSpotlight
          imageName="hero-ecosystem.webp"
          alt="Ilustrasi ekosistem AI bisnis 2026 menghubungkan grafik keuangan, faktur, agen AI, dan verifikasi manusia"
          badge="Ekosistem AI Bisnis 2026"
          caption="6 Divisi · 5 Mesin AI · 1 Peta Keputusan Bisnis"
        />
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (canStart) onStart()
        }}
      >
        <div className="form-grid">
          <div className="field">
            <label htmlFor="input-participant-name">
              Nama Panggilan <span style={{ color: 'var(--brand-primary)' }}>*</span>
            </label>
            <input
              id="input-participant-name"
              type="text"
              className="text-input"
              placeholder="Contoh: Nadia, Raka..."
              value={participantName}
              onChange={(e) => onChangeName(e.target.value)}
              maxLength={60}
              required
              autoComplete="given-name"
            />
          </div>

          <div className="field">
            <label htmlFor="input-institution">
              Jurusan / Kampus <span className="field-hint">(Opsional)</span>
            </label>
            <input
              id="input-institution"
              type="text"
              className="text-input"
              placeholder="Contoh: Manajemen — Digitech"
              value={institution}
              onChange={(e) => onChangeInstitution(e.target.value)}
              maxLength={80}
            />
          </div>
        </div>

        <div role="group" aria-labelledby="division-group-label">
          <span id="division-group-label" className="division-label">
            Pilih 1 Divisi Incaran{' '}
            <span className="field-hint">(dipakai di Babak 05 &amp; Slide 13 PPT)</span>
          </span>

          <div className="division-grid">
            {DIVISIONS.map((div) => {
              const selected = selectedDivision === div.id
              return (
                <button
                  key={div.id}
                  id={`division-option-${div.id}`}
                  type="button"
                  className={`division-card ${selected ? 'is-selected' : ''}`}
                  onClick={() => onSelectDivision(div.id)}
                  aria-pressed={selected}
                >
                  <div className="division-card-title">
                    <span>{div.name}</span>
                    {selected && <Check size={15} color="var(--brand-primary)" strokeWidth={3} />}
                  </div>
                  <div className="division-card-desc">{div.tagline}</div>
                </button>
              )
            })}
          </div>
        </div>

        <div className="btn-row">
          <button
            type="button"
            id="btn-open-presenter-onboarding"
            className="btn btn-ghost"
            onClick={onOpenPresenter}
          >
            <Monitor size={15} />
            Mode Layar Zoom
          </button>

          <button
            id="btn-start-mission"
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={!canStart}
          >
            Mulai Babak 01
            <ArrowRight size={17} />
          </button>
        </div>
      </form>
    </section>
  )
}
