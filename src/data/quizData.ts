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
  description: string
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
  title: string
  metricBadge: string
  description: string
  prompt: string
  correctTypeId: AiTypeItem['id']
  shortReason: string
}

export interface MatchOptionItem {
  id: AiTypeItem['id']
  letter: string
  label: string
  description: string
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

export const ONBOARDING_DESCRIPTION =
  'Pra-sesi interaktif ini dirancang sebagai pemanasan sebelum sesi utama Webinar Nasional Digitech University. Melalui kombinasi diagram visual, penjelasan singkat, dan kuis studi kasus berbasis cerita nyata, Anda akan memetakan bagaimana AI bekerja di dunia ekonomi dan bisnis—mulai dari model prediksi, chatbot, AI Automation, hingga AI Agent—agar siap masuk ke pembahasan portofolio karier sesuai divisi incaran Anda.'

export const SLIDE_DESCRIPTIONS: Record<'act1' | 'act2' | 'act3' | 'act4' | 'act5', string> = {
  act1: 'Dalam beberapa tahun terakhir, penggunaan AI di dunia ekonomi dan bisnis berkembang pesat dari sekadar alat peramal angka di tabel transaksi, menjadi asisten chat manual, lalu masuk ke jalur kerja otomatis (AI Automation), hingga AI Agent yang mampu mengeksekusi tujuan lintas aplikasi. Klik setiap era di bawah ini untuk memahami alur kerja, contoh kasus bisnis, dan keterbatasannya agar Anda tidak salah memilih solusi di dunia kerja.',
  act2: 'Di dunia profesional, istilah "AI" tidak merujuk pada satu aplikasi chatbot yang sama untuk semua pekerjaan, melainkan lima kategori mesin dengan tingkat otonomi, kendali audit, dan kecepatan yang berbeda-beda. Jelajahi tiap kategori pada peta berikut agar Anda mampu membedakan kapan cukup memakai Predictive AI atau Copilot, dan kapan bisnis memerlukan AI Automation atau AI Agent.',
  act3: 'Kesalahan yang sering terjadi di perusahaan adalah menyamakan AI Automation dengan AI Agent, padahal pola kerja dan profil risikonya sangat berbeda. AI Automation ideal untuk pekerjaan berulang dengan alur tetap (A → B → C) yang butuh konsistensi tinggi, sementara AI Agent cocok untuk target dinamis lintas banyak alat—namun tetap wajib dilengkapi gerbang persetujuan manusia sebelum menyentuh kas, kontrak, atau data sensitif.',
  act4: 'Konsep Jagged Frontier (batas kemampuan yang bergerigi) menjelaskan mengapa AI bisa tampak sangat akurat pada tugas rutin seperti merangkum dokumen atau mengekstrak faktur, tetapi bisa salah fatal ketika menghadapi asumsi pasar nyata, komponen biaya tersembunyi, atau kesalahan berantai. Memahami batas ini membantu Anda mengetahui bagian mana yang aman didelegasikan ke AI dan mana yang mutlak membutuhkan audit manusia.',
  act5: 'Memasuki pasar kerja 2026, perusahaan tidak lagi memberi nilai lebih pada pekerja yang sekadar menyalin mentah jawaban AI (Copy-Paster) atau mengoleksi puluhan nama aplikasi tanpa dampak bisnis (Tool Collector). Peluang karier terbaik dipegang oleh AI-Native Problem Solver—profesional yang menggabungkan keahlian divisinya dengan perancangan alur AI yang terukur, terverifikasi, dan terbukti hasilnya.',
}

export const ACT2_QUIZ_DESCRIPTION =
  'Pada kuis babak ini, Anda akan menghadapi tiga soal studi kasus bisnis dari sektor yang berbeda. Bacalah uraian situasi pada setiap soal dengan saksama, lalu pilih satu jawaban (A, B, C, atau D) yang paling tepat menggambarkan kategori mesin AI untuk menyelesaikan masalah tersebut.'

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
  description:
    'Sebuah perusahaan distributor produk FMCG menerima rata-rata 400 faktur pembelian berformat PDF setiap hari yang harus direkap oleh 12 staf administrasi ke sistem pembukuan. Demi memangkas jam lembur, manajemen memutuskan membelikan langganan ChatGPT Plus untuk seluruh staf. Namun setelah dua bulan berjalan, jam lembur hampir tidak berkurang karena setiap staf tetap harus membuka email, mengunduh PDF, mengunggah file satu per satu ke kolom chat, lalu menyalin ulang hasilnya ke Excel secara manual.',
  diagramImage: 'act1-evolution.webp',
  diagramCaption: 'Bandingkan tahap Chatbot manual vs pipa AI Automation otomatis',
  statChips: [
    { label: 'Beban Harian', value: '400 Faktur PDF', tone: 'brand' },
    { label: 'Tim Admin', value: '12 Staf', tone: 'default' },
    { label: 'Alat Diberikan', value: 'ChatGPT Plus', tone: 'default' },
    { label: 'Hasil 2 Bulan', value: 'Lembur Tetap', tone: 'caution' },
  ],
  question:
    'Berdasarkan cerita operasional di perusahaan distributor tersebut, apa penyebab utama jam lembur tim admin tidak berkurang dan solusi AI apa yang seharusnya dipilih?',
  options: [
    {
      id: 'a',
      label: 'A',
      text: 'Model AI hingga saat ini belum mampu membaca nominal angka rupiah maupun teks faktur dalam bahasa Indonesia.',
      isCorrect: false,
    },
    {
      id: 'b',
      label: 'B',
      text: 'Chatbot masih menuntut staf mengunggah dan menyalin data secara manual 400 kali sehari; kasus rutin bervolume tinggi ini membutuhkan AI Automation lintas aplikasi.',
      isCorrect: true,
    },
    {
      id: 'c',
      label: 'C',
      text: 'Seluruh 12 staf admin seharusnya langsung digantikan sepenuhnya oleh AI Agent otonom tanpa pengawasan maupun pengecekan manusia.',
      isCorrect: false,
    },
    {
      id: 'd',
      label: 'D',
      text: 'Teknologi AI berbasis cloud pada dasarnya tidak kompatibel untuk digunakan pada perusahaan distribusi sektor FMCG.',
      isCorrect: false,
    },
  ],
  correctTitle: 'Tepat! Chat ≠ Alur Otomatis',
  wrongTitle: 'Cek titik macet alurnya!',
  takeaways: [
    'Chatbot mempercepat 1 tugas individual, tetapi gagal menghilangkan bottleneck pengunggahan manual 400 file setiap hari.',
    'Solusi yang tepat adalah AI Automation (misalnya n8n/Make) untuk membaca PDF otomatis ke Excel/ERP, sementara staf fokus mengaudit anomali.',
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
    title: 'Skoring Risiko Kredit UMKM Secara Real-Time',
    metricBadge: '10.000 pengajuan/jam',
    description:
      'Sebuah perusahaan fintech pembiayaan produktif menerima hingga 10.000 pengajuan pinjaman UMKM setiap jam. Tim manajemen risiko membutuhkan sistem yang mampu mengolah data numerik historis—seperti mutasi rekening, tren pemasukan, dan riwayat cicilan—untuk langsung menghitung probabilitas gagal bayar secara konsisten dalam hitungan milidetik.',
    prompt:
      'Berdasarkan kebutuhan pemrosesan data angka historis berskala besar tersebut, jenis mesin AI manakah yang paling tepat dipilih?',
    correctTypeId: 'predictive',
    shortReason: 'Penghitungan skor risiko massal berbasis pola angka historis merupakan kekuatan utama Predictive AI.',
  },
  {
    id: 'm2-invoice',
    sector: 'Keuangan UMKM',
    title: 'Pencatatan Faktur PDF Otomatis & Notifikasi WhatsApp',
    metricBadge: 'Email → Sheet → WA',
    description:
      'Tim keuangan sebuah bisnis distribusi UMKM menerima puluhan hingga ratusan invoice berformat PDF lewat email setiap hari. Mereka ingin setiap file yang masuk otomatis dibaca detail nominalnya, langsung dimasukkan ke baris baru di Google Sheets, lalu mengirimkan pesan peringatan WhatsApp ke manajer keuangan khusus apabila nilai tagihan di atas Rp5 juta.',
    prompt:
      'Karena alur kerjanya berulang dengan pemicu dan aturan perpindahan data lintas aplikasi yang pasti, kategori AI manakah yang paling sesuai?',
    correctTypeId: 'automation',
    shortReason: 'Pemicu tetap yang berulang lintas aplikasi (Email → Sheets → WhatsApp) paling ideal dibangun dengan AI Automation seperti n8n atau Make.',
  },
  {
    id: 'm3-competitor',
    sector: 'Pengembangan Bisnis',
    title: 'Riset Harga & Celah Pasar 12 Situs Kompetitor',
    metricBadge: '12 situs kompetitor',
    description:
      'Tim pengembangan bisnis ditugaskan memantau 12 situs web pesaing setiap minggu untuk membandingkan paket harga, promo terbaru, dan fitur unggulan, lalu menyusun temuan celah pasar minggu ini. Karena tata letak setiap situs berbeda dan informasi bisa tersebar di beberapa halaman, sistem perlu merencanakan langkah penelusuran serta memilih alat risetnya secara fleksibel.',
    prompt:
      'Untuk pekerjaan multi-langkah yang dinamis dan membutuhkan perencanaan serta penggunaan berbagai tools secara mandiri tersebut, jenis AI manakah yang paling cocok?',
    correctTypeId: 'agent',
    shortReason: 'Tugas riset terbuka dengan langkah penelusuran dinamis dan penggunaan banyak tools secara mandiri merupakan wilayah AI Agent.',
  },
]

export const ACT2_MATCH_OPTIONS: MatchOptionItem[] = [
  {
    id: 'predictive',
    letter: 'A',
    label: 'Predictive AI',
    description: 'Model machine learning untuk menghitung skor risiko dan memprediksi angka dari data tabel historis.',
  },
  {
    id: 'generative',
    letter: 'B',
    label: 'Generative Copilot',
    description: 'Asisten berbasis prompt manual untuk membantu menyusun draf teks, ringkasan dokumen, atau rumus kerja.',
  },
  {
    id: 'automation',
    letter: 'C',
    label: 'AI Automation',
    description: 'Alur kerja otomatis tetap (trigger → ekstrak/proses → update sistem) untuk tugas rutin lintas aplikasi.',
  },
  {
    id: 'agent',
    letter: 'D',
    label: 'AI Agent',
    description: 'Sistem otonom berbasis tujuan yang menyusun rencana, memakai berbagai tools, dan mengevaluasi langkahnya sendiri.',
  },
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
  description:
    'Sebuah penyelenggara pelatihan online menerima sekitar 300 tiket permintaan refund setiap bulan dengan nominal antara Rp100.000 hingga Rp500.000 per peserta. Setiap pengajuan memuat data sensitif berupa bukti transfer, nomor rekening, dan identitas pendaftar. Manajemen ingin proses penyortiran tiket menjadi jauh lebih cepat tanpa membuka celah salah transfer, pencairan ganda, ataupun kebocoran data pribadi peserta.',
  diagramImage: 'act3-automation-vs-agent.webp',
  diagramCaption: 'Perhatikan gerbang verifikasi manusia di depan brankas kas',
  statChips: [
    { label: 'Volume', value: '300 Tiket / bln', tone: 'brand' },
    { label: 'Nilai Refund', value: 'Rp100rb–500rb', tone: 'default' },
    { label: 'Risiko', value: 'Kas & Data Pribadi', tone: 'caution' },
  ],
  question:
    'Melihat volume tiket dan risiko keamanan kas serta privasi data di atas, rancangan arsitektur AI manakah yang paling aman dan profesional untuk diterapkan?',
  options: [
    {
      id: 'a',
      label: 'A',
      text: 'Memberikan akses transfer rekening bank langsung kepada AI Agent agar setiap permintaan refund langsung cair otomatis dalam 10 detik tanpa persetujuan staf.',
      isCorrect: false,
    },
    {
      id: 'b',
      label: 'B',
      text: 'Menggunakan AI Automation untuk menyortir tiket dan memeriksa kelengkapan bukti secara otomatis, sementara tim keuangan tetap memegang verifikasi akhir dan tombol transfer dana.',
      isCorrect: true,
    },
    {
      id: 'c',
      label: 'C',
      text: 'Mengunggah seluruh file mutasi bank, nomor rekening, dan foto KTP peserta ke layanan chatbot publik gratis agar dirangkum secara manual.',
      isCorrect: false,
    },
    {
      id: 'd',
      label: 'D',
      text: 'Menolak seluruh penggunaan teknologi AI dan mewajibkan staf merekap 300 tiket refund secara manual di buku tulis agar terasa aman.',
      isCorrect: false,
    },
  ],
  correctTitle: 'Tepat! Otomasi Terbatas + Human-in-the-Loop',
  wrongTitle: 'Hati-hati risiko kas & privasi!',
  takeaways: [
    'Otomatiskan pekerjaan penyortiran dan pemeriksaan kelengkapan berkas dengan AI Automation untuk memangkas waktu proses.',
    'Keputusan pencairan uang dan pengelolaan data sensitif wajib memiliki gerbang verifikasi manusia (human-in-the-loop).',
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
  description:
    'Seorang calon pengusaha meminta bantuan AI Agent untuk menyusun proyeksi kelayakan bisnis kedai kopi baru di dekat kampus. Dengan gaya bahasa yang sangat meyakinkan, AI Agent memproyeksikan penjualan 1.500 gelas per bulan (50 gelas per hari) seharga Rp20.000 sehingga menghasilkan omzet Rp30 juta, lalu hanya menguranginya dengan biaya sewa lapak Rp6 juta untuk mengklaim laba bersih Rp24 juta per bulan dan langsung menyarankan ekspansi ke 3 cabang.',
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
  question:
    'Meskipun perhitungan perkalian dan pengurangan AI tersebut 100% benar secara matematis, celah analisis bisnis paling fatal apakah yang terlewat dari laporan itu?',
  options: [
    {
      id: 'a',
      label: 'A',
      text: 'Harga jual Rp20.000 per gelas terlalu bulat sehingga model AI kesulitan melakukan perhitungan margin yang presisi.',
      isCorrect: false,
    },
    {
      id: 'b',
      label: 'B',
      text: 'Komponen biaya variabel dan operasional penting (bahan baku kopi, gelas, listrik, gaji barista) tidak dimasukkan, serta asumsi penjualan 50 gelas/hari belum pernah diuji di pasar nyata.',
      isCorrect: true,
    },
    {
      id: 'c',
      label: 'C',
      text: 'Laporan kelayakan bisnis dari AI Agent tersebut belum disajikan bersama grafik batang 3D berwarna agar menarik dibaca investor.',
      isCorrect: false,
    },
    {
      id: 'd',
      label: 'D',
      text: 'Biaya sewa lapak sebesar Rp6.000.000 seharusnya tidak perlu dimasukkan ke dalam perhitungan laporan laba rugi bulan pertama.',
      isCorrect: false,
    },
  ],
  correctTitle: 'Audit Tajam! Aritmetika Benar ≠ Bisnis Untung',
  wrongTitle: 'Cek ulang pos biaya yang hilang pada struk!',
  takeaways: [
    'Omzet dikurangi biaya sewa bukanlah laba bersih — harga pokok penjualan (COGS) dan biaya operasional wajib dihitung lengkap.',
    'Target volume penjualan 50 gelas per hari harus dibuktikan lewat uji permintaan pasar, bukan diterima mentah dari asumsi AI.',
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
      description:
        'Sebagai staf magang di divisi Pengembangan Bisnis, Anda diminta direktur menyiapkan tabel perbandingan paket dari 15 kompetitor beserta rekomendasi tarif produk baru hanya dalam waktu 24 jam. Data tersebut akan langsung dipakai untuk rapat penentuan harga dan perhitungan titik impas perusahaan minggu depan.',
      diagramImage: 'act5-career-tiers.webp',
      diagramCaption: 'Peran Anda: AI mengumpulkan, manusia memverifikasi & memodelkan harga',
      statChips: [
        { label: 'Objek', value: '15 Kompetitor', tone: 'brand' },
        { label: 'Tenggat', value: '24 Jam', tone: 'caution' },
        { label: 'Output', value: 'Rekomendasi Tarif', tone: 'success' },
      ],
      question:
        'Dalam situasi tenggat ketat tersebut, langkah kerja manakah yang paling menunjukkan kualitas seorang AI-Native Problem Solver?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Meminta chatbot langsung mengarang estimasi daftar harga 15 pesaing berdasarkan ingatan model, lalu segera mengirimkannya ke direktur tanpa pengecekan.',
          isCorrect: false,
        },
        {
          id: 'b',
          label: 'B',
          text: 'Memanfaatkan AI Agent untuk menghimpun data dari situs resmi kompetitor, lalu Anda memverifikasi tanggal serta tarif aslinya dan menguji perhitungan titik impas sebelum merekomendasikan harga.',
          isCorrect: true,
        },
        {
          id: 'c',
          label: 'C',
          text: 'Menghabiskan sebagian besar waktu untuk mempercantik template desain slide presentasi sambil menunda verifikasi data harga kompetitor.',
          isCorrect: false,
        },
        {
          id: 'd',
          label: 'D',
          text: 'Menolak penggunaan AI sama sekali dan menyalin manual seluruh halaman web 15 pesaing satu per satu hingga melewati tenggat 24 jam.',
          isCorrect: false,
        },
      ],
      correctTitle: 'Siap Unggul di Pengembangan Bisnis!',
      wrongTitle: 'Ingat batas tugas AI vs Auditor Manusia',
      takeaways: [
        'AI Agent mempercepat pengumpulan data 15 pesaing dari hitungan hari menjadi menit.',
        'Keputusan rekomendasi tarif tetap wajib berbasis verifikasi sumber asli dan simulasi titik impas oleh manusia.',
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
      description:
        'Menjelang penutupan buku bulanan, tim Keuangan & Akuntansi harus merekonsiliasi 250 kuitansi operasional sekaligus menyiapkan simulasi arus kas jika biaya bahan baku naik 20% bulan depan. Laporan ini harus bebas dari kesalahan rumus serta tetap menjaga kerahasiaan data keuangan internal perusahaan.',
      diagramImage: 'act5-career-tiers.webp',
      diagramCaption: 'Peran Anda: AI otomasi input, akuntan audit rumus & kas',
      statChips: [
        { label: 'Dokumen', value: '250 Kuitansi', tone: 'brand' },
        { label: 'Skenario', value: 'Biaya +20%', tone: 'caution' },
        { label: 'Standar', value: '0 Error Rumus', tone: 'success' },
      ],
      question:
        'Pembagian kerja antara sistem AI dan staf keuangan manakah yang paling kredibel, akurat, dan aman secara tata kelola?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Menggunakan AI Automation di lingkungan aman untuk merekap 250 kuitansi ke spreadsheet dan menyiapkan draf skenario, lalu Anda menghitung ulang rumus utama serta memeriksa transaksi bernilai besar.',
          isCorrect: true,
        },
        {
          id: 'b',
          label: 'B',
          text: 'Membiarkan sistem AI menyusun laporan sekaligus menyetujui pencairan dana operasional secara otomatis tanpa audit rumus.',
          isCorrect: false,
        },
        {
          id: 'c',
          label: 'C',
          text: 'Mengunggah seluruh file daftar gaji karyawan, mutasi kas, dan nomor rekening perusahaan ke chatbot publik gratis agar cepat selesai.',
          isCorrect: false,
        },
        {
          id: 'd',
          label: 'D',
          text: 'Menggunakan angka perkiraan rata-rata yang dibuat chatbot untuk menggantikan 250 kuitansi fisik agar tidak perlu melakukan rekonsiliasi.',
          isCorrect: false,
        },
      ],
      correctTitle: 'Standar Profesional Keuangan Era AI!',
      wrongTitle: 'Rumus & kerahasiaan data tidak boleh dilepas',
      takeaways: [
        'AI Automation memangkas jam kerja input ratusan kuitansi secara signifikan.',
        'Akuntan tetap memegang kendali atas validasi rumus, satuan angka, kerahasiaan data, dan persetujuan kas.',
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
      description:
        'Divisi Pemasaran & Pertumbuhan mendapat target mendatangkan 500 peserta berbayar dalam 30 hari dengan anggaran iklan yang sangat ketat. Setiap rupiah biaya akuisisi (CAC) harus terpantau agar tidak terbuang pada pesan promosi yang tidak menghasilkan pendaftar, sekaligus menjaga reputasi merek dari klaim iklan yang menyesatkan.',
      diagramImage: 'act5-career-tiers.webp',
      diagramCaption: 'Peran Anda: AI percepat variasi & tracking, Anda jaga klaim & CAC',
      statChips: [
        { label: 'Target', value: '500 Peserta', tone: 'brand' },
        { label: 'Durasi', value: '30 Hari', tone: 'caution' },
        { label: 'Metrik', value: 'Biaya / Bayar', tone: 'success' },
      ],
      question:
        'Strategi pemanfaatan AI manakah yang paling efektif menghasilkan pertumbuhan peserta sekaligus menjaga keamanan reputasi dan anggaran iklan?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Menjadwalkan publikasi otomatis 50 iklan buatan AI berisi klaim sensasional seperti "pasti sukses 100%" tanpa meninjau kesesuaian produk maupun aturan iklan.',
          isCorrect: false,
        },
        {
          id: 'b',
          label: 'B',
          text: 'Memanfaatkan AI untuk membuat variasi copy kampanye dan mengotomasi laporan konversi harian, sementara Anda memverifikasi klaim pesan serta mengatur alokasi budget berdasarkan biaya per peserta berbayar.',
          isCorrect: true,
        },
        {
          id: 'c',
          label: 'C',
          text: 'Membuat satu poster promosi secara manual lalu menayangkannya selama 30 hari penuh tanpa pernah melacak jumlah peserta yang benar-benar membayar.',
          isCorrect: false,
        },
        {
          id: 'd',
          label: 'D',
          text: 'Menyerahkan seluruh anggaran iklan ke AI untuk membeli ribuan tayangan di kanal acak demi mengejar jumlah like tanpa mengukur pendaftaran.',
          isCorrect: false,
        },
      ],
      correctTitle: 'Pola Pikir Growth Marketer Modern!',
      wrongTitle: 'Klaim promosi & budget iklan tanggung jawab manusia',
      takeaways: [
        'AI sangat kuat untuk mempercepat variasi pesan kampanye dan memantau rasio konversi secara berkala.',
        'Keputusan klaim promosi dan belanja iklan tetap harus dikendalikan manusia berbasis bukti peserta berbayar.',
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
      description:
        'Dua hari sebelum portal registrasi besar dibuka ke publik, tim Operasional menerima 180 catatan kendala dari uji coba internal. Sebagian besar laporan berupa masalah tampilan ringan, tetapi di antara ratusan catatan tersebut terselip kasus kegagalan pembayaran yang berpotensi melumpuhkan transaksi ribuan pengguna pada hari-H.',
      diagramImage: 'act5-career-tiers.webp',
      diagramCaption: 'Peran Anda: AI kelompokkan pola, Anda uji alur paling fatal',
      statChips: [
        { label: 'Log Masuk', value: '180 Kendala', tone: 'brand' },
        { label: 'Risiko', value: 'Gagal Bayar', tone: 'caution' },
        { label: 'Target', value: 'Zero Downtime', tone: 'success' },
      ],
      question:
        'Bagaimana cara terbaik mengombinasikan kemampuan AI dan pengujian tim operasional agar hari-H registrasi berjalan bebas hambatan?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Menggunakan AI untuk mengelompokkan 180 catatan kendala berdasarkan pola dan tingkat keparahan, lalu tim operasional menguji ulang langsung alur pembayaran yang gagal serta memprioritaskan perbaikan bug paling fatal.',
          isCorrect: true,
        },
        {
          id: 'b',
          label: 'B',
          text: 'Menganggap sistem sudah cukup aman untuk diluncurkan karena 90% uji coba berjalan lancar dan mengabaikan 10% kasus gagal bayar.',
          isCorrect: false,
        },
        {
          id: 'c',
          label: 'C',
          text: 'Menghapus catatan kendala yang hanya muncul satu atau dua kali dari tabel rekap agar laporan kesiapan kepada pimpinan terlihat bersih.',
          isCorrect: false,
        },
        {
          id: 'd',
          label: 'D',
          text: 'Meminta chatbot menulis surat pernyataan bahwa sistem siap dipakai tanpa melakukan uji ulang langsung pada alur pembayaran.',
          isCorrect: false,
        },
      ],
      correctTitle: 'Naluri Operasional Sadar Risiko Sistemik!',
      wrongTitle: '1 bug langka bisa melumpuhkan seluruh acara',
      takeaways: [
        'AI mempercepat pengelompokan ratusan log mentah sehingga pola kendala terlihat dalam hitungan menit.',
        'Prioritas perbaikan harus ditentukan berdasarkan dampak fatal (seperti gagal bayar) dan dibuktikan lewat uji ulang langsung oleh manusia.',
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
      description:
        'Divisi Akademik & Produk perlu menyusun 60 soal studi kasus ekonomi dan bisnis berbasis kisi-kisi resmi untuk asesmen nasional dalam waktu terbatas. Kredibilitas lembaga sangat bergantung pada ketepatan kunci jawaban hitungan, kejelasan konteks kasus, serta keseimbangan tingkat kesulitan agar ujian berlangsung adil.',
      diagramImage: 'act5-career-tiers.webp',
      diagramCaption: 'Peran Anda: AI percepat draf, Anda kalibrasi kunci & kesulitan',
      statChips: [
        { label: 'Target', value: '60 Soal Kasus', tone: 'brand' },
        { label: 'Acuan', value: 'Kisi-Kisi Resmi', tone: 'default' },
        { label: 'Kunci', value: '100% Teruji', tone: 'success' },
      ],
      question:
        'Alur produksi soal manakah yang paling tepat untuk menghemat waktu pengerjaan tanpa mengorbankan mutu akademik?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Menyalin langsung 60 soal beserta kunci jawaban hasil keluaran AI ke portal ujian resmi tanpa verifikasi ulang.',
          isCorrect: false,
        },
        {
          id: 'b',
          label: 'B',
          text: 'Menggunakan AI untuk mempercepat penyusunan draf soal sesuai kisi-kisi resmi, lalu Anda menguji ulang seluruh kunci hitungan, akurasi konteks ekonomi, dan kalibrasi tingkat kesulitannya.',
          isCorrect: true,
        },
        {
          id: 'c',
          label: 'C',
          text: 'Membiarkan AI Agent membuat dan langsung mempublikasikan soal ke peserta ujian secara otomatis tanpa peninjauan tim akademik.',
          isCorrect: false,
        },
        {
          id: 'd',
          label: 'D',
          text: 'Mengubah seluruh soal studi kasus menjadi soal hafalan definisi singkat agar tidak perlu memeriksa perhitungan angka.',
          isCorrect: false,
        },
      ],
      correctTitle: 'Cepat Diproduksi, Terjaga Kredibilitasnya!',
      wrongTitle: 'Kunci jawaban & kalibrasi kesulitan wajib diuji manusia',
      takeaways: [
        'AI unggul sebagai akselerator pembuatan draf variasi studi kasus sesuai kisi-kisi.',
        'Pengujian kunci hitungan dan kalibrasi tingkat kesulitan oleh tim akademik menjaga kepercayaan peserta.',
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
      description:
        'Dua jam menjelang penutupan pendaftaran acara nasional, kanal WhatsApp dan helpdesk divisi Layanan Pelanggan dibanjiri 500 pesan sekaligus. Pertanyaan yang masuk sangat beragam—mulai dari pertanyaan rutin soal jadwal dan tautan daftar, hingga kasus krusial seperti bukti transfer ganda dan kesalahan nominal yang butuh ketelitian tinggi.',
      diagramImage: 'act5-career-tiers.webp',
      diagramCaption: 'Peran Anda: AI otomasi triase, petugas tangani kasus ambigu',
      statChips: [
        { label: 'Lonjakan', value: '500 Pesan', tone: 'caution' },
        { label: 'Jendela', value: '2 Jam', tone: 'brand' },
        { label: 'Target', value: 'Cepat & Akurat', tone: 'success' },
      ],
      question:
        'Desain kolaborasi antara AI Automation dan petugas layanan pelanggan manakah yang paling efektif menjaga kecepatan respons sekaligus akurasi?',
      options: [
        {
          id: 'a',
          label: 'A',
          text: 'Menggunakan AI Automation untuk menyortir kategori pesan dan menyiapkan draf balasan pertanyaan rutin sesuai panduan resmi, sementara petugas fokus menangani kasus ambigu serta verifikasi bukti transfer.',
          isCorrect: true,
        },
        {
          id: 'b',
          label: 'B',
          text: 'Membiarkan bot AI membalas semua 500 keluhan secara bebas tanpa panduan resmi dan tanpa jalur eskalasi ke petugas.',
          isCorrect: false,
        },
        {
          id: 'c',
          label: 'C',
          text: 'Menutup sementara seluruh kanal layanan pelanggan hingga tenggat pendaftaran lewat agar antrean pesan berhenti sendiri.',
          isCorrect: false,
        },
        {
          id: 'd',
          label: 'D',
          text: 'Mengirimkan satu balasan massal generik yang sama ke semua 500 pengirim meskipun keluhan mereka menyangkut kegagalan transfer.',
          isCorrect: false,
        },
      ],
      correctTitle: 'SLA Cepat Tanpa Korbankan Akurasi!',
      wrongTitle: 'Cepat tapi keliru justru merusak kepercayaan',
      takeaways: [
        'Triase otomatis dan asisten draf AI terbukti mampu mengangkat produktivitas staf layanan pelanggan secara nyata.',
        'Kasus ambigu, komplain sensitif, dan verifikasi pembayaran tetap membutuhkan penanganan petugas manusia.',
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
