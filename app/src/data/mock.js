// ────────────────────────────────────────────────────────────────────────────
// DADOS SIMULADOS — CNE Angola · ClacsListening
// Monitorização do discurso eleitoral e reputação institucional
// ────────────────────────────────────────────────────────────────────────────

export const projects = [
  {
    id: 1,
    name: 'CNE Angola',
    presenceScore: 88,
    newMentions: 41,
    total: 2847,
    industry: 'Órgão Eleitoral',
    keywords: ['CNE', 'Comissão Nacional Eleitoral', 'cne.ao'],
  },
  {
    id: 2,
    name: 'Eleições Gerais 2027',
    presenceScore: 74,
    newMentions: 127,
    total: 5432,
    industry: 'Processo Eleitoral',
    keywords: ['eleições 2027', 'eleições Angola', 'votar Angola'],
  },
  {
    id: 3,
    name: 'Partidos Políticos',
    presenceScore: 61,
    newMentions: 18,
    total: 1198,
    industry: 'Análise Partidária',
    keywords: ['MPLA', 'UNITA', 'FNLA', 'CASA-CE', 'PRS'],
  },
]

export const mentionsFeed = [
  {
    id: 1, projectId: 1,
    source: 'rss', author: 'Jornal de Angola', avatar: 'JA',
    content: 'CNE autoriza produção do material eleitoral para as Eleições Gerais de 2027. A decisão foi tomada em sessão plenária realizada ontem em Luanda.',
    sentiment: 'positive', score: 0.82, reach: 95000, engagement: 1203,
    publishedAt: '2026-06-05T10:00:00Z', url: 'https://jornaldeangola.ao/cne-material-eleitoral',
    topics: ['eleições 2027', 'material eleitoral', 'CNE'],
  },
  {
    id: 2, projectId: 1,
    source: 'facebook', author: 'Novo Jornal', avatar: 'NJ',
    content: 'INDRA apresenta à CNE amostras do material eleitoral não sensível para as Eleições Gerais de 2027. A empresa espanhola é responsável pela solução tecnológica e logística.',
    sentiment: 'positive', score: 0.71, reach: 52000, engagement: 890,
    publishedAt: '2026-06-05T09:15:00Z', url: 'https://novojornal.ao/indra-cne',
    topics: ['INDRA', 'tecnologia eleitoral', '2027'],
  },
  {
    id: 3, projectId: 2,
    source: 'twitter', author: '@angola_cidadao', avatar: 'AC',
    content: 'Os cidadãos angolanos merecem eleições transparentes em 2027. A CNE tem a responsabilidade de garantir um processo limpo e credível. #Eleições2027 #Angola',
    sentiment: 'neutral', score: 0.05, reach: 8400, engagement: 234,
    publishedAt: '2026-06-05T08:40:00Z', url: 'https://twitter.com/angola_cidadao/status/123',
    topics: ['transparência', 'eleições 2027', 'credibilidade'],
  },
  {
    id: 4, projectId: 2,
    source: 'instagram', author: '@politica_angola', avatar: 'PA',
    content: 'Próximas eleições gerais em 2027 — Angola prepara-se. A CNE já está a trabalhar nos preparativos. Todos os partidos podem participar. 🗳️ #Angola2027',
    sentiment: 'positive', score: 0.68, reach: 31000, engagement: 1540,
    publishedAt: '2026-06-04T18:00:00Z', url: 'https://instagram.com/p/exemplo4',
    topics: ['2027', 'preparativos', 'partidos'],
  },
  {
    id: 5, projectId: 1,
    source: 'rss', author: 'VOA Português', avatar: 'VP',
    content: 'Missão de Observação da ROJAE-CPLP constata condições administrativas e técnicas para as eleições em Cabo Verde, com participação de delegados da CNE de Angola.',
    sentiment: 'positive', score: 0.75, reach: 60000, engagement: 445,
    publishedAt: '2026-06-04T15:30:00Z', url: 'https://voaportugues.com/cne-cplp',
    topics: ['CPLP', 'observação eleitoral', 'Cabo Verde'],
  },
  {
    id: 6, projectId: 3,
    source: 'facebook', author: 'Expansão Online', avatar: 'EX',
    content: 'UNITA e MPLA apresentam programas eleitorais para 2027. Os dois maiores partidos angolanos já iniciaram as suas campanhas de sensibilização junto dos eleitores.',
    sentiment: 'neutral', score: 0.10, reach: 38000, engagement: 672,
    publishedAt: '2026-06-04T12:00:00Z', url: 'https://expansao.co.ao/partidos-2027',
    topics: ['UNITA', 'MPLA', 'programa eleitoral'],
  },
  {
    id: 7, projectId: 2,
    source: 'tiktok', author: '@jovens_angola', avatar: 'JO',
    content: 'Jovens angolanos falam sobre participação cívica nas eleições de 2027. A CNE lança campanha de sensibilização para o voto jovem 🗳️🇦🇴 #VotoJovem #Angola2027',
    sentiment: 'positive', score: 0.80, reach: 87000, engagement: 5200,
    publishedAt: '2026-06-03T20:00:00Z', url: 'https://tiktok.com/@jovens_angola',
    topics: ['juventude', 'voto jovem', 'sensibilização'],
  },
  {
    id: 8, projectId: 1,
    source: 'google_reviews', author: 'Cidadão Luanda', avatar: 'CL',
    content: 'Fui às instalações da CNE para tratar do recenseamento eleitoral. O atendimento foi profissional mas a espera foi longa. Precisam de mais funcionários.',
    sentiment: 'mixed', score: 0.12, reach: 200, engagement: 3,
    publishedAt: '2026-06-03T10:00:00Z', url: 'https://maps.google.com/cne',
    topics: ['recenseamento', 'atendimento', 'instalações'],
  },
]

export const sentimentTimeline = [
  { date: '28 Mai', positive: 52, negative: 8,  neutral: 32 },
  { date: '29 Mai', positive: 48, negative: 10, neutral: 28 },
  { date: '30 Mai', positive: 61, negative: 5,  neutral: 38 },
  { date: '31 Mai', positive: 55, negative: 12, neutral: 30 },
  { date: '01 Jun', positive: 70, negative: 6,  neutral: 42 },
  { date: '02 Jun', positive: 65, negative: 9,  neutral: 35 },
  { date: '03 Jun', positive: 78, negative: 4,  neutral: 45 },
  { date: '04 Jun', positive: 72, negative: 7,  neutral: 38 },
  { date: '05 Jun', positive: 82, negative: 5,  neutral: 48 },
]

export const mentionVolume = [
  { date: '28 Mai', mentions: 94  },
  { date: '29 Mai', mentions: 88  },
  { date: '30 Mai', mentions: 121 },
  { date: '31 Mai', mentions: 108 },
  { date: '01 Jun', mentions: 145 },
  { date: '02 Jun', mentions: 132 },
  { date: '03 Jun', mentions: 178 },
  { date: '04 Jun', mentions: 162 },
  { date: '05 Jun', mentions: 203 },
]

export const sourceBreakdown = [
  { name: 'Imprensa (RSS)',    value: 38, color: '#B8960C' },
  { name: 'Facebook',          value: 24, color: '#0057A8' },
  { name: 'Twitter/X',         value: 16, color: '#4A90D9' },
  { name: 'Instagram',         value: 12, color: '#6C8EBF' },
  { name: 'TikTok',            value: 6,  color: '#8CB4D2' },
  { name: 'Google Reviews',    value: 4,  color: '#A8C4DE' },
]

export const topInfluencers = [
  { name: 'Jornal de Angola',   followers: 120000, mentions: 14, sentiment: 'positive', platform: 'rss'      },
  { name: 'VOA Português',      followers: 95000,  mentions: 11, sentiment: 'positive', platform: 'rss'      },
  { name: 'Novo Jornal',        followers: 68000,  mentions: 9,  sentiment: 'positive', platform: 'facebook' },
  { name: '@angola_cidadao',    followers: 42000,  mentions: 7,  sentiment: 'neutral',  platform: 'twitter'  },
  { name: 'Expansão Online',    followers: 38000,  mentions: 6,  sentiment: 'positive', platform: 'facebook' },
]

export const competitorData = [
  // Comparação de presença entre partidos (como são mencionados)
  { name: 'MPLA',    mentions: 2140, positive: 58, negative: 14, reach: 4200000, score: 81 },
  { name: 'UNITA',   mentions: 1876, positive: 54, negative: 18, reach: 3800000, score: 75 },
  { name: 'FNLA',    mentions: 432,  positive: 61, negative: 10, reach: 980000,  score: 68 },
  { name: 'CASA-CE', mentions: 318,  positive: 49, negative: 22, reach: 720000,  score: 58 },
]

// Informação institucional CNE
export const cneInfo = {
  nome: 'Comissão Nacional Eleitoral',
  sigla: 'CNE',
  presidente: 'Juiz Dr. Manuel Pereira da Silva',
  sede: 'Bairro dos Coqueiros, Rua dos Coqueiros nº 203, Edifício Margaret Anstee — Luanda',
  email: 'geral@cne.ao',
  telefone: '+244 000 000 000',
  website: 'www.cne.ao',
  facebook: 'facebook.com/CNE.AO',
  instagram: '@cne_angola',
  missao: 'A Comissão Nacional Eleitoral é um órgão independente que organiza, executa, coordena e conduz os processos eleitorais.',
  proximasEleicoes: 2027,
  logo: 'https://www.cne.ao/images/logotipo/logo.png',
  membros: 17,
}

export const recentNews = [
  { date: '05 Jun 2026', title: 'CNE autoriza Produção do Material Eleitoral para as Eleições Gerais De 2027.' },
  { date: '05 Jun 2026', title: 'Angolanas e Angolanos Todos ao Voto, Eleições Gerais 2027.' },
  { date: '21 Mai 2026', title: 'INDRA apresenta à CNE amostras do material eleitoral não sensível para as Eleições Gerais de 2027.' },
  { date: '20 Mai 2026', title: 'INDRA apresenta à CNE plano para solução tecnológica e logística para as Eleições Gerais de 2027.' },
  { date: '15 Mai 2026', title: 'CNE de Angola chefia Missão de observação da ROJAE-CPLP nas Eleições de Cabo Verde.' },
]
