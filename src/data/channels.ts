import heroBackdropImg from '../assets/images/hero_veloplayer_cinema_1798434628401.jpg';
import imgSports from '../assets/images/channel_sports_stadium_1798434628631.jpg';
import imgCinema from '../assets/images/channel_cinema_noir_1798434630312.jpg';
import imgDoc from '../assets/images/channel_doc_ocean_1798434629806.jpg';
import imgNews from '../assets/images/channel_news_studio_1798434632292.jpg';
import imgMusic from '../assets/images/channel_music_stage_1798434632745.jpg';

export type ChannelCategory =
  | 'Esportes'
  | 'Cinema'
  | 'Notícias'
  | 'Documentários'
  | 'Música';

export type VideoQuality = '4K HDR' | '4K Dolby Vision' | 'Full HD';

export interface ProgramSlot {
  id: string;
  title: string;
  synopsis: string;
  genre: string;
  startOffsetMin: number; // relative to EPG window start (0 = floor half hour)
  durationMin: number;
  rating: string;
  year?: number;
  castOrHost?: string;
}

export interface Channel {
  id: string;
  number: string;
  name: string;
  shortCode: string;
  accentColor: string;
  category: ChannelCategory;
  quality: VideoQuality;
  is4K: boolean;
  frameRate: '60 fps' | '24 fps' | '30 fps';
  audioFormat: string;
  bitrateMbps: string;
  image?: string;
  fallbackGradient: string;
  audioTracks: string[];
  programs: ProgramSlot[];
}

export const HERO_BACKDROP = heroBackdropImg;

const IMG_SPORTS = imgSports;
const IMG_CINEMA = imgCinema;
const IMG_DOC = imgDoc;
const IMG_NEWS = imgNews;
const IMG_MUSIC = imgMusic;

export const CHANNELS: Channel[] = [
  {
    id: 'velo-sports-1',
    number: '101',
    name: 'Velo Arena 4K',
    shortCode: 'VA1',
    accentColor: '#118CD6',
    category: 'Esportes',
    quality: '4K HDR',
    is4K: true,
    frameRate: '60 fps',
    audioFormat: 'Dolby Atmos',
    bitrateMbps: '42 Mbps',
    image: IMG_SPORTS,
    fallbackGradient: 'linear-gradient(135deg, #072235 0%, #030a11 72%)',
    audioTracks: ['Português (Estádio 5.1)', 'Áudio Ambiente', 'Audiodescrição'],
    programs: [
      {
        id: 'va1-p1',
        title: 'Copa Europeia: Rodada Decisiva',
        synopsis:
          'Transmissão direta em câmera aérea 4K HDR a 60 quadros por segundo com cobertura pré-jogo e estatísticas táticas em tempo real.',
        genre: 'Futebol ao vivo',
        startOffsetMin: 0,
        durationMin: 90,
        rating: 'L',
        castOrHost: 'Narração: Ricardo Mendes',
      },
      {
        id: 'va1-p2',
        title: 'Mesa Tática 4K',
        synopsis:
          'Análise quadro a quadro dos lances capitais da rodada com câmeras exclusivas de linha de fundo.',
        genre: 'Debate esportivo',
        startOffsetMin: 90,
        durationMin: 45,
        rating: 'L',
        castOrHost: 'Com Camila Duarte e Felipe Rocha',
      },
      {
        id: 'va1-p3',
        title: 'Grand Prix Noturno: Classificação',
        synopsis:
          'Voltas rápidas sob iluminação artificial com opção de alternar câmeras onboard em tempo real.',
        genre: 'Automobilismo',
        startOffsetMin: 135,
        durationMin: 60,
        rating: 'L',
        castOrHost: 'Direto da pista',
      },
      {
        id: 'va1-p4',
        title: 'Compacto da Semana',
        synopsis:
          'Os melhores momentos dos principais campeonatos europeus e sul-americanos em ultra alta definição.',
        genre: 'Esportes',
        startOffsetMin: 195,
        durationMin: 45,
        rating: 'L',
      },
    ],
  },
  {
    id: 'velo-cine-prime',
    number: '201',
    name: 'CineVelo Prime',
    shortCode: 'CVP',
    accentColor: '#D4A373',
    category: 'Cinema',
    quality: '4K Dolby Vision',
    is4K: true,
    frameRate: '24 fps',
    audioFormat: 'Dolby Atmos',
    bitrateMbps: '45 Mbps',
    image: IMG_CINEMA,
    fallbackGradient: 'linear-gradient(135deg, #2b2016 0%, #090a0e 72%)',
    audioTracks: ['Original (Dolby Atmos)', 'Português 5.1', 'Espanhol 5.1'],
    programs: [
      {
        id: 'cvp-p1',
        title: 'Última Curva em Genebra',
        synopsis:
          'Um engenheiro de testes descobre um esquema internacional durante o lançamento noturno de um protótipo pelas ruas chuvosas da Europa.',
        genre: 'Suspense neo-noir',
        startOffsetMin: 0,
        durationMin: 75,
        rating: '14',
        year: 2025,
        castOrHost: 'Dir. Henrique Bastos',
      },
      {
        id: 'cvp-p2',
        title: 'Arquitetura do Silêncio',
        synopsis:
          'Restaurado em 4K Dolby Vision, o drama acompanha dois irmãos que se reencontram para catalogar o acervo de um cineasta esquecido.',
        genre: 'Drama',
        startOffsetMin: 75,
        durationMin: 90,
        rating: '12',
        year: 2024,
        castOrHost: 'Dir. Sofia Alencar',
      },
      {
        id: 'cvp-p3',
        title: 'Noite de Estreia: Bastidores',
        synopsis:
          'Entrevistas exclusivas com diretores de fotografia e engenheiros de som sobre as produções independentes desta temporada.',
        genre: 'Cinema',
        startOffsetMin: 165,
        durationMin: 75,
        rating: '10',
        year: 2026,
      },
    ],
  },
  {
    id: 'velo-terra-doc',
    number: '304',
    name: 'Horizonte Terra',
    shortCode: 'HTR',
    accentColor: '#3A86C8',
    category: 'Documentários',
    quality: '4K HDR',
    is4K: true,
    frameRate: '60 fps',
    audioFormat: 'Dolby Atmos',
    bitrateMbps: '38 Mbps',
    image: IMG_DOC,
    fallbackGradient: 'linear-gradient(135deg, #0b2540 0%, #090a0e 72%)',
    audioTracks: ['Português (Atmos)', 'Original em Inglês', 'Audiodescrição'],
    programs: [
      {
        id: 'htr-p1',
        title: 'Abismos de Luz: Recifes Profundos',
        synopsis:
          'Filmado ao longo de quatro anos em águas cristalinas do Pacífico, o episódio revela as rotas migratórias das raias-manta sob a luz solar.',
        genre: 'Natureza',
        startOffsetMin: 0,
        durationMin: 60,
        rating: 'L',
        year: 2026,
      },
      {
        id: 'htr-p2',
        title: 'Cidades Submersas',
        synopsis:
          'Arqueólogos marinhos utilizam varredura laser 3D para reconstruir portos antigos preservados sob o Mediterrâneo.',
        genre: 'História e ciência',
        startOffsetMin: 60,
        durationMin: 60,
        rating: 'L',
        year: 2025,
      },
      {
        id: 'htr-p3',
        title: 'Correntes do Atlântico',
        synopsis:
          'Como as grandes correntes oceânicas moldam o clima dos continentes e sustentam os ecossistemas costeiros.',
        genre: 'Ciência',
        startOffsetMin: 120,
        durationMin: 60,
        rating: 'L',
        year: 2026,
      },
      {
        id: 'htr-p4',
        title: 'Expedição Patagônia',
        synopsis:
          'Câmeras de alta velocidade registram o degelo sazonal e a fauna resistente dos campos de gelo do sul.',
        genre: 'Natureza',
        startOffsetMin: 180,
        durationMin: 60,
        rating: 'L',
        year: 2025,
      },
    ],
  },
  {
    id: 'velo-news-global',
    number: '401',
    name: 'Velo Notícias 24h',
    shortCode: 'VN24',
    accentColor: '#9BA1B0',
    category: 'Notícias',
    quality: 'Full HD',
    is4K: false,
    frameRate: '60 fps',
    audioFormat: 'Estéreo HD',
    bitrateMbps: '14 Mbps',
    image: IMG_NEWS,
    fallbackGradient: 'linear-gradient(135deg, #1b2230 0%, #090a0e 72%)',
    audioTracks: ['Português', 'Tradução Simultânea'],
    programs: [
      {
        id: 'vn24-p1',
        title: 'Jornal Global da Noite',
        synopsis:
          'Principais acontecimentos de economia, geopolítica, ciência e tecnologia com correspondentes ao vivo em 12 capitais.',
        genre: 'Telejornal',
        startOffsetMin: 0,
        durationMin: 60,
        rating: 'L',
        castOrHost: 'Apresentação: Marina Tavares',
      },
      {
        id: 'vn24-p2',
        title: 'Mercados & Futuro',
        synopsis:
          'Fechamento das bolsas internacionais, tendências de energia limpa e impacto direto na indústria latino-americana.',
        genre: 'Economia',
        startOffsetMin: 60,
        durationMin: 45,
        rating: 'L',
      },
      {
        id: 'vn24-p3',
        title: 'Fronteira Digital',
        synopsis:
          'Reportagens especiais sobre conectividade, fibra óptica, satélites de baixa órbita e o futuro da televisão conectada.',
        genre: 'Tecnologia',
        startOffsetMin: 105,
        durationMin: 45,
        rating: 'L',
      },
      {
        id: 'vn24-p4',
        title: 'Síntese Internacional',
        synopsis:
          'Resumo noturno das manchetes e análises com comentaristas convidados direto de São Paulo, Lisboa e Londres.',
        genre: 'Telejornal',
        startOffsetMin: 150,
        durationMin: 90,
        rating: 'L',
      },
    ],
  },
  {
    id: 'velo-concert-hall',
    number: '502',
    name: 'Palco Sinfônico 4K',
    shortCode: 'PSF',
    accentColor: '#C89B54',
    category: 'Música',
    quality: '4K Dolby Vision',
    is4K: true,
    frameRate: '60 fps',
    audioFormat: 'Dolby Atmos',
    bitrateMbps: '40 Mbps',
    image: IMG_MUSIC,
    fallbackGradient: 'linear-gradient(135deg, #2e2012 0%, #090a0e 72%)',
    audioTracks: ['Dolby Atmos (Sala)', 'Master Estéreo Hi-Res'],
    programs: [
      {
        id: 'psf-p1',
        title: 'Noite de Gala: Cordas em Movimento',
        synopsis:
          'Concerto gravado com 14 câmeras de cinema e microfonação espacial para reproduzir fielmente a acústica da sala principal.',
        genre: 'Concerto ao vivo',
        startOffsetMin: 0,
        durationMin: 90,
        rating: 'L',
        castOrHost: 'Regência: Maestro Artur Lima',
      },
      {
        id: 'psf-p2',
        title: 'Sessões Acústicas: Jazz de Câmara',
        synopsis:
          'Quarteto instrumental revisita clássicos contemporâneos com arranjos intimistas gravados sem cortes.',
        genre: 'Jazz',
        startOffsetMin: 90,
        durationMin: 60,
        rating: 'L',
      },
      {
        id: 'psf-p3',
        title: 'Grandes Salas do Mundo',
        synopsis:
          'Série documental que percorre a arquitetura acústica dos teatros mais icônicos da Europa e da América do Sul.',
        genre: 'Música e arquitetura',
        startOffsetMin: 150,
        durationMin: 90,
        rating: 'L',
      },
    ],
  },
  {
    id: 'velo-motors-hdr',
    number: '104',
    name: 'Velo Pista Extra',
    shortCode: 'VPX',
    accentColor: '#E05263',
    category: 'Esportes',
    quality: '4K HDR',
    is4K: true,
    frameRate: '60 fps',
    audioFormat: '5.1 Surround',
    bitrateMbps: '36 Mbps',
    fallbackGradient: 'linear-gradient(135deg, #2b1318 0%, #090a0e 75%)',
    audioTracks: ['Português 5.1', 'Som de Pista'],
    programs: [
      {
        id: 'vpx-p1',
        title: 'Endurance 6 Horas: Treino Livre',
        synopsis:
          'Prototótipos híbridos aceleram na pista molhada com leitura de telemetria e câmeras nos boxes.',
        genre: 'Automobilismo',
        startOffsetMin: 0,
        durationMin: 75,
        rating: 'L',
      },
      {
        id: 'vpx-p2',
        title: 'Liga de Basquete: Duelo da Rodada',
        synopsis:
          'Confronto direto pela liderança da conferência com transmissão multi-ângulo.',
        genre: 'Basquete',
        startOffsetMin: 75,
        durationMin: 105,
        rating: 'L',
      },
      {
        id: 'vpx-p3',
        title: 'Acesso Total: Pré-Temporada',
        synopsis:
          'A preparação dos bastidores e o cotidiano dos atletas antes da abertura do calendário oficial.',
        genre: 'Esportes',
        startOffsetMin: 180,
        durationMin: 60,
        rating: 'L',
      },
    ],
  },
  {
    id: 'velo-cine-cult',
    number: '205',
    name: 'CineVelo Acervo',
    shortCode: 'CVA',
    accentColor: '#B58B68',
    category: 'Cinema',
    quality: '4K HDR',
    is4K: true,
    frameRate: '24 fps',
    audioFormat: '5.1 Surround',
    bitrateMbps: '34 Mbps',
    fallbackGradient: 'linear-gradient(135deg, #261d17 0%, #090a0e 75%)',
    audioTracks: ['Original', 'Português'],
    programs: [
      {
        id: 'cva-p1',
        title: 'O Observador da Ilha',
        synopsis:
          'Clássico europeu de 1978 remasterizado quadro a quadro diretamente dos negativos originais de 35mm.',
        genre: 'Drama clássico',
        startOffsetMin: 0,
        durationMin: 105,
        rating: '12',
        year: 1978,
      },
      {
        id: 'cva-p2',
        title: 'Cartas de Lisboa',
        synopsis:
          'Um romance epistolar filmado nos bondes históricos da capital portuguesa durante o outono de 1994.',
        genre: 'Drama romântico',
        startOffsetMin: 105,
        durationMin: 90,
        rating: '10',
        year: 1994,
      },
      {
        id: 'cva-p3',
        title: 'Curta em Foco',
        synopsis:
          'Seleção curada de curtas-metragens premiados em festivais independentes da América Latina.',
        genre: 'Curta-metragem',
        startOffsetMin: 195,
        durationMin: 45,
        rating: '14',
      },
    ],
  },
  {
    id: 'velo-eco-news',
    number: '408',
    name: 'Panorama Negócios',
    shortCode: 'PNN',
    accentColor: '#7C8BA1',
    category: 'Notícias',
    quality: 'Full HD',
    is4K: false,
    frameRate: '30 fps',
    audioFormat: 'Estéreo HD',
    bitrateMbps: '12 Mbps',
    fallbackGradient: 'linear-gradient(135deg, #171d29 0%, #090a0e 75%)',
    audioTracks: ['Português'],
    programs: [
      {
        id: 'pnn-p1',
        title: 'Câmbio & Commodities',
        synopsis:
          'Panorama atualizado da abertura asiática, petróleo, agronegócio e cadeias de suprimentos globais.',
        genre: 'Economia',
        startOffsetMin: 0,
        durationMin: 45,
        rating: 'L',
      },
      {
        id: 'pnn-p2',
        title: 'Conversa de Conselho',
        synopsis:
          'Entrevistas longas com executivos e fundadores sobre gestão industrial, logística e transição energética.',
        genre: 'Entrevista',
        startOffsetMin: 45,
        durationMin: 60,
        rating: 'L',
      },
      {
        id: 'pnn-p3',
        title: 'Inovação Aplicada',
        synopsis:
          'Estudos de caso de empresas que modernizaram sua infraestrutura digital no último ano.',
        genre: 'Negócios',
        startOffsetMin: 105,
        durationMin: 75,
        rating: 'L',
      },
      {
        id: 'pnn-p4',
        title: 'Diário de Brasília',
        synopsis:
          'Análise direta dos principais projetos regulatórios e econômicos em discussão.',
        genre: 'Política econômica',
        startOffsetMin: 180,
        durationMin: 60,
        rating: 'L',
      },
    ],
  },
  {
    id: 'velo-cosmos-doc',
    number: '310',
    name: 'Arquivo Cosmos',
    shortCode: 'ACM',
    accentColor: '#5B7DB1',
    category: 'Documentários',
    quality: '4K Dolby Vision',
    is4K: true,
    frameRate: '60 fps',
    audioFormat: 'Dolby Atmos',
    bitrateMbps: '41 Mbps',
    fallbackGradient: 'linear-gradient(135deg, #111b2e 0%, #090a0e 75%)',
    audioTracks: ['Português', 'Original em Inglês'],
    programs: [
      {
        id: 'acm-p1',
        title: 'Telescópios do Deserto',
        synopsis:
          'Uma jornada pelos observatórios astronômicos no Atacama que fotografam galáxias formadas há bilhões de anos.',
        genre: 'Astronomia',
        startOffsetMin: 0,
        durationMin: 60,
        rating: 'L',
        year: 2026,
      },
      {
        id: 'acm-p2',
        title: 'Órbita Baixa',
        synopsis:
          'A engenharia por trás das novas estações orbitais e dos telescópios infravermelhos.',
        genre: 'Espaço',
        startOffsetMin: 60,
        durationMin: 60,
        rating: 'L',
        year: 2025,
      },
      {
        id: 'acm-p3',
        title: 'Geologia de Marte',
        synopsis:
          'Cientistas interpretam os dados minerais coletados nos antigos leitos de rio do planeta vermelho.',
        genre: 'Ciência',
        startOffsetMin: 120,
        durationMin: 60,
        rating: 'L',
        year: 2025,
      },
      {
        id: 'acm-p4',
        title: 'O Tempo da Luz',
        synopsis:
          'Como físicos medem o espaço profundo e mapeiam a expansão cósmica.',
        genre: 'Astronomia',
        startOffsetMin: 180,
        durationMin: 60,
        rating: 'L',
      },
    ],
  },
  {
    id: 'velo-indie-beats',
    number: '509',
    name: 'Estúdio Som Vivo',
    shortCode: 'ESV',
    accentColor: '#A98467',
    category: 'Música',
    quality: 'Full HD',
    is4K: false,
    frameRate: '60 fps',
    audioFormat: 'Hi-Res Estéreo',
    bitrateMbps: '16 Mbps',
    fallbackGradient: 'linear-gradient(135deg, #241914 0%, #090a0e 75%)',
    audioTracks: ['Master Estéreo Hi-Res', 'Mixagem Vocal'],
    programs: [
      {
        id: 'esv-p1',
        title: 'Sessão Noturna: Instrumental Brasileiro',
        synopsis:
          'Apresentação ao vivo diretamente dos estúdios em São Paulo com foco em piano, bateria e sopros.',
        genre: 'Música ao vivo',
        startOffsetMin: 0,
        durationMin: 60,
        rating: 'L',
      },
      {
        id: 'esv-p2',
        title: 'História do Vinil',
        synopsis:
          'Produtores musicais abrem acervos raros e explicam a masterização analógica dos anos 70.',
        genre: 'Documentário musical',
        startOffsetMin: 60,
        durationMin: 60,
        rating: 'L',
      },
      {
        id: 'esv-p3',
        title: 'Festival de Verão: Palco B',
        synopsis:
          'Reprise na íntegra dos shows de bandas independentes gravados ao pôr do sol.',
        genre: 'Festival',
        startOffsetMin: 120,
        durationMin: 120,
        rating: '12',
      },
    ],
  },
];

export const CATEGORIES: Array<'Todos' | ChannelCategory | 'Favoritos'> = [
  'Todos',
  'Esportes',
  'Cinema',
  'Notícias',
  'Documentários',
  'Música',
  'Favoritos',
];

export const EPG_WINDOW_MINUTES = 240; // 4-hour guide view

export function getEpgBaseTime(now: Date): Date {
  const base = new Date(now);
  base.setSeconds(0, 0);
  const mins = base.getMinutes();
  base.setMinutes(mins < 30 ? 0 : 30);
  return base;
}

export function formatTime(date: Date): string {
  return date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function getSlotTimeRange(baseTime: Date, slot: ProgramSlot): string {
  const start = new Date(baseTime.getTime() + slot.startOffsetMin * 60_000);
  const end = new Date(start.getTime() + slot.durationMin * 60_000);
  return `${formatTime(start)} – ${formatTime(end)}`;
}

export function getElapsedMinutes(baseTime: Date, now: Date): number {
  return Math.max(
    0,
    Math.min(EPG_WINDOW_MINUTES, (now.getTime() - baseTime.getTime()) / 60_000)
  );
}

export function getLiveProgram(
  channel: Channel,
  elapsedMinutes: number
): ProgramSlot {
  return (
    channel.programs.find(
      (p) =>
        elapsedMinutes >= p.startOffsetMin &&
        elapsedMinutes < p.startOffsetMin + p.durationMin
    ) ?? channel.programs[0]
  );
}
