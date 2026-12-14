import { useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react'
import {
  ACT2_AI_TYPES,
  ACT2_MATCH_OPTIONS,
  ACT2_MATCH_SCENARIOS,
  type AiTypeItem,
} from '../data/quizData'
import { DiagramSpotlight } from './DiagramSpotlight'

interface MatchQuizCardProps {
  answers: Record<string, AiTypeItem['id']>
  onSelectMatch: (scenarioId: string, chosenType: AiTypeItem['id']) => void
  onBack: () => void
  onNext: () => void
}

export function MatchQuizCard({
  answers,
  onSelectMatch,
  onBack,
  onNext,
}: MatchQuizCardProps) {
  const [highlightedAiId, setHighlightedAiId] = useState<AiTypeItem['id']>('automation')

  const totalScenarios = ACT2_MATCH_SCENARIOS.length
  const answeredCount = ACT2_MATCH_SCENARIOS.filter((s) => Boolean(answers[s.id])).length
  const allAnswered = answeredCount === totalScenarios
  const correctCount = ACT2_MATCH_SCENARIOS.filter(
    (s) => answers[s.id] === s.correctTypeId,
  ).length

  const handleChoose = (scenarioId: string, chosenType: AiTypeItem['id']) => {
    onSelectMatch(scenarioId, chosenType)
    const target = ACT2_MATCH_SCENARIOS.find((s) => s.id === scenarioId)
    if (target) {
      setHighlightedAiId(target.correctTypeId)
    }
  }

  return (
    <section className="card-stage" aria-labelledby="match-quiz-title">
      <div className="slide-header">
        <div className="slide-kicker">
          <span className="slide-kicker-num">02</span>
          <span>/</span>
          <span>Match 3 Kasus Bisnis</span>
        </div>
        <span className="slide-mode-tag is-quiz">
          <HelpCircle size={12} /> {answeredCount}/{totalScenarios} Selesai
        </span>
      </div>

      <h2 id="match-quiz-title" className="section-title">
        Pasangkan Tiap Kasus ke Mesin AI yang Tepat (+3 Poin)
      </h2>

      <DiagramSpotlight
        imageName="act2-five-types.webp"
        alt="Diagram peta 5 jenis AI bisnis untuk referensi pencocokan kasus"
        badge="Peta Referensi 5 Mesin AI"
        caption="Setiap pilihan Anda langsung menyorot pulau mesin AI yang tepat pada diagram"
        hotspots={ACT2_AI_TYPES.map((t) => ({
          id: t.id,
          label: t.shortName,
          xPct: t.xPct,
          yPct: t.yPct,
        }))}
        activeHotspotId={highlightedAiId}
        compact
      />

      <div className="match-list">
        {ACT2_MATCH_SCENARIOS.map((scenario, idx) => {
          const chosen = answers[scenario.id]
          const isAnswered = Boolean(chosen)
          const isCorrect = chosen === scenario.correctTypeId

          return (
            <div key={scenario.id} className="match-item">
              <div className="match-item-head">
                <span className="match-sector-wrap">
                  <span className="match-sector">
                    0{idx + 1} · {scenario.sector}
                  </span>
                  <span className="match-metric">{scenario.metricBadge}</span>
                </span>
                {isAnswered && (
                  <span className={`match-status ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
                    {isCorrect ? '✓ Tepat (+1)' : '• Cek alasan'}
                  </span>
                )}
              </div>

              <p className="match-prompt">{scenario.prompt}</p>

              <div className="match-choices" role="group" aria-label={`Pilihan untuk ${scenario.sector}`}>
                {ACT2_MATCH_OPTIONS.map((opt) => {
                  let chipClass = ''
                  if (isAnswered) {
                    if (opt.id === scenario.correctTypeId) {
                      chipClass = 'is-correct'
                    } else if (chosen === opt.id) {
                      chipClass = 'is-wrong'
                    }
                  }
                  return (
                    <button
                      key={opt.id}
                      id={`match-${scenario.id}-${opt.id}`}
                      type="button"
                      disabled={isAnswered}
                      className={`match-chip ${chipClass}`}
                      onClick={() => handleChoose(scenario.id, opt.id)}
                    >
                      {opt.label}
                    </button>
                  )
                })}
              </div>

              {isAnswered && <p className="match-explain">{scenario.shortReason}</p>}
            </div>
          )
        })}
      </div>

      {allAnswered && (
        <div
          className={`feedback-panel ${correctCount >= 2 ? 'is-correct' : 'is-caution'}`}
          role="status"
          aria-live="polite"
        >
          <div className="feedback-head">
            <span className="feedback-title">
              <CheckCircle2 size={17} />
              Skor Babak 02: {correctCount}/{totalScenarios} Kasus Tepat
            </span>
            <span className="ppt-pill">Predictive · Automation · Agent</span>
          </div>
        </div>
      )}

      <div className="btn-row">
        <button type="button" id="btn-back-match" className="btn btn-secondary" onClick={onBack}>
          <ArrowLeft size={16} />
          Peta 5 AI
        </button>
        <button
          type="button"
          id="btn-next-match"
          className="btn btn-primary"
          disabled={!allAnswered}
          onClick={onNext}
        >
          Babak 03
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  )
}
