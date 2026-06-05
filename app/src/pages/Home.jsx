import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  BarChart2, Bell, MessageSquare, TrendingUp, Globe, Shield,
  ChevronRight, Zap, CalendarDays, Landmark,
  Mail, Phone, ExternalLink, Star
} from 'lucide-react'
import { fadeUp, stagger } from '../lib/utils'
import { Button, Card, CardContent } from '../components/ui'
import { cneInfo } from '../data/mock'
import CNELogo from '../components/CNELogo'
import { ShuffleGrid } from '../components/ui/shuffle-grid'
import { Footer } from '../components/ui/modem-animated-footer'
import { Gallery4 } from '../components/ui/gallery4'
import { ContainerScroll } from '../components/ui/container-scroll-animation'

const FEATURES = [
  { icon: Bell,          title: 'Alertas em Tempo Real',      desc: 'Recebe notificações imediatas sobre menções à CNE e ao processo eleitoral em todas as fontes angolanas.' },
  { icon: MessageSquare, title: 'Feed de Menções Eleitorais', desc: 'Imprensa, Facebook, TikTok e Twitter — todas as menções ao processo eleitoral num único painel.' },
  { icon: TrendingUp,    title: 'IA com Contexto Angolano',  desc: 'Análise de sentimento treinada em português angolano. Identifica desinformação e discurso sobre eleições.' },
  { icon: Globe,         title: 'Fontes Angolanas',           desc: 'Jornal de Angola, Novo Jornal, VOA, Club-K, Expansão — cobertura completa da imprensa nacional.' },
  { icon: BarChart2,     title: 'Relatórios Institucionais',  desc: 'Relatórios diários gerados por IA sobre a percepção pública do processo eleitoral.' },
  { icon: Shield,        title: 'Análise Partidária',         desc: 'Monitoriza como cada partido é mencionado e percecionado pela opinião pública angolana.' },
]

const GALLERY_ITEMS = [
  {
    id: 'preparativos-2027',
    title: 'Preparativos 2027',
    description: 'Actividades institucionais de preparação para o próximo ciclo eleitoral.',
    href: '#eleições2027',
    image: '/cne-images/cne-16.png',
  },
  {
    id: 'sessao-plenaria',
    title: 'Sessões plenárias',
    description: 'Deliberações e acompanhamento interno dos principais processos eleitorais.',
    href: '#eleições2027',
    image: '/cne-images/cne-01.png',
  },
  {
    id: 'material-eleitoral',
    title: 'Material eleitoral',
    description: 'Apresentação e validação de meios operacionais para as eleições gerais.',
    href: '#eleições2027',
    image: '/cne-images/cne-03.png',
  },
  {
    id: 'encontros-institucionais',
    title: 'Encontros institucionais',
    description: 'Coordenação com entidades nacionais e parceiros do processo eleitoral.',
    href: '#funcionalidades',
    image: '/cne-images/cne-06.png',
  },
  {
    id: 'observacao-eleitoral',
    title: 'Observação eleitoral',
    description: 'Participação da CNE em missões e iniciativas de cooperação eleitoral.',
    href: '#eleições2027',
    image: '/cne-images/cne-11.png',
  },
  {
    id: 'sede-cne',
    title: 'Sede da CNE',
    description: 'Estrutura institucional de apoio à organização dos processos eleitorais.',
    href: '#eleições2027',
    image: '/cne-images/cne-13.png',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden font-sans">

      {/* NAV */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-sm border-b border-[#E2E8F0]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <CNELogo variant="color" height={36} />
          <div className="hidden md:flex gap-8">
            {['Funcionalidades', 'Eleições 2027', 'Partidos', 'Notícias'].map(n => (
              <a key={n} href={`#${n.toLowerCase().replace(' ', '')}`}
                className="text-sm text-[#64748B] hover:text-[#31A7D8] transition-colors">{n}</a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="text-sm text-[#64748B] font-medium hover:text-[#0D3D52]">Entrar</Link>
            <Link to="/login">
              <Button size="sm" variant="primary" className="rounded-full">Aceder ao sistema</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="pt-32 pb-20 px-6 text-center" style={{ background: 'linear-gradient(180deg,#fff 0%,#F5F5F5 100%)' }}>
        <div className="max-w-4xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.15 }}
              className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full mb-6 border"
              style={{ color: '#8A6E08', background: '#FBF6E3', borderColor: '#D4B44A' }}>
              <Landmark size={13} />
              Comissão Nacional Eleitoral · Angola · Eleições Gerais 2027
            </motion.div>

            <h1 className="text-5xl md:text-[60px] font-extrabold leading-[1.1] tracking-tight mb-6"
              style={{ color: 'var(--blue-dark)' }}>
              Monitorização do<br />
              <span style={{ color: 'var(--blue)' }}>Discurso Eleitoral</span>
              <br />
              <span style={{ color: 'var(--gold)' }}>em Angola</span>
            </h1>

            <p className="text-lg text-[#64748B] max-w-2xl mx-auto mb-10 leading-relaxed">
              Sistema de social listening institucional da CNE Angola. Acompanha em tempo real o que a imprensa e as redes sociais dizem sobre o processo eleitoral, os partidos e as eleições de 2027.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/login">
                <Button variant="primary" size="lg" className="rounded-full">
                  Aceder ao painel <ChevronRight size={16} />
                </Button>
              </Link>
              <a href="#funcionalidades">
                <Button variant="outline" size="lg" className="rounded-full">Saber mais</Button>
              </a>
            </div>
          </motion.div>

          {/* App preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-12"
          >
            <ContainerScroll>
              <div className="h-8 flex items-center px-4 gap-2" style={{ background: 'var(--blue-dark)' }}>
                {[0.6, 0.4, 0.7].map((o, i) => (
                  <div key={i} className="w-3 h-3 rounded-full" style={{ background: `rgba(184,150,12,${o})` }} />
                ))}
                <span className="ml-3 text-xs text-white/40 font-mono">sistema.cne.ao · Monitorização Eleitoral</span>
              </div>
              <AppPreview />
            </ContainerScroll>
          </motion.div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16" style={{ background: 'var(--blue-dark)' }}>
        <motion.div
          variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
          className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            ['2027', 'Próximas eleições'],
            ['17',   'Membros da CNE'],
            ['8',    'Partidos registados'],
            ['73',   'Páginas de notícias'],
          ].map(([v, l]) => (
            <motion.div key={l} variants={fadeUp} className="text-center">
              <div className="text-4xl font-black mb-1" style={{ color: 'var(--gold)' }}>{v}</div>
              <div className="text-sm text-white/50">{l}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* FEATURES */}
      <section id="funcionalidades" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="text-center mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-1.5 rounded-full mb-4"
              style={{ background: 'var(--blue-light)', color: 'var(--blue)' }}>
              <Zap size={12} /> Funcionalidades do sistema
            </div>
            <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--blue-dark)' }}>
              Tudo o que a CNE precisa
            </h2>
            <p className="text-[#64748B] text-lg max-w-lg mx-auto">
              Construído especificamente para o contexto eleitoral angolano.
            </p>
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map(f => (
              <motion.div key={f.title} variants={fadeUp}>
                <Card hover className="h-full">
                  <CardContent className="p-7">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                      style={{ background: 'var(--blue-light)', color: 'var(--blue)' }}>
                      <f.icon size={22} />
                    </div>
                    <h3 className="font-bold text-[#0D3D52] mb-2">{f.title}</h3>
                    <p className="text-sm text-[#64748B] leading-relaxed">{f.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ELEICOES 2027 */}
      <section id="eleições2027" className="py-24 px-6" style={{ background: 'var(--bg)' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-[0.72fr_1.28fr] gap-12 items-center">
            <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="space-y-8">
              <motion.div variants={fadeUp}>
                <div className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-1.5 rounded-full mb-4"
                  style={{ background: 'var(--gold-light)', color: 'var(--gold-dark)' }}>
                  <CalendarDays size={13} />
                  Eleições Gerais 2027
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight" style={{ color: 'var(--blue-dark)' }}>
                  Estado actual dos preparativos
                </h2>
                <p className="text-[#64748B] text-lg leading-relaxed max-w-lg">
                  Acompanha os marcos do calendário eleitoral e os preparativos institucionais para o ciclo de 2027, com foco visual nas actividades da CNE.
                </p>
                <a
                  href={`https://${cneInfo.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#0E6B8F]"
                  style={{ background: 'var(--blue)' }}
                >
                  Saiba mais
                  <ExternalLink size={16} />
                </a>
              </motion.div>
            </motion.div>

            <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}
              className="lg:-mr-8">
              <ShuffleGrid />
            </motion.div>
          </div>
        </div>
      </section>

      {/* LIDERANÇA */}
      <section className="py-24 px-6" style={{ background: 'var(--blue-dark)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 mx-auto"
              style={{ background: 'var(--gold)', border: '4px solid rgba(255,255,255,0.15)' }}>
              <Landmark size={32} color="white" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-2">{cneInfo.presidente}</h2>
            <p className="text-white/50 mb-2">Ph.D. · Juiz de Direito</p>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-8"
              style={{ background: 'rgba(184,150,12,0.2)', color: 'var(--gold)' }}>
              <Star size={13} />
              Presidente da CNE · Em funcoes desde 19 de Fevereiro de 2020
            </div>
            <blockquote className="text-lg text-white/80 leading-relaxed max-w-2xl mx-auto italic">
              "{cneInfo.missao}"
            </blockquote>
            <p className="text-sm text-white/40 mt-4">Art. 107º da Constituicao da Republica de Angola</p>
          </motion.div>
        </div>
      </section>

      <Gallery4
        title="Actividade institucional da CNE"
        description="Registos visuais dos preparativos, encontros e acções de coordenação que sustentam o processo eleitoral em Angola."
        items={GALLERY_ITEMS}
      />

      {/* FOOTER */}
      <Footer
        brandName="CNE Angola"
        brandDescription={`${cneInfo.sede}. Sistema institucional de monitorização do discurso eleitoral e da percepção pública em Angola.`}
        navLinks={[
          { label: 'Funcionalidades', href: '#funcionalidades' },
          { label: 'Eleições 2027', href: '#eleições2027' },
          { label: 'Partidos', href: '#partidos' },
          { label: 'Notícias', href: '#notícias' },
          { label: 'Entrar', href: '/login' },
        ]}
        socialLinks={[
          { icon: <Mail size={22} />, href: `mailto:${cneInfo.email}`, label: 'Email' },
          { icon: <Phone size={22} />, href: `tel:${cneInfo.telefone.replace(/\s/g, '')}`, label: 'Telefone' },
          { icon: <Globe size={22} />, href: `https://${cneInfo.website}`, label: 'Website' },
          { icon: <ExternalLink size={22} />, href: `https://${cneInfo.facebook}`, label: 'Facebook' },
        ]}
        brandIcon={
          <img
            src="/footer.png"
            alt="CNE Angola"
            className="h-12 w-12 object-contain sm:h-16 sm:w-16 md:h-20 md:w-20"
          />
        }
      />
    </div>
  )
}

function AppPreview() {
  return (
    <div className="flex" style={{ background: '#F5F5F5', minHeight: 340 }}>
      <div className="w-44 flex-shrink-0 p-4" style={{ background: 'var(--sidebar)' }}>
        <div className="mb-4 flex items-center">
          <img src="/cne-logo-transparent.png" alt="CNE"
            style={{ height: 22, width: 'auto', filter: 'brightness(0) invert(1)' }} />
        </div>
        <div className="space-y-1">
          {['CNE Angola','Eleicoes 2027','Partidos'].map((m, i) => (
            <div key={m} className="px-2 py-1.5 rounded-lg text-[10px] font-medium"
              style={i === 0 ? { background: 'var(--blue)', color: '#fff' } : { color: 'rgba(255,255,255,0.45)' }}>
              {m}
            </div>
          ))}
        </div>
        <div className="mt-3 pt-3 border-t border-white/10 space-y-1">
          {['Mencoes','Analise','Comparacao','Relatorios'].map((m, i) => (
            <div key={m} className="px-2 py-1 rounded text-[10px]"
              style={i === 0 ? { color: 'var(--gold)' } : { color: 'rgba(255,255,255,0.35)' }}>{m}</div>
          ))}
        </div>
      </div>
      <div className="flex-1 p-5">
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[['Mencoes','2.847','#31A7D8'],['Positivas','72%','#1DB865'],['Eleicoes 2027','2027','#B8960C']].map(([l,v,c]) => (
            <div key={l} className="bg-white rounded-xl p-3 border border-[#E2E8F0]">
              <div className="text-[10px] text-[#64748B] mb-1">{l}</div>
              <div className="text-lg font-bold" style={{ color: c }}>{v}</div>
            </div>
          ))}
        </div>
        <div className="bg-white rounded-xl p-4 border border-[#E2E8F0] mb-3">
          <div className="text-[10px] font-semibold text-[#64748B] mb-3">Volume de mencoes</div>
          <div className="flex items-end gap-1.5 h-12">
            {[40,55,48,72,65,82,74,90,95].map((h, i) => (
              <div key={i} className="flex-1 rounded-sm"
                style={{ height: `${h}%`, background: i === 8 ? 'var(--blue)' : 'var(--blue-light)' }} />
            ))}
          </div>
        </div>
        <div className="space-y-2">
          {[
            { src: 'JA', text: 'CNE autoriza producao material eleitoral 2027' },
            { src: 'NJ', text: 'INDRA apresenta solucao tecnologica a CNE'     },
            { src: 'TW', text: 'Cidadaos debatem transparencia eleitoral'       },
          ].map((m, i) => (
            <div key={i} className="bg-white rounded-xl p-3 border border-[#E2E8F0] flex items-center gap-2">
              <div className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0"
                style={{ background: 'var(--blue)' }}>{m.src}</div>
              <p className="text-[10px] text-[#64748B] flex-1 truncate">{m.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
