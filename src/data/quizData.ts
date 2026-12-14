export type DivisionId =
  | 'bizdev'
  | 'finance'
  | 'marketing'
  | 'operations'
  | 'academic'
  | 'support'

export interface StatChip {
  label: string
  value: string
  tone?: 'default' | 'brand' | 'caution' | 'success'
}

export interface ReceiptLine {
  label: string
  amount: string
  tone?: 'default' | 'missing' | 'claim'
}

export interface QuizOption {
  id: string
  label: string
  text: string
  isCorrect: boolean
}

export interface SingleChoiceQuestion {
  id: string
  kicker: string
  title: string
  diagramImage: string
  diagramCaption: string
  statChips: StatChip[]
  receiptLines?: ReceiptLine[]
  question: string
  options: QuizOption[]
  correctTitle: string
  wrongTitle: string
  takeaways: string[]
  pptSlideTag: string
}

export interface DivisionInfo {
  id: DivisionId
  name: string
  tagline: string
  pptDocument: string
  act5Question: SingleChoiceQuestion
}

export interface EraItem {
  id: string
  year: string
  shortName: string
  xPct: number
  yPct: number
  roleBadge: string
  flow: string[]
  econHighlight: string
  limitHighlight: string
}

export interface AiTypeItem {
  id: 'predictive' | 'generative' | 'reasoning' | 'automation' | 'agent'
  shortName: string
  name: string
  analogy: string
  xPct: number
  yPct: number
  autonomyScore: number
  controlScore: number
  speedScore: number
  flowSteps: string[]
  highlights: string[]
  tools2026: string[]
  cheatWhen: string
}

export interface MatchScenario {
  id: string
  sector: string
  metricBadge: string
  prompt: string
  correctTypeId: AiTypeItem['id']
  shortReason: string
}

export interface CompareCardItem {
  id: 'chatbot' | 'automation' | 'agent'
  title: string
  subtitle: string
  autonomy: number
  control: number
  pattern: string
  econCase: string
  tools: string[]
  isHighlighted?: boolean
}

export const WEBINAR_META = {
  institution: 'DIGITECH UNIVERSITY',
  eventType: 'WEBINAR NASIONAL',
  title: 'To Career: Karier di Era AI',
  speaker: 'Ervan Maulana Ilyas',
  speakerRole: 'Managing Director PT Lentara Strategic Management',
  date: '15 Desember 2026',
}

export const CHAPTER_OVERVIEW = [
  { num: '01', title: '4 Era AI Bisnis', duration: '2,5 mnt' },
  { num: '02', title: 'Peta 5 Jenis AI', duration: '3,5 mnt' },
  { num: '03', title: 'Automation vs Agent', duration: '3 mnt' },
  { num: '04', title: 'Jagged Frontier & Audit', duration: '2,5 mnt' },
  { num: '05', title: 'Misi Divisimu', duration: '2,5 mnt' },
]

export const ACT1_ERAS: EraItem[] = [
  {
    id: 'era-1',
    year: '≤ 2022',
    shortName: 'Prediktif',
    xPct: 18,
    yPct: 30,
    roleBadge: 'Peramal Angka',
    flow: ['Tabel Transaksi', 'Model ML', 'Skor Risiko'],
    econHighlight: 'Credit scoring bank, deteksi fraud <50 ms, proyeksi stok ritel.',
    limitHighlight: 'Kuat di tabel angka, buta konteks teks & strategi.',
  },
  {
    id: 'era-2',
    year: '2023',
    shortName: 'Chatbot LLM',
    xPct: 40,
    yPct: 24,
    roleBadge: 'Asisten Prompt',
    flow: ['Copy-Paste Manual', 'Chatbot', 'Draf Teks'],
    econHighlight: 'Ringkas laporan emiten BEI, draf email, rumus Excel cepat.',
    limitHighlight: 'Manusia masih jadi "kurir copy-paste" antar aplikasi.',
  },
  {
    id: 'era-3',
    year: '2024–2025',
    shortName: 'AI Automation',
    xPct: 60,
    yPct: 76,
    roleBadge: 'Jalur Otomatis',
    flow: ['Trigger Event', 'AI Ekstrak', 'Sheet / ERP + Notif'],
    econHighlight: 'Faktur PDF masuk → otomatis catat pembukuan & alert WA.',
    limitHighlight: 'Stabil & terukur, tapi kaku di luar alur baku.',
  },
  {
    id: 'era-4',
    year: '2026',
    shortName: 'AI Agent',
    xPct: 83,
    yPct: 24,
    roleBadge: 'Eksekutor Tujuan',
    flow: ['Target Bisnis', 'Plan + Pakai Tools', 'Review Manusia'],
    econHighlight: 'Pantau harga 15 kompetitor → hitung margin → draf strategi.',
    limitHighlight: 'Wajib guardrail & persetujuan sebelum sentuh uang/kontrak.',
  },
]

export const ACT1_QUIZ: SingleChoiceQuestion = {
  id: 'q1-fmcg-bottleneck',
  kicker: '01 / Reality Check',
  title: 'Kasus Distributor FMCG: Kenapa Lembur Tidak Turun?',
  diagramImage: 'act1-evolution.webp',
  diagramCaption: 'Bandingkan tahap Chatbot manual vs pipa AI Automation otomatis',
  statChips: [
    { label: 'Beban Harian', value: '400 Faktur PDF', tone: 'brand' },
    { label: 'Tim Admin', value: '12 Staf', tone: 'default' },
    { label: 'Alat Diberikan', value: 'ChatGPT Plus', tone: 'default' },
    { label: 'Hasil 2 Bulan', value: 'Lembur Tetap', tone: 'caution' },
  ],
  question: 'Apa penyebab utama jam lembur tim admin hampir tidak berkurang?',
  options: [
    {
      id: 'a',
      label: 'A',
      text: 'AI belum bisa membaca angka rupiah dalam bahasa Indonesia.',
      isCorrect: false,
    },
    {
      id: 'b',
      label: 'B',
      text: 'Chatbot masih butuh upload manual 400×/hari; kasus ini butuh AI Automation.',
      isCorrect: true,
    },
    {
      id: 'c',
      label: 'C',
      text: 'Staf seharusnya langsung diganti AI Agent tanpa pengawasan.',
      isCorrect: false,
    },
    {
      id: 'd',
      label: 'D',
      text: 'AI berbasis cloud tidak cocok untuk bisnis distribusi FMCG.',
      isCorrect: false,
    },
  ],
  correctTitle: 'Tepat! Chat ≠ Alur Otomatis',
  wrongTitle: 'Cek titik macet alurnya!',
  takeaways: [
    'Chatbot mempercepat 1 tugas, tapi gagal memangkas bottleneck 400 file/hari.',
    'Solusi tepat: AI Automation (n8n/Make) baca PDF → Excel/ERP → staf audit anomali.',
  ],
  pptSlideTag: 'Slide 8 PPT · Rewiring Workflow (McKinsey)',
}

export const ACT2_AI_TYPES: AiTypeItem[] = [
  {
    id: 'predictive',
    shortName: 'Predictive AI',
    name: 'Predictive / Analytical AI',
    analogy: 'Peramal Angka',
    xPct: 16,
    yPct: 78,
    autonomyScore: 25,
    controlScore: 95,
    speedScore: 96,
    flowSteps: ['Data Historis', 'Model ML', 'Skor / Proyeksi'],
    highlights: [
      'Credit scoring UMKM & deteksi fraud transaksi real-time.',
      'Forecasting arus kas & permintaan musiman ritel.',
      'Batas: lemah saat pasar berubah drastis di luar data lama.',
    ],
    tools2026: ['BigQuery ML', 'XGBoost', 'SAP Forecast', 'Power BI'],
    cheatWhen: 'Prediksi angka & skor risiko dari tabel transaksi.',
  },
  {
    id: 'generative',
    shortName: 'Generative Copilot',
    name: 'Generative AI & Copilot',
    analogy: 'Asisten Draf',
    xPct: 32,
    yPct: 24,
    autonomyScore: 40,
    controlScore: 78,
    speedScore: 88,
    flowSteps: ['Prompt', 'LLM', 'Draf Teks / Rumus'],
    highlights: [
      'Ringkas laporan emiten BEI, draf proposal & rumus Excel.',
      'Buat variasi materi kampanye & memo bisnis dalam menit.',
      'Batas: pasif menunggu prompt & rentan mengarang sumber.',
    ],
    tools2026: ['ChatGPT', 'Claude', 'Gemini', 'Excel Copilot', 'NotebookLM'],
    cheatWhen: 'Draf cepat, brainstorming & ringkasan dokumen.',
  },
  {
    id: 'reasoning',
    shortName: 'Multimodal & Reasoning',
    name: 'Multimodal & Reasoning AI',
    analogy: 'Analis Bertahap',
    xPct: 50,
    yPct: 82,
    autonomyScore: 58,
    controlScore: 74,
    speedScore: 62,
    flowSteps: ['PDF / Foto / Tabel', 'Nalar Bertahap', 'Simulasi Audit'],
    highlights: [
      'Baca ratusan bukti transfer buram & audit klausul vendor.',
      'Uji skenario break-even & sensitivitas kenaikan biaya.',
      'Batas: lebih lambat; asumsi bisnis tetap wajib dicek manusia.',
    ],
    tools2026: ['Gemini Thinking', 'OpenAI Reasoning', 'Claude Thinking'],
    cheatWhen: 'Bedah dokumen campuran & simulasi hitungan bertingkat.',
  },
  {
    id: 'automation',
    shortName: 'AI Automation',
    name: 'AI Automation (Workflow)',
    analogy: 'Jalur Perakitan',
    xPct: 67,
    yPct: 24,
    autonomyScore: 76,
    controlScore: 90,
    speedScore: 92,
    flowSteps: ['Trigger', 'AI Ekstrak / Klasifikasi', 'Sheet / CRM + Alert'],
    highlights: [
      'Otomasi faktur pajak → pembukuan + pengingat jatuh tempo.',
      'Triase otomatis 500 tiket pelanggan ke divisi yang tepat.',
      'Batas: kaku di luar alur tetap; butuh jalur eskalasi kasus ambigu.',
    ],
    tools2026: ['n8n', 'Make', 'Zapier AI', 'Power Automate'],
    cheatWhen: 'Proses berulang lintas aplikasi dengan aturan jelas.',
  },
  {
    id: 'agent',
    shortName: 'AI Agent',
    name: 'AI Agent (Otonom)',
    analogy: 'Eksekutor Tujuan',
    xPct: 84,
    yPct: 78,
    autonomyScore: 94,
    controlScore: 55,
    speedScore: 74,
    flowSteps: ['Tujuan', 'Plan → Tools → Cek', 'Approval Manusia'],
    highlights: [
      'Riset harga & promo 15 kompetitor otomatis tiap minggu.',
      'Jalankan skrip analisis anomali margin & susun rekomendasi.',
      'Batas: wajib batasi akses & human-in-the-loop untuk uang/kontrak.',
    ],
    tools2026: ['OpenAI Agents', 'Claude Code', 'Vertex AI Agent', 'LangGraph', 'CrewAI'],
    cheatWhen: 'Tugas multi-langkah dinamis yang butuh pakai banyak tools.',
  },
]

export const ACT2_MATCH_SCENARIOS: MatchScenario[] = [
  {
    id: 'm1-fintech',
    sector: 'Fintech & Bank',
    metricBadge: '10.000 pengajuan/jam',
    prompt: 'Hitung probabilitas gagal bayar pinjaman UMKM dari mutasi rekening.',
    correctTypeId: 'predictive',
    shortReason: 'Skor risiko massal berbasis angka historis = wilayah Predictive AI.',
  },
  {
    id: 'm2-invoice',
    sector: 'Keuangan UMKM',
    metricBadge: 'Email → Sheet → WA',
    prompt: 'Tiap invoice PDF masuk, catat ke Sheets & kirim alert WA jika > Rp5 juta.',
    correctTypeId: 'automation',
    shortReason: 'Pemicu tetap lintas aplikasi secara berulang = ideal untuk AI Automation (n8n/Make).',
  },
  {
    id: 'm3-competitor',
    sector: 'Pengembangan Bisnis',
    metricBadge: '12 situs kompetitor',
    prompt: 'Buka 12 situs pesaing, bandingkan paket harga, temukan celah pasar minggu ini.',
    correctTypeId: 'agent',
    shortReason: 'Langkah pencarian dinamis & butuh perencanaan berulang = wilayah AI Agent.',
  },
]

export const ACT2_MATCH_OPTIONS: { id: AiTypeItem['id']; label: string }[] = [
  { id: 'predictive', label: 'Predictive AI' },
  { id: 'generative', label: 'Generative Copilot' },
  { id: 'automation', label: 'AI Automation' },
  { id: 'agent', label: 'AI Agent' },
]

export const ACT3_COMPARE_CARDS: CompareCardItem[] = [
  {
    id: 'chatbot',
    title: 'Chatbot Biasa',
    subtitle: 'Manual · 1 Prompt = 1 Output',
    autonomy: 30,
    control: 80,
    pattern: 'Input manual satu per satu',
    econCase: 'Memo bisnis, draf email, ringkas riset',
    tools: ['ChatGPT', 'Claude', 'Gemini'],
  },
  {
    id: 'automation',
    title: 'AI Automation',
    subtitle: 'Alur Tetap · A → B → C',
    autonomy: 72,
    control: 92,
    pattern: 'Trigger → AI Node → Update Sistem',
    econCase: 'Faktur, rekonsiliasi, triase tiket, CRM',
    tools: ['n8n', 'Make', 'Power Automate'],
    isHighlighted: true,
  },
  {
    id: 'agent',
    title: 'AI Agent',
    subtitle: 'Dinamis · Berbasis Tujuan',
    autonomy: 95,
    control: 58,
    pattern: 'Plan → Pilih Tools → Evaluasi Sendiri',
    econCase: 'Riset kompetitor, audit data, procurement',
    tools: ['OpenAI Agents', 'Claude Code', 'CrewAI', 'LangGraph'],
  },
]

export const ACT3_QUIZ: SingleChoiceQuestion = {
  id: 'q3-refund-architecture',
  kicker: '03 / Arsitektur Bisnis',
  title: 'Desain Sistem Refund: Cepat Tanpa Bocor Kas',
  diagramImage: 'act3-automation-vs-agent.webp',
  diagramCaption: 'Perhatikan gerbang verifikasi manusia di depan brankas kas',
  statChips: [
    { label: 'Volume', value: '300 Tiket / bln', tone: 'brand' },
    { label: 'Nilai Refund', value: 'Rp100rb–500rb', tone: 'default' },
    { label: 'Risiko', value: 'Kas & Data Pribadi', tone: 'caution' },
  ],
  question: 'Arsitektur AI mana yang paling aman dan profesional untuk bisnis?',
  options: [
    {
      id: 'a',
      label: 'A',
      text: 'Beri AI Agent akses transfer rekening langsung agar cair otomatis dalam 10 detik.',
      isCorrect: false,
    },
    {
      id: 'b',
      label: 'B',
      text: 'AI Automation sortir tiket & cek bukti; tim keuangan tetap pegang tombol transfer.',
      isCorrect: true,
    },
    {
      id: 'c',
      label: 'C',
      text: 'Unggah seluruh mutasi bank & KTP peserta ke chatbot publik gratis.',
      isCorrect: false,
    },
    {
      id: 'd',
      label: 'D',
      text: 'Tolak semua AI dan rekap 300 tiket refund di buku tulis manual.',
      isCorrect: false,
    },
  ],
  correctTitle: 'Tepat! Otomasi Terbatas + Human-in-the-Loop',
  wrongTitle: 'Hati-hati risiko kas & privasi!',
  takeaways: [
    'Otomatiskan sortir & cek kelengkapan (AI Automation) demi kecepatan.',
    'Keputusan uang keluar & data sensitif wajib diverifikasi manusia.',
  ],
  pptSlideTag: 'Slide 10–11 & 20 PPT · Alur Pembayaran & Risiko',
}

export const ACT4_FRONTIER = {
  safePoints: [
    'Klasifikasi 500 keluhan pelanggan',
    'Ekstrak angka dari puluhan faktur PDF',
    'Buat 10 variasi copy & draf proposal',
    'Simulasi margin jika rumus & asumsi jelas',
  ],
  auditPoints: [
    'Validasi angka permintaan nyata di pasar',
    'Keputusan arus kas saat biaya naik 20%',
    'Negosiasi kemitraan & konteks lokal',
    'Tanggung jawab hukum & keputusan akhir',
  ],
  traps: [
    { num: '01', title: 'Confident Hallucination', desc: 'Mengarang angka pasar dengan gaya meyakinkan.' },
    { num: '02', title: 'Biaya Tersembunyi', desc: 'Perkalian benar, tapi lupa COGS & pajak.' },
    { num: '03', title: 'Cascade Error', desc: '1 bug di Automation menyebar ke 500 klien.' },
  ],
}

export const ACT4_QUIZ: SingleChoiceQuestion = {
  id: 'q4-coffee-audit',
  kicker: '04 / Audit Output AI',
  title: 'Temukan Celah Fatal pada Laporan AI Agent Ini',
  diagramImage: 'act4-jagged-frontier.webp',
  diagramCaption: 'Gunakan kaca pembesar auditor untuk memeriksa asumsi bisnis',
  statChips: [
    { label: 'Target Jual', value: '1.500 gelas / bln', tone: 'default' },
    { label: 'Harga', value: 'Rp20.000 / gelas', tone: 'default' },
    { label: 'Saran AI', value: 'Ekspansi 3 Cabang!', tone: 'caution' },
  ],
  receiptLines: [
    { label: 'Proyeksi Omzet (1.500 × Rp20rb)', amount: '+ Rp30.000.000', tone: 'default' },
    { label: 'Biaya Sewa Lapak', amount: '- Rp6.000.000', tone: 'default' },
    { label: 'Bahan Baku, Listrik, Gaji Barista', amount: 'TIDAK DIHITUNG (?)', tone: 'missing' },
    { label: 'Klaim Laba Bersih AI Agent', amount: '+ Rp24.000.000', tone: 'claim' },
  ],
  question: 'Perkalian AI 100% benar — celah bisnis paling fatal apa yang terlewat?',
  options: [
    {
      id: 'a',
      label: 'A',
      text: 'Harga Rp20.000 terlalu bulat untuk dihitung oleh model AI.',
      isCorrect: false,
    },
    {
      id: 'b',
      label: 'B',
      text: 'Biaya variabel (kopi, gelas, listrik, gaji) hilang & target 50 gelas/hari belum teruji.',
      isCorrect: true,
    },
    {
      id: 'c',
      label: 'C',
      text: 'Laporan AI belum dilengkapi grafik 3D warna-warni.',
      isCorrect: false,
    },
    {
      id: 'd',
      label: 'D',
      text: 'Biaya sewa lapak seharusnya dihapus dari laporan bulan pertama.',
      isCorrect: false,
    },
  ],
  correctTitle: 'Audit Tajam! Aritmetika Benar ≠ Bisnis Untung',
  wrongTitle: 'Cek ulang pos biaya yang hilang pada struk!',
  takeaways: [
    'Omzet minus sewa BUKAN laba bersih — COGS & biaya operasional wajib masuk.',
    'Target volume penjualan (50 gelas/hari) harus dibuktikan uji pasar, bukan asumsi AI.',
  ],
  pptSlideTag: 'Slide 14–18 PPT · Audit Proyeksi Rp100 Juta & Titik Impas',
}

export const ACT5_ARCHETYPES = [
  {
    level: 'Tier 01',
    name: 'Copy-Paster',
    badge: 'Risiko Tinggi',
    point: 'Salin mentah jawaban AI tanpa cek angka & konteks.',
    isTarget: false,
  },
  {
    level: 'Tier 02',
    name: 'Tool Collector',
    badge: 'Tipis Bukti',
    point: 'Hafal 30 aplikasi AI, tapi nihil bukti dampak ke bisnis.',
    isTarget: false,
  },
  {
    level: 'Tier 03',
    name: 'AI-Native Solver',
    badge: 'Dicari 2026',
    point: 'Rancang Automation/Agent, pasang audit manusia, buktikan hasil.',
    isTarget: true,
  },
]

export const DIVISIONS: DivisionInfo[] = [
  {
    id: 'bizdev',
    name: 'Pengembangan Bisnis',
    tagline: 'Riset kompetitor, harga & kemitraan',
    pptDocument: 'Perbandingan paket kompetitor & titik impas',
    act5Question: {
      id: 'q5-bizdev',
      kicker: '05 / Misi Pengembangan Bisnis',
      title: 'Peta 15 Kompetitor & Strategi Harga dalam 24 Jam',
      diagramImage: 'act5-career-tiers.webp',
      diagramCaption: 'Peran Anda: AI mengumpulkan, manusia memverifikasi & memodelkan harga',
      statChips: [
        { label: 'Objek', value: '15 Kompetitor', tone: 'brand' },
        { label: 'Tenggat', value: '24 Jam', tone: 'caution' },
        { label: 'Output', value: 'Rekomendasi Tarif', tone: 'success' },
      ],
      question: 'Langkah mana yang menunjukkan kualitas AI-Native Problem Solver?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Minta chatbot mengarang daftar harga 15 pesaing lalu langsung kirim ke direktur.',
          isCorrect: false,
        },
        {
          id: 'b',
          label: 'B',
          text: 'AI Agent kumpulkan data situs resmi; Anda cek tarif/tanggal asli & uji titik impas.',
          isCorrect: true,
        },
        {
          id: 'c',
          label: 'C',
          text: 'Fokus mendesain slide kosong dulu tanpa memverifikasi data kompetitor.',
          isCorrect: false,
        },
      ],
      correctTitle: 'Siap Unggul di Pengembangan Bisnis!',
      wrongTitle: 'Ingat batas tugas AI vs Auditor Manusia',
      takeaways: [
        'AI Agent mempercepat riset pesaing dari hari ke menit.',
        'Keputusan tarif wajib berbasis verifikasi tanggal/tarif asli & titik impas.',
      ],
      pptSlideTag: 'Slide 13 & 21 PPT · Portofolio Magang BizDev',
    },
  },
  {
    id: 'finance',
    name: 'Keuangan & Akuntansi',
    tagline: 'Arus kas, anggaran & rekonsiliasi',
    pptDocument: 'Rincian biaya, skenario titik impas & kontrol kas',
    act5Question: {
      id: 'q5-finance',
      kicker: '05 / Misi Keuangan & Akuntansi',
      title: 'Rekonsiliasi 250 Kuitansi & Simulasi Biaya +20%',
      diagramImage: 'act5-career-tiers.webp',
      diagramCaption: 'Peran Anda: AI otomasi input, akuntan audit rumus & kas',
      statChips: [
        { label: 'Dokumen', value: '250 Kuitansi', tone: 'brand' },
        { label: 'Skenario', value: 'Biaya +20%', tone: 'caution' },
        { label: 'Standar', value: '0 Error Rumus', tone: 'success' },
      ],
      question: 'Pembagian kerja AI dan manusia mana yang paling kredibel?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'AI Automation rekap kuitansi ke Sheet + draf skenario; Anda hitung ulang rumus & cek nominal besar.',
          isCorrect: true,
        },
        {
          id: 'b',
          label: 'B',
          text: 'Biarkan AI menyetujui pencairan dana otomatis tanpa cek rumus.',
          isCorrect: false,
        },
        {
          id: 'c',
          label: 'C',
          text: 'Unggah data gaji & nomor rekening ke chatbot publik gratis.',
          isCorrect: false,
        },
      ],
      correctTitle: 'Standar Profesional Keuangan Era AI!',
      wrongTitle: 'Rumus & kerahasiaan data tidak boleh dilepas',
      takeaways: [
        'AI Automation memangkas jam input ratusan kuitansi.',
        'Akuntan tetap mengunci rumus, satuan, privasi data & persetujuan kas.',
      ],
      pptSlideTag: 'Slide 13–16 PPT · Titik Impas & ROI 300%',
    },
  },
  {
    id: 'marketing',
    name: 'Pemasaran & Pertumbuhan',
    tagline: 'Kampanye, konversi & efisiensi CAC',
    pptDocument: 'Variasi kampanye, cek klaim & belanja promosi',
    act5Question: {
      id: 'q5-marketing',
      kicker: '05 / Misi Pemasaran & Pertumbuhan',
      title: 'Tarik 500 Peserta dalam 30 Hari dengan Budget Ketat',
      diagramImage: 'act5-career-tiers.webp',
      diagramCaption: 'Peran Anda: AI percepat variasi & tracking, Anda jaga klaim & CAC',
      statChips: [
        { label: 'Target', value: '500 Peserta', tone: 'brand' },
        { label: 'Durasi', value: '30 Hari', tone: 'caution' },
        { label: 'Metrik', value: 'Biaya / Bayar', tone: 'success' },
      ],
      question: 'Strategi AI mana yang memberi dampak bisnis paling sehat?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Posting otomatis 50 iklan klaim "pasti sukses 100%" tanpa cek aturan.',
          isCorrect: false,
        },
        {
          id: 'b',
          label: 'B',
          text: 'AI buat variasi pesan & otomasi pantau konversi; Anda cek klaim & alokasi budget iklan.',
          isCorrect: true,
        },
        {
          id: 'c',
          label: 'C',
          text: 'Buat satu poster manual tanpa melacak jumlah peserta berbayar.',
          isCorrect: false,
        },
      ],
      correctTitle: 'Pola Pikir Growth Marketer Modern!',
      wrongTitle: 'Klaim promosi & budget iklan tanggung jawab manusia',
      takeaways: [
        'AI unggul membuat variasi pesan & melacak rasio konversi harian.',
        'Keputusan belanja promosi tetap mengikuti bukti peserta berbayar.',
      ],
      pptSlideTag: 'Slide 4, 5 & 7 PPT · CAC & Bukti Permintaan',
    },
  },
  {
    id: 'operations',
    name: 'Operasional & Rantai Pasok',
    tagline: 'SOP proses, vendor & uji sistem',
    pptDocument: 'Ringkasan kendala simulasi & uji ulang alur gagal',
    act5Question: {
      id: 'q5-operations',
      kicker: '05 / Misi Operasional',
      title: 'Audit 180 Catatan Kendala Sebelum Registrasi Dibuka',
      diagramImage: 'act5-career-tiers.webp',
      diagramCaption: 'Peran Anda: AI kelompokkan pola, Anda uji alur paling fatal',
      statChips: [
        { label: 'Log Masuk', value: '180 Kendala', tone: 'brand' },
        { label: 'Risiko', value: 'Gagal Bayar', tone: 'caution' },
        { label: 'Target', value: 'Zero Downtime', tone: 'success' },
      ],
      question: 'Cara terbaik memanfaatkan AI agar hari-H bebas macet?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'AI kelompokkan 180 catatan; Anda uji ulang alur gagal & prioritaskan bug paling fatal.',
          isCorrect: true,
        },
        {
          id: 'b',
          label: 'B',
          text: 'Anggap sistem aman karena 90% lancar, abaikan 10% yang gagal bayar.',
          isCorrect: false,
        },
        {
          id: 'c',
          label: 'C',
          text: 'Hapus kendala yang jarang muncul agar laporan terlihat bersih.',
          isCorrect: false,
        },
      ],
      correctTitle: 'Naluri Operasional Sadar Risiko Sistemik!',
      wrongTitle: '1 bug langka bisa melumpuhkan seluruh acara',
      takeaways: [
        'AI cepat merangkum frekuensi kendala dari ratusan laporan mentah.',
        'Prioritas perbaikan ditentukan keparahan + uji ulang langsung oleh tim.',
      ],
      pptSlideTag: 'Slide 6 & 12 PPT · Pipeline 40 Tiket Unik',
    },
  },
  {
    id: 'academic',
    name: 'Akademik & Produk',
    tagline: 'Kurikulum, modul & mutu asesmen',
    pptDocument: 'Kisi-kisi program, draf soal & uji kunci jawaban',
    act5Question: {
      id: 'q5-academic',
      kicker: '05 / Misi Akademik & Produk',
      title: 'Produksi 60 Soal Ekonomi Bisnis Tanpa Turun Mutu',
      diagramImage: 'act5-career-tiers.webp',
      diagramCaption: 'Peran Anda: AI percepat draf, Anda kalibrasi kunci & kesulitan',
      statChips: [
        { label: 'Target', value: '60 Soal Kasus', tone: 'brand' },
        { label: 'Acuan', value: 'Kisi-Kisi Resmi', tone: 'default' },
        { label: 'Kunci', value: '100% Teruji', tone: 'success' },
      ],
      question: 'Alur produksi mana yang menjaga mutu sekaligus hemat waktu?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Salin langsung 60 soal dan kunci jawaban AI ke portal ujian.',
          isCorrect: false,
        },
        {
          id: 'b',
          label: 'B',
          text: 'AI susun draf sesuai kisi-kisi; Anda uji kunci hitungan & kalibrasi tingkat kesulitan.',
          isCorrect: true,
        },
        {
          id: 'c',
          label: 'C',
          text: 'Biarkan AI Agent mempublikasikan soal otomatis tanpa review.',
          isCorrect: false,
        },
      ],
      correctTitle: 'Cepat Diproduksi, Terjaga Kredibilitasnya!',
      wrongTitle: 'Kunci jawaban & kalibrasi kesulitan wajib diuji manusia',
      takeaways: [
        'AI hebat sebagai akselerator draf variasi studi kasus.',
        'Pengujian kunci & akurasi angka ekonomi menjaga kepercayaan peserta.',
      ],
      pptSlideTag: 'Slide 13 & 19 PPT · Uji Akademik & PNAS 2025',
    },
  },
  {
    id: 'support',
    name: 'Layanan Pelanggan',
    tagline: 'SLA respons, triase tiket & retensi',
    pptDocument: 'Pengelompokan isu & penanganan kasus ambigu',
    act5Question: {
      id: 'q5-support',
      kicker: '05 / Misi Layanan Pelanggan',
      title: 'Lonjakan 500 Pesan 2 Jam Sebelum Batas Daftar',
      diagramImage: 'act5-career-tiers.webp',
      diagramCaption: 'Peran Anda: AI otomasi triase, petugas tangani kasus ambigu',
      statChips: [
        { label: 'Lonjakan', value: '500 Pesan', tone: 'caution' },
        { label: 'Jendela', value: '2 Jam', tone: 'brand' },
        { label: 'Target', value: 'Cepat & Akurat', tone: 'success' },
      ],
      question: 'Desain kolaborasi AI Automation & petugas mana yang terbaik?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'AI Automation triase & siapkan draf sesuai panduan; petugas tangani kasus ambigu & transfer.',
          isCorrect: true,
        },
        {
          id: 'b',
          label: 'B',
          text: 'Biarkan bot membalas semua keluhan bebas tanpa pedoman resmi.',
          isCorrect: false,
        },
        {
          id: 'c',
          label: 'C',
          text: 'Tutup seluruh kanal chat sampai lonjakan pesan berhenti sendiri.',
          isCorrect: false,
        },
      ],
      correctTitle: 'SLA Cepat Tanpa Korbankan Akurasi!',
      wrongTitle: 'Cepat tapi keliru justru merusak kepercayaan',
      takeaways: [
        'Asisten & otomasi AI mengangkat produktivitas staf pemula hingga +30%.',
        'Kasus ambigu dan verifikasi transfer tetap ditangani tim manusia.',
      ],
      pptSlideTag: 'Slide 5, 9 & 10 PPT · Studi 5.172 Agen Layanan',
    },
  },
]

export const MAX_SCORE = 7

export interface ReadinessProfile {
  title: string
  tagline: string
}

export function getReadinessProfile(score: number): ReadinessProfile {
  if (score >= 6) {
    return {
      title: 'AI-Native Business Strategist',
      tagline: 'Jeli membedakan Predictive, Automation, Agent & titik audit manusia.',
    }
  }
  if (score >= 4) {
    return {
      title: 'Workflow Architect in Progress',
      tagline: 'Fondasi kuat — pertajam audit asumsi bisnis & bukti portofolio di sesi utama.',
    }
  }
  return {
    title: 'Emerging AI Explorer',
    tagline: 'Peta AI sudah terbuka — siap menyambungkan semuanya di studi kasus PT Lentara.',
  }
}

export function buildZoomSummaryText(params: {
  name: string
  institution?: string
  divisionName: string
  score: number
  profileTitle: string
}): string {
  const inst = params.institution?.trim() ? ` (${params.institution.trim()})` : ''
  return `[Pra-Sesi Digitech 2026] Halo! Saya ${params.name}${inst} — Divisi Incaran: ${params.divisionName}. Skor Peta AI: ${params.score}/${MAX_SCORE} (${params.profileTitle}). Siap masuk sesi utama!`
}
