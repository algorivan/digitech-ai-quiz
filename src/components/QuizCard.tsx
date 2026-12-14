import { ArrowLeft, ArrowRight, CheckCircle2, HelpCircle, Lightbulb } from 'lucide-react'
import type { SingleChoiceQuestion } from '../data/quizData'
import { DiagramSpotlight } from './DiagramSpotlight'

interface QuizCardProps {
  question: SingleChoiceQuestion
  selectedOptionId: string | null
  nextButtonLabel: string
  onSelect: (optionId: string, isCorrect: boolean) => void
  onBack: () => void
  onNext: () => void
}

export function QuizCard({
  question,
  selectedOptionId,
  nextButtonLabel,
  onSelect,
  onBack,
  onNext,
}: QuizCardProps) {
  const hasAnswered = selectedOptionId !== null
  const chosenOption = question.options.find((opt) => opt.id === selectedOptionId)
  const isCorrect = chosenOption?.isCorrect ?? false

  return (
    <section className="card-stage" aria-labelledby={`quiz-title-${question.id}`}>
      <div className="slide-header">
        <div className="slide-kicker">
          <span>{question.kicker}</span>
        </div>
        <span className="slide-mode-tag is-quiz">
          <HelpCircle size={12} /> Kuis Studi Kasus
        </span>
      </div>

      <h2 id={`quiz-title-${question.id}`} className="section-title">
        {question.title}
      </h2>

      <DiagramSpotlight
        imageName={question.diagramImage}
        alt={`Diagram ilustrasi untuk ${question.title}`}
        badge={question.kicker}
        caption={question.diagramCaption}
        compact
      />

      <div className="stat-chip-grid" aria-label="Fakta kunci kasus">
        {question.statChips.map((chip) => (
          <div key={chip.label} className={`stat-chip tone-${chip.tone ?? 'default'}`}>
            <div className="stat-chip-label">{chip.label}</div>
            <div className="stat-chip-value">{chip.value}</div>
          </div>
        ))}
      </div>

      {question.receiptLines && (
        <div className="receipt-card" aria-label="Ringkasan hitungan AI Agent">
          {question.receiptLines.map((line) => (
            <div key={line.label} className={`receipt-row tone-${line.tone ?? 'default'}`}>
              <span>{line.label}</span>
              <span className="receipt-amount">{line.amount}</span>
            </div>
          ))}
        </div>
      )}

      <div className="question-box">
        <div className="question-box-label">Deskripsi Kasus &amp; Pertanyaan</div>
        <p className="question-narrative">{question.description}</p>
        <p className="question-prompt">{question.question}</p>
      </div>

      <div className="choices-heading">Pilihan Jawaban (pilih satu jawaban paling tepat):</div>

      <div className="options-list" role="radiogroup" aria-label={question.question}>
        {question.options.map((opt) => {
          const isSelected = selectedOptionId === opt.id
          let stateClass = ''
          if (hasAnswered) {
            if (opt.isCorrect) {
              stateClass = 'is-correct'
            } else if (isSelected && !opt.isCorrect) {
              stateClass = 'is-wrong'
            } else {
              stateClass = 'is-muted'
            }
          }

          return (
            <button
              key={opt.id}
              id={`quiz-${question.id}-opt-${opt.id}`}
              type="button"
              role="radio"
              aria-checked={isSelected}
              disabled={hasAnswered}
              className={`option-btn ${stateClass}`}
              onClick={() => onSelect(opt.id, opt.isCorrect)}
            >
              <span className="option-letter">{opt.label}</span>
              <span className="option-text">{opt.text}</span>
            </button>
          )
        })}
      </div>

      {hasAnswered && (
        <div
          className={`feedback-panel ${isCorrect ? 'is-correct' : 'is-caution'}`}
          role="status"
          aria-live="polite"
        >
          <div className="feedback-head">
            <span className="feedback-title">
              {isCorrect ? <CheckCircle2 size={17} /> : <Lightbulb size={17} />}
              {isCorrect ? question.correctTitle : question.wrongTitle}
            </span>
            <span className="ppt-pill">{question.pptSlideTag}</span>
          </div>

          <ul className="highlight-list">
            {question.takeaways.map((item) => (
              <li key={item}>
                <span className="highlight-dot" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="btn-row">
        <button type="button" id={`btn-back-${question.id}`} className="btn btn-secondary" onClick={onBack}>
          <ArrowLeft size={16} />
          Lihat Slide
        </button>
        <button
          type="button"
          id={`btn-next-${question.id}`}
          className="btn btn-primary"
          disabled={!hasAnswered}
          onClick={onNext}
        >
          {nextButtonLabel}
          <ArrowRight size={16} />
        </button>
      </div>
    </section>
  )
}
