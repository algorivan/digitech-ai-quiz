# Peta AI 2026 — Pra-Sesi Interaktif Digitech University

Aplikasi web kuis interaktif berdurasi **15 menit** (mode *self-paced*) yang memadukan **slide mini informatif + kuis studi kasus berbasis cerita (*storytelling*)** sebagai pembuka Webinar Nasional **Digitech University — "To Career: Karier di Era AI"** (Ervan Maulana Ilyas, Managing Director PT Lentara Strategic Management).

## Tautan Publikasi

- **Mode Peserta (Self-Paced)**: `https://algorivan.github.io/digitech-ai-quiz/`
- **Mode Presenter (Layar Tunggu Zoom + QR + Timer 15 Menit)**: `https://algorivan.github.io/digitech-ai-quiz/?mode=presenter`

## Alur 5 Babak (Fokus AI Agent, AI Automation & Ekonomi Bisnis)

1. **Babak 00 — Onboarding**: Input nama, jurusan/kampus (opsional), dan pilih 1 dari 6 divisi incaran (selaras Slide 2 & Slide 13 PPT utama).
2. **Babak 01 — Gelombang AI Ekonomi & Bisnis (2022–2026)**: Timeline 4 era (*Predictive AI → Chatbot → AI Automation → AI Agent*) + Kuis kasus distribusi FMCG (400 faktur PDF/hari).
3. **Babak 02 — Peta 5 Jenis AI di Dunia Nyata**: Comparator interaktif 5 kategori AI + Kuis pencocokan 3 kasus ekonomi & bisnis (Fintech, Keuangan UMKM, Riset Kompetitor).
4. **Babak 03 — AI Automation vs AI Agent & Ekosistem**: Matriks perbandingan Chatbot vs Automation (n8n, Make, Power Automate) vs Agent (OpenAI Agents, Claude Code, Vertex AI, LangGraph, CrewAI) + Closed vs Open-Weight + Kuis arsitektur sistem *refund* (*human-in-the-loop*).
5. **Babak 04 — Jagged Frontier & Audit Bisnis**: Batas kemampuan AI + 3 jebakan klasik + Latihan audit output AI Agent pada kelayakan usaha kedai kopi.
6. **Babak 05 — Peran Manusia di Divisimu**: 3 tipe pekerja di era AI + Skenario personal sesuai divisi yang dipilih di Babak 00.
7. **Penutup — Kartu Peta AI**: Skor (maks. 7), profil kesiapan, *cheat sheet* 1-layar untuk *screenshot*, tombol 1-klik **Salin untuk Chat Zoom**, dan ekspor JSON.

## Menghubungkan ke Database Eksternal (Opsional — Kapan Saja)

Secara bawaan aplikasi berjalan **100% *self-paced* tanpa backend** (hasil tersimpan otomatis di `localStorage` browser peserta). Saat Anda siap merekam hasil pengerjaan peserta ke database terpusat, tidak perlu mengubah kode — cukup setel GitHub Repository **Variables & Secrets** lalu jalankan ulang workflow deploy (atau isi `.env.local` saat pengembangan lokal).

### Opsi A: Supabase (PostgreSQL)

1. Buat tabel di Supabase SQL Editor:
   ```sql
   create table if not exists public.quiz_submissions (
     submission_id text primary key,
     submitted_at timestamptz not null default now(),
     event_code text not null,
     participant_name text not null,
     institution text,
     division_id text not null,
     division_name text not null,
     score integer not null,
     max_score integer not null,
     profile_title text not null,
     duration_seconds integer not null,
     answers jsonb not null
   );

   alter table public.quiz_submissions enable row level security;

   create policy "Allow public insert quiz submissions"
     on public.quiz_submissions
     for insert
     to anon
     with check (true);
   ```
2. Di GitHub Repo → **Settings → Secrets and variables → Actions**:
   - Variable `VITE_SUBMISSION_PROVIDER` = `supabase`
   - Variable `VITE_SUBMISSION_ENDPOINT` = `https://<project-ref>.supabase.co`
   - Variable `VITE_SUPABASE_TABLE` = `quiz_submissions`
   - Secret `VITE_SUPABASE_ANON_KEY` = `<anon-public-key>`

### Opsi B: Webhook (n8n / Make / Google Apps Script / REST API)

Setel di GitHub Repo → **Settings → Secrets and variables → Actions**:
- Variable `VITE_SUBMISSION_PROVIDER` = `webhook`
- Variable `VITE_SUBMISSION_ENDPOINT` = `https://your-webhook-url`

Payload JSON yang dikirim lewat HTTP `POST`:
```json
{
  "submission_id": "uuid",
  "submitted_at": "2026-12-15T02:15:00.000Z",
  "event_code": "DIGITECH_WEBINAR_2026_12_15",
  "participant_name": "Nadia",
  "institution": "Manajemen - Digitech",
  "division_id": "finance",
  "division_name": "Keuangan & Akuntansi",
  "score": 6,
  "max_score": 7,
  "profile_title": "AI-Native Business Strategist",
  "duration_seconds": 640,
  "answers": {
    "q1": "b",
    "act2_match": {
      "m1-fintech": "predictive",
      "m2-invoice": "automation",
      "m3-competitor": "agent"
    },
    "q3": "b",
    "q4": "b",
    "q5": "a"
  }
}
```

## Pengembangan Lokal

```bash
npm install
npm run dev
npm run build
```
