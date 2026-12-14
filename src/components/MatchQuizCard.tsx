import { useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle } from 'lucide-react'
import {
  ACT2_AI_TYPES,
  ACT2_MATCH_OPTIONS,
  ACT2_MATCH_SCENARIOS,
  ACT2_QUIZ_DESCRIPTION,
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
          <span>Kuis 3 Studi Kasus Bisnis</span>
        </div>
        <span className="slide-mode-tag is-quiz">
          <HelpCircle size={12} /> {answeredCount}/{totalScenarios} Terjawab
        </span>
      </div>

      <h2 id="match-quiz-title" className="section-title">
        Pilih Mesin AI yang Tepat untuk 3 Kasus Bisnis (+3 Poin)
      </h2>

      <p className="slide-description">{ACT2_QUIZ_DESCRIPTION}</p>

      <DiagramSpotlight
        imageName="act2-five-types.webp"
        alt="Diagram peta 5 jenis AI bisnis untuk referensi pencocokan kasus"
        badge="Peta Referensi 5 Mesin AI"
        caption="Setiap jawaban yang Anda pilih langsung menyorot pulau mesin AI yang tepat pada diagram"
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
                    Soal {idx + 1} dari {totalScenarios} · {scenario.sector}
                  </span>
                  <span className="match-metric">{scenario.metricBadge}</span>
                </span>
                {isAnswered && (
                  <span className={`match-status ${isCorrect ? 'is-correct' : 'is-wrong'}`}>
                    {isCorrect ? '✓ Jawaban Tepat (+1)' : '• Lihat Pembahasan'}
                  </span>
                )}
              </div>

              <h3 className="match-case-title">{scenario.title}</h3>
              <p className="match-case-desc">{scenario.description}</p>
              <p className="match-prompt">{scenario.prompt}</p>

              <div className="choices-heading is-compact">Pilihan Jawaban:</div>

              <div
                className="options-list"
                role="radiogroup"
                aria-label={`Pilihan jawaban untuk soal ${idx + 1}: ${scenario.title}`}
              >
                {ACT2_MATCH_OPTIONS.map((opt) => {
                  const isSelected = chosen === opt.id
                  let stateClass = ''
                  if (isAnswered) {
                    if (opt.id === scenario.correctTypeId) {
                      stateClass = 'is-correct'
                    } else if (isSelected) {
                      stateClass = 'is-wrong'
                    } else {
                      stateClass = 'is-muted'
                    }
                  }
                  return (
                    <button
                      key={opt.id}
                      id={`match-${scenario.id}-${opt.id}`}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      disabled={isAnswered}
                      className={`option-btn ${stateClass}`}
                      onClick={() => handleChoose(scenario.id, opt.id)}
                    >
                      <span className="option-letter">{opt.letter}</span>
                      <span className="option-text-stack">
                        <span className="option-title">{opt.label}</span>
                        <span className="option-subtext">{opt.description}</span>
                      </span>
                    </button>
                  )
                })}
              </div>

              {isAnswered && (
                <div className={`match-explain-box ${isCorrect ? 'is-correct' : 'is-caution'}`}>
                  <strong>Pembahasan: </strong>
                  {scenario.shortReason}
                </div>
              )}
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
          Lanjut ke Babak 03
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  )
}
