import { useEffect, useMemo, useRef, useState } from 'react'
import {
  ACT1_QUIZ,
  ACT2_MATCH_SCENARIOS,
  ACT3_QUIZ,
  ACT4_QUIZ,
  type AiTypeItem,
  DIVISIONS,
  type DivisionId,
  getReadinessProfile,
  MAX_SCORE,
} from './data/quizData'
import { TopProgressBar } from './components/TopProgressBar'
import { OnboardingCard } from './components/OnboardingCard'
import { SlideCard } from './components/SlideCard'
import { QuizCard } from './components/QuizCard'
import { MatchQuizCard } from './components/MatchQuizCard'
import { SummaryCard } from './components/SummaryCard'
import { PresenterLobby } from './components/PresenterLobby'
import { AmbientThreeBackdrop } from './components/AmbientThreeBackdrop'
import {
  type QuizSubmissionPayload,
  type SubmissionResult,
  submitQuizResult,
} from './services/submissionService'

const STORAGE_KEY = 'digitech_ai_quiz_session_v1'

const STEP_LABELS = [
  'Mulai',
  '01 Slide',
  '01 Kuis',
  '02 Slide',
  '02 Match',
  '03 Slide',
  '03 Kuis',
  '04 Slide',
  '04 Audit',
  '05 Slide',
  '05 Divisi',
  'Hasil',
]

interface PersistedSession {
  attemptId: string
  startedAt: number
  stepIndex: number
  highestStepIndex: number
  participantName: string
  institution: string
  divisionId: DivisionId | null
  q1Answer: string | null
  act2Matches: Record<string, AiTypeItem['id']>
  q3Answer: string | null
  q4Answer: string | null
  q5Answer: string | null
  completedAt: number | null
}

function createAttemptId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function createInitialSession(): PersistedSession {
  return {
    attemptId: createAttemptId(),
    startedAt: Date.now(),
    stepIndex: 0,
    highestStepIndex: 0,
    participantName: '',
    institution: '',
    divisionId: null,
    q1Answer: null,
    act2Matches: {},
    q3Answer: null,
    q4Answer: null,
    q5Answer: null,
    completedAt: null,
  }
}

function loadSession(): PersistedSession {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return createInitialSession()
    const parsed = JSON.parse(raw) as Partial<PersistedSession>
    return {
      ...createInitialSession(),
      ...parsed,
      act2Matches: parsed.act2Matches ?? {},
    }
  } catch {
    return createInitialSession()
  }
}

function isPresenterUrl(): boolean {
  if (typeof window === 'undefined') return false
  const params = new URLSearchParams(window.location.search)
  return params.get('mode') === 'presenter'
}

export default function App() {
  const [presenterMode, setPresenterMode] = useState<boolean>(() => isPresenterUrl())
  const [session, setSession] = useState<PersistedSession>(() => loadSession())
  const [isSyncing, setIsSyncing] = useState(false)
  const [syncResult, setSyncResult] = useState<SubmissionResult>({
    status: 'idle',
    provider: 'none',
    message: 'Menyiapkan penyimpanan hasil...',
  })
  const lastSubmittedAttemptRef = useRef<string | null>(null)

  const selectedDivision = useMemo(
    () => DIVISIONS.find((d) => d.id === session.divisionId) ?? DIVISIONS[0],
    [session.divisionId],
  )

  const score = useMemo(() => {
    let total = 0
    if (ACT1_QUIZ.options.find((o) => o.id === session.q1Answer)?.isCorrect) total += 1
    for (const sc of ACT2_MATCH_SCENARIOS) {
      if (session.act2Matches[sc.id] === sc.correctTypeId) total += 1
    }
    if (ACT3_QUIZ.options.find((o) => o.id === session.q3Answer)?.isCorrect) total += 1
    if (ACT4_QUIZ.options.find((o) => o.id === session.q4Answer)?.isCorrect) total += 1
    if (
      selectedDivision.act5Question.options.find((o) => o.id === session.q5Answer)?.isCorrect
    ) {
      total += 1
    }
    return total
  }, [session, selectedDivision])

  const submissionPayload = useMemo<QuizSubmissionPayload>(() => {
    const endTime = session.completedAt ?? session.startedAt
    const durationSeconds = Math.max(1, Math.round((endTime - session.startedAt) / 1000))
    const profile = getReadinessProfile(score)
    return {
      submission_id: session.attemptId,
      submitted_at: new Date(endTime).toISOString(),
      event_code: 'DIGITECH_WEBINAR_2026_12_15',
      participant_name: session.participantName.trim() || 'Peserta',
      institution: session.institution.trim(),
      division_id: selectedDivision.id,
      division_name: selectedDivision.name,
      score,
      max_score: MAX_SCORE,
      profile_title: profile.title,
      duration_seconds: durationSeconds,
      answers: {
        q1: session.q1Answer,
        act2_match: session.act2Matches,
        q3: session.q3Answer,
        q4: session.q4Answer,
        q5: session.q5Answer,
      },
    }
  }, [session, selectedDivision, score])

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
    } catch {
      // Ignore storage failures
    }
  }, [session])

  const runSubmission = async (payload: QuizSubmissionPayload) => {
    setIsSyncing(true)
    const res = await submitQuizResult(payload)
    setSyncResult(res)
    setIsSyncing(false)
  }

  useEffect(() => {
    if (session.stepIndex === STEP_LABELS.length - 1) {
      if (lastSubmittedAttemptRef.current !== session.attemptId) {
        lastSubmittedAttemptRef.current = session.attemptId
        void runSubmission(submissionPayload)
      }
    }
  }, [session.stepIndex, session.attemptId, submissionPayload])

  const togglePresenterMode = (nextMode: boolean) => {
    setPresenterMode(nextMode)
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href)
      if (nextMode) {
        url.searchParams.set('mode', 'presenter')
      } else {
        url.searchParams.delete('mode')
      }
      window.history.replaceState({}, '', url.toString())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const goToStep = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(STEP_LABELS.length - 1, nextIndex))
    setSession((prev) => ({
      ...prev,
      stepIndex: clamped,
      highestStepIndex: Math.max(prev.highestStepIndex, clamped),
      completedAt:
        clamped === STEP_LABELS.length - 1 && prev.completedAt === null
          ? Date.now()
          : prev.completedAt,
    }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleSelectDivision = (divId: DivisionId) => {
    setSession((prev) => ({
      ...prev,
      divisionId: divId,
      q5Answer: prev.divisionId === divId ? prev.q5Answer : null,
    }))
  }

  const handleResetAll = () => {
    const fresh = createInitialSession()
    lastSubmittedAttemptRef.current = null
    setSyncResult({
      status: 'idle',
      provider: 'none',
      message: 'Menyiapkan penyimpanan hasil...',
    })
    setSession(fresh)
    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      // Ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (presenterMode) {
    return (
      <>
        <AmbientThreeBackdrop />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <PresenterLobby onExitPresenter={() => togglePresenterMode(false)} />
        </div>
      </>
    )
  }

  const renderStep = () => {
    switch (session.stepIndex) {
      case 0:
        return (
          <OnboardingCard
            participantName={session.participantName}
            institution={session.institution}
            selectedDivision={session.divisionId}
            onChangeName={(val) => setSession((p) => ({ ...p, participantName: val }))}
            onChangeInstitution={(val) => setSession((p) => ({ ...p, institution: val }))}
            onSelectDivision={handleSelectDivision}
            onStart={() => goToStep(1)}
            onOpenPresenter={() => togglePresenterMode(true)}
          />
        )

      case 1:
        return (
          <SlideCard
            act="act1"
            participantName={session.participantName.trim() || 'Peserta'}
            division={selectedDivision}
            onBack={() => goToStep(0)}
            onNext={() => goToStep(2)}
          />
        )

      case 2:
        return (
          <QuizCard
            question={ACT1_QUIZ}
            selectedOptionId={session.q1Answer}
            nextButtonLabel="Lanjut ke Babak 02"
            onSelect={(optId) => setSession((p) => ({ ...p, q1Answer: optId }))}
            onBack={() => goToStep(1)}
            onNext={() => goToStep(3)}
          />
        )

      case 3:
        return (
          <SlideCard
            act="act2"
            participantName={session.participantName.trim() || 'Peserta'}
            division={selectedDivision}
            onBack={() => goToStep(2)}
            onNext={() => goToStep(4)}
          />
        )

      case 4:
        return (
          <MatchQuizCard
            answers={session.act2Matches}
            onSelectMatch={(scenarioId, chosenType) =>
              setSession((p) => ({
                ...p,
                act2Matches: { ...p.act2Matches, [scenarioId]: chosenType },
              }))
            }
            onBack={() => goToStep(3)}
            onNext={() => goToStep(5)}
          />
        )

      case 5:
        return (
          <SlideCard
            act="act3"
            participantName={session.participantName.trim() || 'Peserta'}
            division={selectedDivision}
            onBack={() => goToStep(4)}
            onNext={() => goToStep(6)}
          />
        )

      case 6:
        return (
          <QuizCard
            question={ACT3_QUIZ}
            selectedOptionId={session.q3Answer}
            nextButtonLabel="Lanjut ke Babak 04"
            onSelect={(optId) => setSession((p) => ({ ...p, q3Answer: optId }))}
            onBack={() => goToStep(5)}
            onNext={() => goToStep(7)}
          />
        )

      case 7:
        return (
          <SlideCard
            act="act4"
            participantName={session.participantName.trim() || 'Peserta'}
            division={selectedDivision}
            onBack={() => goToStep(6)}
            onNext={() => goToStep(8)}
          />
        )

      case 8:
        return (
          <QuizCard
            question={ACT4_QUIZ}
            selectedOptionId={session.q4Answer}
            nextButtonLabel="Lanjut ke Babak 05"
            onSelect={(optId) => setSession((p) => ({ ...p, q4Answer: optId }))}
            onBack={() => goToStep(7)}
            onNext={() => goToStep(9)}
          />
        )

      case 9:
        return (
          <SlideCard
            act="act5"
            participantName={session.participantName.trim() || 'Peserta'}
            division={selectedDivision}
            onBack={() => goToStep(8)}
            onNext={() => goToStep(10)}
          />
        )

      case 10:
        return (
          <QuizCard
            question={selectedDivision.act5Question}
            selectedOptionId={session.q5Answer}
            nextButtonLabel="Lihat Kartu Peta AI & Skor"
            onSelect={(optId) => setSession((p) => ({ ...p, q5Answer: optId }))}
            onBack={() => goToStep(9)}
            onNext={() => goToStep(11)}
          />
        )

      case 11:
      default:
        return (
          <SummaryCard
            participantName={session.participantName.trim() || 'Peserta'}
            institution={session.institution}
            division={selectedDivision}
            score={score}
            payload={submissionPayload}
            syncResult={syncResult}
            isSyncing={isSyncing}
            onRetrySync={() => void runSubmission(submissionPayload)}
            onReviewSlides={() => goToStep(1)}
            onResetAll={handleResetAll}
          />
        )
    }
  }

  return (
    <>
      <AmbientThreeBackdrop />
      <div className="app-shell">
        <TopProgressBar
          currentStepIndex={session.stepIndex}
          totalSteps={STEP_LABELS.length}
          highestStepIndex={session.highestStepIndex}
          stepLabels={STEP_LABELS}
          score={score}
          maxScore={MAX_SCORE}
          onJumpToStep={goToStep}
          onOpenPresenter={() => togglePresenterMode(true)}
        />
        <main className="stage">{renderStep()}</main>
      </div>
    </>
  )
}
