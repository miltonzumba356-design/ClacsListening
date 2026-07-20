import { useState, useEffect } from 'react'
import { Link, useOutletContext } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Plus, Edit2, Trash2, ArrowUpRight, CalendarDays, RefreshCw, Zap, CheckCircle, AlertCircle } from 'lucide-react'
import CNELogo from '../components/CNELogo'
import { stagger, fadeUp } from '../lib/utils'
import { Card, CardContent, Button, Badge, PageHeader, StatCard, Spinner } from '../components/ui'
import { cneInfo } from '../data/mock'
import { api } from '../api'

function PresenceRing({ score }) {
  const r = 24, circ = 2 * Math.PI * r
  const dash = (score / 100) * circ
  const color = score >= 70 ? '#31A7D8' : '#B8960C'

  return (
    <div className="relative w-14 h-14">
      <svg width="56" height="56" viewBox="0 0 56 56" className="-rotate-90">
        <circle cx="28" cy="28" r={r} fill="none" stroke="#E2E8F0" strokeWidth="5" />
        <motion.circle
          cx="28" cy="28" r={r} fill="none" stroke={color} strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={`${circ} ${circ}`}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: circ - dash }}
          transition={{ duration: 0.9, delay: 0.3, ease: 'easeOut' }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold"
        style={{ color }}>{score}</span>
    </div>
  )
}

const PLATFORM_LABELS = {
  instagram:   { label: 'Instagram', color: '#E1306C' },
  facebook:    { label: 'Facebook',  color: '#1877F2' },
  tiktok:      { label: 'TikTok',    color: '#2D2D2D' },
  twitter:     { label: 'Twitter/X', color: '#1DA1F2' },
  youtube:     { label: 'YouTube',   color: '#FF0000' },
  reddit:      { label: 'Reddit',    color: '#FF4500' },
  google_maps: { label: 'Google',    color: '#34A853' },
}

function ApifyStatusCard({ status, loading }) {
  if (loading) return (
    <div className="mb-6 p-4 rounded-2xl border border-[#E2E8F0] bg-white flex items-center gap-3">
      <Spinner size={16} /> <span className="text-sm text-[#64748B]">A verificar estado do Apify...</span>
    </div>
  )
  if (!status) return null

  const { apify } = status
  if (!apify?.configured) return (
    <div className="mb-6 p-4 rounded-2xl border border-amber-200 bg-amber-50 flex items-center gap-3">
      <AlertCircle size={16} className="text-amber-500 flex-shrink-0" />
      <div>
        <span className="text-sm font-semibold text-amber-800">Apify não configurado</span>
        <span className="text-xs text-amber-600 ml-2">Define APIFY_API_TOKEN no .env para activar o social listening</span>
      </div>
    </div>
  )

  return (
    <div className="mb-6 p-4 rounded-2xl border border-[#BDE3F2] flex items-center gap-4 flex-wrap"
      style={{ background: 'var(--blue-light)' }}>
      <div className="flex items-center gap-2">
        <CheckCircle size={16} className="text-[#31A7D8]" />
        <span className="text-sm font-bold text-[#0D3D52]">Apify activo</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {(apify.platforms_enabled || []).map(p => {
          const plt = PLATFORM_LABELS[p] || { label: p, color: '#64748B' }
          return (
            <span key={p}
              className="text-[10px] px-2 py-0.5 rounded-full font-bold text-white"
              style={{ background: plt.color }}>
              {plt.label}
            </span>
          )
        })}
      </div>
      <div className="ml-auto text-xs text-[#64748B]">
        Colecta a cada {status.collect_interval_minutes} min · max {apify.max_items_per_platform} itens/plataforma
      </div>
    </div>
  )
}

export default function Dashboard() {
  const { projects } = useOutletContext()
  const [collectState, setCollectState] = useState({}) // projectId → 'idle'|'loading'|'done'|'error'
  const [collectMsg, setCollectMsg]     = useState({})
  const [apifyStatus, setApifyStatus]   = useState(null)
  const [statusLoading, setStatusLoading] = useState(true)

  useEffect(() => {
    api.collectStatus()
      .then(s => setApifyStatus(s))
      .catch(() => setApifyStatus(null))
      .finally(() => setStatusLoading(false))
  }, [])

  const triggerCollect = async (project) => {
    const pid = project.id
    setCollectState(s => ({ ...s, [pid]: 'loading' }))
    setCollectMsg(s => ({ ...s, [pid]: '' }))
    try {
      const res = await api.triggerCollect(pid)
      setCollectState(s => ({ ...s, [pid]: 'done' }))
      setCollectMsg(s => ({ ...s, [pid]: res.message || 'Colecta iniciada' }))
      setTimeout(() => setCollectState(s => ({ ...s, [pid]: 'idle' })), 4000)
    } catch (err) {
      setCollectState(s => ({ ...s, [pid]: 'error' }))
      setCollectMsg(s => ({ ...s, [pid]: err.message }))
      setTimeout(() => setCollectState(s => ({ ...s, [pid]: 'idle' })), 4000)
    }
  }

  return (
    <div>
      {/* CNE institutional header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4 p-5 rounded-2xl border flex items-center gap-4"
        style={{ background: 'var(--blue-light)', borderColor: '#BDE3F2' }}
      >
        <div className="flex-shrink-0">
          <CNELogo variant="color" height={36} />
        </div>
        <div className="flex-1">
          <div className="font-bold text-[#0D3D52]">{cneInfo.nome}</div>
          <div className="text-sm text-[#64748B]">
            Presidente: {cneInfo.presidente} · {cneInfo.membros} membros · Eleições {cneInfo.proximasEleicoes}
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold"
          style={{ background: 'var(--gold)', color: 'white' }}>
          <CalendarDays size={14} /> 2027
        </div>
      </motion.div>

      {/* Apify status */}
      <ApifyStatusCard status={apifyStatus} loading={statusLoading} />

      <PageHeader title="Áreas de Monitorização" subtitle={`${projects.length} projectos activos`}>
        <Button as={Link} to="/app/new-project" size="md" variant="primary">
          <Plus size={15} /> Nova área
        </Button>
      </PageHeader>

      {/* KPI strip */}
      <motion.div variants={stagger} initial="hidden" animate="visible"
        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Menções totais',      value: '9.477',  delta: '+22%'  },
          { label: 'Sentimento positivo', value: '72%',    delta: '+6pp'  },
          { label: 'Sentimento neutro',   value: '20%',    delta: '-2pp'  },
          { label: 'Alcance estimado',    value: '8.9M',   delta: '+14%'  },
        ].map((s, i) => (
          <motion.div key={s.label} variants={fadeUp}>
            <StatCard {...s} deltaPositive={i !== 2} />
          </motion.div>
        ))}
      </motion.div>

      {/* Projects table */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible">
        <Card>
          <div className="px-6 py-3 border-b border-[#E2E8F0] flex items-center justify-between">
            <span className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
              Projectos de Monitorização
            </span>
            <span className="text-xs text-[#64748B]">Actualizado há 2 min</span>
          </div>
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#E2E8F0]">
                {['Área', 'Presence Score', 'Menções', 'Estado', 'Colecta', ''].map(h => (
                  <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-[#64748B]">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {projects.map((p, i) => {
                const cState = collectState[p.id] || 'idle'
                const cMsg   = collectMsg[p.id] || ''
                return (
                  <motion.tr
                    key={p.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="border-b border-[#E2E8F0] last:border-0 hover:bg-[#F5F5F5] transition-colors group"
                  >
                    <td className="px-6 py-5">
                      <Link to={`/app/mentions/${p.id}`}
                        className="font-semibold text-[#0D3D52] hover:text-[#31A7D8] transition-colors flex items-center gap-2">
                        {p.name}
                        <ArrowUpRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-[#64748B]">{p.industry}</span>
                        {p.newMentions > 0 && (
                          <Badge variant="gold">+{p.newMentions} novas</Badge>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-5"><PresenceRing score={p.presenceScore} /></td>
                    <td className="px-6 py-5">
                      <span className="text-lg font-bold text-[#0D3D52]">{p.total.toLocaleString('pt')}</span>
                    </td>
                    <td className="px-6 py-5">
                      <Badge variant="blue">Activo</Badge>
                    </td>
                    <td className="px-6 py-5">
                      {cState === 'done' ? (
                        <div className="flex items-center gap-1.5 text-xs text-green-600">
                          <CheckCircle size={13} />
                          <span className="hidden lg:inline">{cMsg || 'Iniciada'}</span>
                        </div>
                      ) : cState === 'error' ? (
                        <div className="flex items-center gap-1.5 text-xs text-red-500">
                          <AlertCircle size={13} />
                          <span className="hidden lg:inline truncate max-w-[120px]">{cMsg}</span>
                        </div>
                      ) : (
                        <button
                          disabled={cState === 'loading'}
                          onClick={() => triggerCollect(p)}
                          className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg border transition-all disabled:opacity-50"
                          style={{
                            borderColor: 'var(--blue-mid)',
                            color: 'var(--blue-dark)',
                            background: 'var(--blue-light)',
                          }}
                        >
                          {cState === 'loading'
                            ? <><Spinner size={11} /> A recolher...</>
                            : <><RefreshCw size={11} /> Recolher</>
                          }
                        </button>
                      )}
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-1.5 rounded-lg hover:bg-[#E4F5FB] text-[#64748B] hover:text-[#31A7D8] transition-colors">
                          <Edit2 size={13} />
                        </button>
                        <button className="p-1.5 rounded-lg hover:bg-[#FBF6E3] text-[#64748B] hover:text-[#B8960C] transition-colors">
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                )
              })}
            </tbody>
          </table>
        </Card>
      </motion.div>

      {/* Partidos quick list */}
      <motion.div variants={fadeUp} initial="hidden" animate="visible" className="mt-6">
        <Card>
          <CardContent className="p-5">
            <div className="text-xs font-bold text-[#64748B] uppercase tracking-wider mb-4">
              Partidos Políticos Monitorizados
            </div>
            <div className="flex flex-wrap gap-2">
              {['MPLA','UNITA','FNLA','CASA-CE','P-NJANGO','PHA','PRS','APN'].map(p => (
                <span key={p}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold border-2 cursor-pointer transition-all hover:scale-105"
                  style={{ borderColor: 'var(--blue-light)', color: 'var(--blue-dark)', background: 'var(--blue-light)' }}>
                  {p}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Plataformas activas — visível se Apify configurado */}
      {apifyStatus?.apify?.configured && (
        <motion.div variants={fadeUp} initial="hidden" animate="visible" className="mt-4">
          <Card>
            <CardContent className="p-5">
              <div className="flex items-center gap-2 mb-4">
                <Zap size={14} className="text-[#31A7D8]" />
                <div className="text-xs font-bold text-[#64748B] uppercase tracking-wider">
                  Plataformas Apify — Social Listening Activo
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {(apifyStatus.apify.platforms_enabled || []).map(p => {
                  const plt = PLATFORM_LABELS[p] || { label: p, color: '#64748B' }
                  return (
                    <div key={p}
                      className="flex items-center gap-2 p-3 rounded-xl border border-[#E2E8F0] bg-white">
                      <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: plt.color }} />
                      <span className="text-xs font-semibold text-[#0D3D52]">{plt.label}</span>
                      <span className="ml-auto text-[10px] text-green-500 font-bold">ON</span>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  )
}
