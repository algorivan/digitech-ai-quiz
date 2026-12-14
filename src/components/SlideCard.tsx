import { useState } from 'react'
import { AlertTriangle, ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react'
import {
  ACT1_ERAS,
  ACT2_AI_TYPES,
  ACT3_COMPARE_CARDS,
  ACT4_FRONTIER,
  ACT5_ARCHETYPES,
  type DivisionInfo,
  SLIDE_DESCRIPTIONS,
} from '../data/quizData'
import { DiagramSpotlight } from './DiagramSpotlight'

export type SlideActId = 'act1' | 'act2' | 'act3' | 'act4' | 'act5'

interface SlideCardProps {
  act: SlideActId
  participantName: string
  division: DivisionInfo
  onBack: () => void
  onNext: () => void
}

export function SlideCard({ act, participantName, division, onBack, onNext }: SlideCardProps) {
  const [selectedEraId, setSelectedEraId] = useState(ACT1_ERAS[3].id)
  const [selectedAiTypeId, setSelectedAiTypeId] = useState(ACT2_AI_TYPES[4].id)
  const [selectedSplitSide, setSelectedSplitSide] = useState<'automation' | 'agent'>('automation')

  const selectedEra = ACT1_ERAS.find((e) => e.id === selectedEraId) ?? ACT1_ERAS[0]
  const selectedAiType = ACT2_AI_TYPES.find((t) => t.id === selectedAiTypeId) ?? ACT2_AI_TYPES[0]

  const renderContent = () => {
    if (act === 'act1') {
      return (
        <>
          <div className="slide-header">
            <div className="slide-kicker">
              <span className="slide-kicker-num">01</span>
              <span>/</span>
              <span>4 Era AI Ekonomi &amp; Bisnis</span>
            </div>
            <span className="slide-mode-tag">
              <Sparkles size={12} /> Diagram Evolusi
            </span>
          </div>

          <h2 className="section-title">Dari Prediksi Angka ke AI Agent (2022–2026)</h2>

          <p className="slide-description">{SLIDE_DESCRIPTIONS.act1}</p>

          <div className="era-selector" role="tablist" aria-label="Empat era AI bisnis">
            {ACT1_ERAS.map((era) => {
              const active = era.id === selectedEra.id
              return (
                <button
                  key={era.id}
                  id={`tab-${era.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`era-tab ${active ? 'is-active' : ''}`}
                  onClick={() => setSelectedEraId(era.id)}
                >
                  <div className="era-year">{era.year}</div>
                  <div className="era-name">{era.shortName}</div>
                </button>
              )
            })}
          </div>

          <DiagramSpotlight
            imageName="act1-evolution.webp"
            alt="Diagram evolusi 4 era AI bisnis dari prediksi grafik, chatbot, jalur otomasi, hingga AI Agent otonom"
            badge={`${selectedEra.year} · ${selectedEra.roleBadge}`}
            caption={`${selectedEra.shortName}: ${selectedEra.flow.join('  →  ')}`}
            hotspots={ACT1_ERAS.map((era) => ({
              id: era.id,
              label: `${era.year} ${era.shortName}`,
              xPct: era.xPct,
              yPct: era.yPct,
            }))}
            activeHotspotId={selectedEra.id}
            onSelectHotspot={(id) => setSelectedEraId(id)}
          />

          <div key={selectedEra.id} className="highlight-panel" role="tabpanel">
            <div className="flow-pipeline" aria-label="Alur kerja era terpilih">
              {selectedEra.flow.map((step, i) => (
                <span key={step} style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                  <span className="flow-node">{step}</span>
                  {i < selectedEra.flow.length - 1 && (
                    <span className="flow-arrow-anim" aria-hidden="true">
                      →
                    </span>
                  )}
                </span>
              ))}
            </div>

            <div className="two-col-compact">
              <div className="mini-kv">
                <div className="mini-kv-label">Kasus Ekonomi &amp; Bisnis</div>
                <p className="mini-kv-text">{selectedEra.econHighlight}</p>
              </div>
              <div className="mini-kv">
                <div className="mini-kv-label is-caution">Batas Kunci</div>
                <p className="mini-kv-text">{selectedEra.limitHighlight}</p>
              </div>
            </div>
          </div>
        </>
      )
    }

    if (act === 'act2') {
      return (
        <>
          <div className="slide-header">
            <div className="slide-kicker">
              <span className="slide-kicker-num">02</span>
              <span>/</span>
              <span>Peta 5 Jenis AI di Bisnis</span>
            </div>
            <span className="slide-mode-tag">
              <Sparkles size={12} /> Diagram Interaktif
            </span>
          </div>

          <h2 className="section-title">Klik Tiap Pulau Mesin AI untuk Membandingkan</h2>

          <p className="slide-description">{SLIDE_DESCRIPTIONS.act2}</p>

          <div className="tab-strip" role="tablist" aria-label="Lima jenis AI bisnis">
            {ACT2_AI_TYPES.map((item) => {
              const active = item.id === selectedAiType.id
              return (
                <button
                  key={item.id}
                  id={`ai-type-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`tab-btn ${active ? 'is-active' : ''}`}
                  onClick={() => setSelectedAiTypeId(item.id)}
                >
                  {item.shortName}
                </button>
              )
            })}
          </div>

          <DiagramSpotlight
            imageName="act2-five-types.webp"
            alt="Diagram 5 pulau jenis AI bisnis: Predictive, Generative, Multimodal Reasoning, AI Automation, dan AI Agent"
            badge={`${selectedAiType.shortName} · ${selectedAiType.analogy}`}
            caption={selectedAiType.flowSteps.join('  →  ')}
            hotspots={ACT2_AI_TYPES.map((item) => ({
              id: item.id,
              label: item.shortName,
              xPct: item.xPct,
              yPct: item.yPct,
            }))}
            activeHotspotId={selectedAiType.id}
            onSelectHotspot={(id) => setSelectedAiTypeId(id as typeof selectedAiTypeId)}
          />

          <div key={selectedAiType.id} className="highlight-panel" role="tabpanel">
            <div className="gauges-grid">
              <div className="gauge-box">
                <div className="gauge-top">
                  <span>Otonomi</span>
                  <span className="gauge-val">{selectedAiType.autonomyScore}%</span>
                </div>
                <div className="gauge-track">
                  <div className="gauge-fill" style={{ width: `${selectedAiType.autonomyScore}%` }} />
                </div>
              </div>
              <div className="gauge-box">
                <div className="gauge-top">
                  <span>Kontrol Audit</span>
                  <span className="gauge-val">{selectedAiType.controlScore}%</span>
                </div>
                <div className="gauge-track">
                  <div
                    className="gauge-fill is-emerald"
                    style={{ width: `${selectedAiType.controlScore}%` }}
                  />
                </div>
              </div>
              <div className="gauge-box">
                <div className="gauge-top">
                  <span>Kecepatan</span>
                  <span className="gauge-val">{selectedAiType.speedScore}%</span>
                </div>
                <div className="gauge-track">
                  <div
                    className="gauge-fill is-plum"
                    style={{ width: `${selectedAiType.speedScore}%` }}
                  />
                </div>
              </div>
            </div>

            <ul className="highlight-list">
              {selectedAiType.highlights.map((pt) => (
                <li key={pt}>
                  <span className="highlight-dot" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            <div className="tool-chip-list">
              {selectedAiType.tools2026.map((tool) => (
                <span key={tool} className="tool-chip">
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </>
      )
    }

    if (act === 'act3') {
      return (
        <>
          <div className="slide-header">
            <div className="slide-kicker">
              <span className="slide-kicker-num">03</span>
              <span>/</span>
              <span>AI Automation vs AI Agent</span>
            </div>
            <span className="slide-mode-tag">
              <Sparkles size={12} /> Diagram Perbandingan
            </span>
          </div>

          <h2 className="section-title">Jalur Tetap Automation (Kiri) vs Ekosistem AI Agent (Kanan)</h2>

          <p className="slide-description">{SLIDE_DESCRIPTIONS.act3}</p>

          <DiagramSpotlight
            imageName="act3-automation-vs-agent.webp"
            alt="Diagram perbandingan sisi kiri jalur tetap AI Automation dengan gembok keamanan dan sisi kanan AI Agent otonom dengan gerbang verifikasi manusia"
            badge="Arsitektur Bisnis 2026"
            caption={
              selectedSplitSide === 'automation'
                ? 'Kiri — AI Automation: Jalur A → B → C tetap, presisi tinggi, ideal untuk faktur & CRM'
                : 'Kanan — AI Agent: Dinamis memilih tools (web, grafik, dokumen) dengan gerbang audit sebelum kas'
            }
            hotspots={[
              { id: 'automation', label: 'Kiri: AI Automation', xPct: 25, yPct: 16 },
              { id: 'agent', label: 'Kanan: AI Agent', xPct: 75, yPct: 16 },
            ]}
            activeHotspotId={selectedSplitSide}
            onSelectHotspot={(id) => setSelectedSplitSide(id as 'automation' | 'agent')}
          />

          <div className="compare-3-grid">
            {ACT3_COMPARE_CARDS.map((card) => {
              const highlighted =
                card.id === selectedSplitSide || (card.isHighlighted && selectedSplitSide === 'automation')
              return (
                <div
                  key={card.id}
                  className={`compare-card ${highlighted ? 'is-highlighted' : ''}`}
                >
                  <div>
                    <h3 className="compare-card-title">{card.title}</h3>
                    <div className="compare-card-sub">{card.subtitle}</div>
                  </div>

                  <div>
                    <div className="gauge-top" style={{ marginBottom: '0.2rem' }}>
                      <span>Otonomi</span>
                      <span className="gauge-val">{card.autonomy}%</span>
                    </div>
                    <div className="gauge-track">
                      <div className="gauge-fill" style={{ width: `${card.autonomy}%` }} />
                    </div>
                  </div>

                  <div>
                    <div className="gauge-top" style={{ marginBottom: '0.2rem' }}>
                      <span>Kontrol Audit</span>
                      <span className="gauge-val">{card.control}%</span>
                    </div>
                    <div className="gauge-track">
                      <div className="gauge-fill is-emerald" style={{ width: `${card.control}%` }} />
                    </div>
                  </div>

                  <div className="compare-kv">
                    <span>Kasus Ekonomi &amp; Bisnis</span>
                    {card.econCase}
                  </div>

                  <div className="tool-chip-list" style={{ marginTop: 'auto' }}>
                    {card.tools.map((t) => (
                      <span key={t} className="tool-chip">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          <div className="eco-strip">
            <div className="mini-kv">
              <div className="mini-kv-label">Closed Frontier (Cloud)</div>
              <p className="mini-kv-text">OpenAI · Claude · Gemini — cepat untuk UMKM &amp; riset.</p>
            </div>
            <div className="mini-kv">
              <div className="mini-kv-label">Open-Weight (Self-Hosted)</div>
              <p className="mini-kv-text">DeepSeek · Qwen · Llama — privasi penuh untuk bank/keuangan.</p>
            </div>
          </div>
        </>
      )
    }

    if (act === 'act4') {
      return (
        <>
          <div className="slide-header">
            <div className="slide-kicker">
              <span className="slide-kicker-num">04</span>
              <span>/</span>
              <span>Jagged Frontier (Batas Bergerigi)</span>
            </div>
            <span className="slide-mode-tag">
              <Sparkles size={12} /> Diagram Risiko
            </span>
          </div>

          <h2 className="section-title">Dataran Aman AI vs Jurang Audit Manusia</h2>

          <p className="slide-description">{SLIDE_DESCRIPTIONS.act4}</p>

          <DiagramSpotlight
            imageName="act4-jagged-frontier.webp"
            alt="Diagram Jagged Frontier: sisi kiri dataran mulus zona kuat AI, sisi kanan tebing kristal amber dengan neraca keuangan dan kaca pembesar audit manusia"
            badge="Peta Batas Kemampuan AI"
            caption="Kiri: Proses rutin rapi oleh AI  |  Kanan: Neraca & asumsi bisnis wajib diaudit manusia"
            hotspots={[
              { id: 'safe', label: 'Zona Kuat AI', xPct: 26, yPct: 16 },
              { id: 'audit', label: 'Wajib Audit Manusia', xPct: 75, yPct: 16 },
            ]}
            activeHotspotId="audit"
          />

          <div className="frontier-grid">
            <div className="frontier-col is-inside">
              <h4>
                <CheckCircle2 size={15} /> Zona Kuat AI
              </h4>
              <ul className="frontier-list">
                {ACT4_FRONTIER.safePoints.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="frontier-col is-outside">
              <h4>
                <AlertTriangle size={15} /> Wajib Audit Manusia
              </h4>
              <ul className="frontier-list">
                {ACT4_FRONTIER.auditPoints.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="traps-row">
            {ACT4_FRONTIER.traps.map((trap) => (
              <div key={trap.num} className="trap-item">
                <div className="trap-num">JEBAKAN {trap.num}</div>
                <h4 className="trap-title">{trap.title}</h4>
                <p className="trap-desc">{trap.desc}</p>
              </div>
            ))}
          </div>
        </>
      )
    }

    // act5
    return (
      <>
        <div className="slide-header">
          <div className="slide-kicker">
            <span className="slide-kicker-num">05</span>
            <span>/</span>
            <span>Peran Manusia · {division.name}</span>
          </div>
          <span className="slide-mode-tag">
            <Sparkles size={12} /> Tangga Nilai Karier
          </span>
        </div>

        <h2 className="section-title">
          {participantName}, Mana Posisi Kariermu di Divisi {division.name}?
        </h2>

        <p className="slide-description">{SLIDE_DESCRIPTIONS.act5}</p>

        <DiagramSpotlight
          imageName="act5-career-tiers.webp"
          alt="Diagram 3 tingkat kesiapan karier era AI: Copy-Paster, Tool Collector, dan AI-Native Problem Solver di puncak"
          badge="3 Tingkat Nilai Profesional 2026"
          caption={`Misi berikutnya (${division.name}): ${division.pptDocument}`}
          hotspots={[
            { id: 't1', label: '01 Copy-Paster', xPct: 24, yPct: 84 },
            { id: 't2', label: '02 Tool Collector', xPct: 49, yPct: 24 },
            { id: 't3', label: '03 AI-Native Solver', xPct: 76, yPct: 16 },
          ]}
          activeHotspotId="t3"
        />

        <div className="archetype-grid">
          {ACT5_ARCHETYPES.map((item) => (
            <div
              key={item.name}
              className={`archetype-card ${item.isTarget ? 'is-target' : ''}`}
            >
              <div className="archetype-top">
                <span>{item.level}</span>
                <span>{item.badge}</span>
              </div>
              <h3 className="archetype-name">{item.name}</h3>
              <p className="archetype-desc">{item.point}</p>
            </div>
          ))}
        </div>
      </>
    )
  }

  return (
    <article className="card-stage">
      {renderContent()}
      <div className="btn-row">
        <button type="button" id={`btn-back-${act}`} className="btn btn-secondary" onClick={onBack}>
          <ArrowLeft size={16} />
          Kembali
        </button>
        <button type="button" id={`btn-next-${act}-quiz`} className="btn btn-primary" onClick={onNext}>
          Kuis Babak {act.replace('act', '0')}
          <ArrowRight size={16} />
        </button>
      </div>
    </article>
  )
}
