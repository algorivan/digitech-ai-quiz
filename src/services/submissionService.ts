import type { DivisionId } from '../data/quizData'

export type SubmissionProvider = 'none' | 'webhook' | 'supabase'

export type SyncStatus = 'idle' | 'sending' | 'synced' | 'local_only' | 'error'

export interface QuizSubmissionPayload {
  submission_id: string
  submitted_at: string
  event_code: string
  participant_name: string
  institution: string
  division_id: DivisionId
  division_name: string
  score: number
  max_score: number
  profile_title: string
  duration_seconds: number
  answers: {
    q1: string | null
    act2_match: Record<string, string>
    q3: string | null
    q4: string | null
    q5: string | null
  }
}

export interface SubmissionResult {
  status: SyncStatus
  provider: SubmissionProvider
  message: string
}

const LOCAL_ARCHIVE_KEY = 'digitech_ai_quiz_submissions_v1'

export function getSubmissionConfig(): {
  provider: SubmissionProvider
  endpoint: string
  supabaseAnonKey: string
  supabaseTable: string
} {
  const rawProvider = (import.meta.env.VITE_SUBMISSION_PROVIDER ?? 'none').trim().toLowerCase()
  const provider: SubmissionProvider =
    rawProvider === 'supabase' || rawProvider === 'webhook' ? rawProvider : 'none'

  return {
    provider,
    endpoint: (import.meta.env.VITE_SUBMISSION_ENDPOINT ?? '').trim(),
    supabaseAnonKey: (import.meta.env.VITE_SUPABASE_ANON_KEY ?? '').trim(),
    supabaseTable: (import.meta.env.VITE_SUPABASE_TABLE ?? 'quiz_submissions').trim(),
  }
}

export function saveSubmissionLocally(payload: QuizSubmissionPayload): void {
  try {
    const raw = window.localStorage.getItem(LOCAL_ARCHIVE_KEY)
    const list: QuizSubmissionPayload[] = raw ? JSON.parse(raw) : []
    const filtered = list.filter((item) => item.submission_id !== payload.submission_id)
    filtered.push(payload)
    window.localStorage.setItem(LOCAL_ARCHIVE_KEY, JSON.stringify(filtered.slice(-20)))
  } catch {
    // Ignore storage quota or privacy-mode errors
  }
}

export async function submitQuizResult(
  payload: QuizSubmissionPayload,
): Promise<SubmissionResult> {
  // Always persist locally first so self-paced participants never lose their result
  saveSubmissionLocally(payload)

  const config = getSubmissionConfig()
  if (config.provider === 'none' || !config.endpoint) {
    return {
      status: 'local_only',
      provider: 'none',
      message: 'Tersimpan aman di perangkat (siap disambungkan ke database kapan saja).',
    }
  }

  try {
    if (config.provider === 'supabase') {
      const base = config.endpoint.replace(/\/+$/, '')
      const url = `${base}/rest/v1/${encodeURIComponent(config.supabaseTable)}`
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: config.supabaseAnonKey,
          Authorization: `Bearer ${config.supabaseAnonKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error(`Supabase HTTP ${response.status}`)
      }

      return {
        status: 'synced',
        provider: 'supabase',
        message: 'Hasil berhasil dikirim ke database Supabase.',
      }
    }

    // Generic webhook (n8n, Make, Google Apps Script, custom REST API)
    const response = await fetch(config.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      throw new Error(`Webhook HTTP ${response.status}`)
    }

    return {
      status: 'synced',
      provider: 'webhook',
      message: 'Hasil berhasil dikirim ke database acara.',
    }
  } catch (err) {
    const detail = err instanceof Error ? err.message : 'Koneksi gagal'
    return {
      status: 'error',
      provider: config.provider,
      message: `Tersimpan lokal — pengiriman ke server tertunda (${detail}).`,
    }
  }
}

export function downloadSubmissionJson(payload: QuizSubmissionPayload): void {
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  const safeName = payload.participant_name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
  link.href = url
  link.download = `hasil-peta-ai-${safeName || 'peserta'}.json`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
