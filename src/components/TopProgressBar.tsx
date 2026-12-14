interface TopProgressBarProps {
  currentStepIndex: number
  totalSteps: number
  highestStepIndex: number
  stepLabels: string[]
  score: number
  maxScore: number
  onJumpToStep: (index: number) => void
  onOpenPresenter: () => void
}

export function TopProgressBar({
  currentStepIndex,
  totalSteps,
  highestStepIndex,
  stepLabels,
  score,
  maxScore,
  onJumpToStep,
  onOpenPresenter,
}: TopProgressBarProps) {
  const progressPct = Math.round((currentStepIndex / (totalSteps - 1)) * 100)

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="topbar-meta">
          <div className="topbar-brand">
            <span>DIGITECH 2026</span>
            <span className="topbar-brand-slash">/</span>
            <span>PETA AI BISNIS</span>
          </div>

          <div className="topbar-right">
            {currentStepIndex > 0 && (
              <span className="topbar-score" aria-label={`Skor saat ini ${score} dari ${maxScore}`}>
                Skor {score}/{maxScore}
              </span>
            )}
            <span>
              {currentStepIndex + 1}/{totalSteps}
            </span>
            <button
              type="button"
              id="btn-switch-presenter-top"
              className="btn-ghost"
              style={{
                padding: '0.2rem 0.5rem',
                fontSize: '0.7rem',
                fontWeight: 800,
                borderRadius: '6px',
                border: '1px solid var(--border-hairline)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
              onClick={onOpenPresenter}
              title="Buka tampilan layar tunggu Zoom untuk pembicara"
            >
              Mode Presenter
            </button>
          </div>
        </div>

        <div
          className="progress-track"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Progres kuis pra-sesi"
        >
          <div className="progress-fill" style={{ width: `${progressPct}%` }} />
        </div>

        <nav className="step-dots" aria-label="Navigasi babak">
          {stepLabels.map((label, idx) => {
            const isActive = idx === currentStepIndex
            const isAccessible = idx <= highestStepIndex
            return (
              <button
                key={label}
                type="button"
                className={`step-pill ${isActive ? 'is-active' : ''} ${idx < currentStepIndex ? 'is-done' : ''}`}
                disabled={!isAccessible}
                onClick={() => onJumpToStep(idx)}
                aria-current={isActive ? 'step' : undefined}
              >
                {label}
              </button>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
