import {Check, Download, MessageCircle} from 'lucide-react';
import {ReactNode, useState} from 'react';
import {
  APK_DOWNLOAD_URL,
  APK_VERSION,
  WHATSAPP_NUMBER_DISPLAY,
  getWhatsAppUrl,
} from '../data/links';

export interface PlanOption {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  annualMonthlyPrice: number;
  features: string[];
  highlighted?: boolean;
  ctaLabel: string;
}

export const PLANS: PlanOption[] = [
  {
    id: 'essencial',
    name: 'Essencial',
    description: 'Para acompanhar canais ao vivo no celular, tablet ou navegador.',
    monthlyPrice: 29.9,
    annualMonthlyPrice: 23.9,
    features: [
      'Canais ao vivo + catálogo de filmes e séries',
      '1 tela simultânea com zapping rápido',
      'Guia interativo com lembretes de programação',
      'Áudio estéreo em alta definição',
    ],
    ctaLabel: 'Fechar plano Essencial',
  },
  {
    id: 'familia-4k',
    name: 'Família 4K',
    description: 'Qualidade de cinema na sala e liberdade para a casa inteira.',
    monthlyPrice: 49.9,
    annualMonthlyPrice: 39.9,
    highlighted: true,
    features: [
      'Mais de 40 mil conteúdos: ao vivo, filmes e séries',
      'Até 3 telas simultâneas em Smart TVs e mobile',
      'Canais 4K HDR e áudio Dolby Atmos selecionados',
      'Replay de 7 dias nos principais canais',
    ],
    ctaLabel: 'Fechar Família 4K agora',
  },
  {
    id: 'ultra-cinema',
    name: 'Ultra Cinema',
    description: 'Máxima fidelidade de imagem, áudio espacial e esportes em 4K.',
    monthlyPrice: 69.9,
    annualMonthlyPrice: 55.9,
    features: [
      'Tudo liberado: +40 mil títulos em 4K Dolby Vision',
      'Até 5 telas simultâneas sem limite de troca',
      'Multi-câmera exclusiva em eventos esportivos',
      'Prioridade de taxa de bits de até 45 Mbps',
    ],
    ctaLabel: 'Fechar Ultra Cinema',
  },
];

const DEVICES = [
  {
    platform: 'Smart TV LG (webOS) e Samsung (Tizen)',
    maxQuality: '4K Dolby Vision · 60 fps',
    audio: 'Dolby Atmos (eARC)',
    availability: 'Modelos a partir de 2020',
  },
  {
    platform: 'Apple TV 4K, Google TV e Android TV',
    maxQuality: '4K HDR10+ · 60 fps',
    audio: 'Dolby Atmos / 5.1',
    availability: 'App nativo com controle por voz',
  },
  {
    platform: 'Navegador Web (Chrome, Safari, Edge)',
    maxQuality: '4K / 1080p HDR',
    audio: 'Estéreo Hi-Res / 5.1',
    availability: 'Sem instalação de plugins',
  },
  {
    platform: 'iOS e Android (Smartphones e Tablets)',
    maxQuality: '1440p HDR · 60 fps',
    audio: 'Áudio espacial com fones',
    availability: 'Modo economia de dados móveis',
  },
];

function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

interface TechAndPlansSectionProps {
  onSelectPlan: (plan: PlanOption, billingCycle: 'monthly' | 'annual') => void;
  middleSlot?: ReactNode;
}

export function TechAndPlansSection({
  onSelectPlan,
  middleSlot,
}: TechAndPlansSectionProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>(
    'annual'
  );

  return (
    <>
      {/* Arquitetura 4K */}
      <section
        id="tecnologia"
        className="py-20 lg:py-24 bg-[#050E17] velo-grid-bg border-t border-[#142A3E] scroll-mt-16"
      >
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium text-[#5CC0F2] mb-2">
              Engenharia de transmissão
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F2F7FC]">
              Feito para a nitidez e o ritmo da TV ao vivo
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Wide Marquee Card 01 */}
            <article className="lg:col-span-7 bg-[#08131E] border border-[#163047] rounded-xl p-7 lg:p-8 flex flex-col justify-between gap-8">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2F7FC]">
                  01. Imagem 4K real a 60 quadros por segundo
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#B5C6D6] leading-relaxed max-w-xl">
                  Nossa codificação adaptativa preserva nitidez em gramados,
                  cenas noturnas e movimentos rápidos sem granulação ou quedas
                  bruscas de resolução.
                </p>
              </div>

              {/* Clean minimal bitrate stability curve */}
              <div className="pt-4 border-t border-[#142A3E]">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#9CB0C3] mb-3">
                  <span>Estabilidade de taxa de bits em 60 segundos</span>
                  <div className="flex items-center gap-4 font-mono tabular-nums">
                    <span className="text-[#5CC0F2]">
                      VELOPLAYER: 42 Mbps médios
                    </span>
                    <span className="text-[#6C849A]">Padrão: 14 Mbps</span>
                  </div>
                </div>
                <svg
                  viewBox="0 0 600 100"
                  className="w-full h-24 overflow-visible"
                  role="img"
                  aria-label="Gráfico comparativo de estabilidade de taxa de bits"
                >
                  <line
                    x1="0"
                    y1="25"
                    x2="600"
                    y2="25"
                    stroke="rgba(92,192,242,0.08)"
                  />
                  <line
                    x1="0"
                    y1="55"
                    x2="600"
                    y2="55"
                    stroke="rgba(92,192,242,0.08)"
                  />
                  <line
                    x1="0"
                    y1="85"
                    x2="600"
                    y2="85"
                    stroke="rgba(92,192,242,0.08)"
                  />
                  {/* Conventional fluctuating line */}
                  <path
                    d="M0,74 C50,70 70,84 120,66 C175,48 210,82 260,72 C310,60 355,86 410,68 C465,52 510,78 600,70"
                    fill="none"
                    stroke="#3C5873"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                  {/* VELOPLAYER steady high line */}
                  <path
                    d="M0,26 C80,24 140,22 220,23 C300,24 360,20 440,22 C520,23 560,21 600,22"
                    fill="none"
                    stroke="#118CD6"
                    strokeWidth="2.5"
                  />
                </svg>
              </div>
            </article>

            {/* Card 02 */}
            <article className="lg:col-span-5 bg-[#08131E] border border-[#163047] rounded-xl p-7 lg:p-8 flex flex-col justify-between gap-8">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2F7FC]">
                  02. Zapping instantâneo entre canais
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#B5C6D6] leading-relaxed">
                  Pré-carregamento inteligente do próximo canal na grade permite
                  alternar transmissões ao vivo quase sem pausa.
                </p>
              </div>

              <div className="pt-5 border-t border-[#142A3E] grid grid-cols-2 gap-4">
                <div>
                  <p className="font-mono text-3xl font-medium tabular-nums text-[#0FC978]">
                    120 ms
                  </p>
                  <p className="mt-1 text-xs text-[#9CB0C3]">
                    Tempo médio de troca de canal
                  </p>
                </div>
                <div>
                  <p className="font-mono text-3xl font-medium tabular-nums text-[#5CC0F2]">
                    7 dias
                  </p>
                  <p className="mt-1 text-xs text-[#9CB0C3]">
                    Histórico disponível para replay
                  </p>
                </div>
              </div>
            </article>

            {/* Card 03 */}
            <article className="lg:col-span-5 bg-[#08131E] border border-[#163047] rounded-xl p-7 lg:p-8 flex flex-col justify-between gap-8">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2F7FC]">
                  03. Áudio espacial Dolby Atmos
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#B5C6D6] leading-relaxed">
                  Escolha entre narração principal, áudio ambiente de estádio ou
                  faixa original sem precisar reiniciar o player.
                </p>
              </div>

              <div className="pt-5 border-t border-[#142A3E] flex items-center justify-between text-xs font-mono tabular-nums text-[#C5D4E2]">
                <span>7.1.4 canais</span>
                <span className="text-[#3C5C78]">·</span>
                <span>24-bit / 48 kHz</span>
                <span className="text-[#3C5C78]">·</span>
                <span className="text-[#5CC0F2]">Tempo real</span>
              </div>
            </article>

            {/* Wide Card 04 */}
            <article className="lg:col-span-7 bg-[#08131E] border border-[#163047] rounded-xl p-7 lg:p-8 flex flex-col justify-between gap-8">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F2F7FC]">
                  04. Perfil unificado com favoritos e lembretes
                </h3>
                <p className="mt-3 text-sm sm:text-base text-[#B5C6D6] leading-relaxed max-w-xl">
                  Monte sua própria ordem de canais, filtre apenas transmissões
                  em 4K HDR e salve alertas para jogos, concertos e estreias.
                </p>
              </div>

              <div className="pt-5 border-t border-[#142A3E] grid grid-cols-3 gap-4">
                <div>
                  <p className="font-mono text-2xl font-medium tabular-nums text-[#F2F7FC]">
                    +40 mil
                  </p>
                  <p className="mt-1 text-xs text-[#9CB0C3]">
                    Ao vivo, filmes e séries
                  </p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-medium tabular-nums text-[#5CC0F2]">
                    45 Mbps
                  </p>
                  <p className="mt-1 text-xs text-[#9CB0C3]">Pico de vídeo 4K</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-medium tabular-nums text-[#F5AF14]">
                    Até 5
                  </p>
                  <p className="mt-1 text-xs text-[#9CB0C3]">
                    Telas simultâneas
                  </p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Dispositivos compatíveis */}
      <section
        id="dispositivos"
        className="py-20 lg:py-24 bg-[#030A11] border-t border-[#142A3E] scroll-mt-16"
      >
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium text-[#5CC0F2] mb-2">
                Compatibilidade
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F2F7FC]">
                Uma assinatura em todas as suas telas
              </h2>
            </div>
            <p className="text-sm text-[#9CB0C3] max-w-sm">
              Comece na sala em 4K e continue acompanhando no celular ou no
              navegador sem perder o ponto ao vivo.
            </p>
          </div>

          <div className="border-t border-[#163047] divide-y divide-[#112335]">
            <div className="hidden md:grid grid-cols-12 gap-4 py-3 text-xs font-medium text-[#9CB0C3]">
              <span className="col-span-5">Plataforma</span>
              <span className="col-span-3">Resolução máxima</span>
              <span className="col-span-2">Áudio</span>
              <span className="col-span-2 text-right">Observação</span>
            </div>

            {DEVICES.map((item) => (
              <div
                key={item.platform}
                className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-4 py-5 items-center"
              >
                <p className="md:col-span-5 text-sm sm:text-base font-medium text-[#F2F7FC]">
                  {item.platform}
                </p>
                <p className="md:col-span-3 text-xs sm:text-sm font-mono tabular-nums text-[#5CC0F2]">
                  {item.maxQuality}
                </p>
                <p className="md:col-span-2 text-xs sm:text-sm text-[#9CB0C3]">
                  {item.audio}
                </p>
                <p className="md:col-span-2 text-xs text-[#9CB0C3] md:text-right">
                  {item.availability}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 velo-frame rounded-xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-medium text-[#5CC0F2]">
                Instalação direta · Android TV, TV Box e celular
              </p>
              <h3 className="mt-1 font-display text-xl sm:text-2xl font-bold text-[#F2F7FC]">
                Baixe o Veloplayer {APK_VERSION} e ative pelo WhatsApp
              </h3>
              <p className="mt-1.5 text-sm text-[#9CB0C3] max-w-xl">
                Instale o APK no seu dispositivo e solicite seu teste grátis de
                6 horas pelo WhatsApp para conferir a qualidade na sua tela.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={APK_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#118CD6] hover:bg-[#0D78B8] rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
              >
                <Download className="w-4 h-4" />
                Baixar APK ({APK_VERSION})
              </a>

              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#F2F7FC] bg-[#0C1D2E] hover:bg-[#132C44] border border-[#0FC978]/50 rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0FC978]"
              >
                <MessageCircle className="w-4 h-4 text-[#0FC978]" />
                WhatsApp {WHATSAPP_NUMBER_DISPLAY}
              </a>
            </div>
          </div>
        </div>
      </section>

      {middleSlot}

      {/* Planos */}
      <section
        id="planos"
        className="py-20 lg:py-24 bg-[#050E17] velo-grid-bg border-t border-[#142A3E] scroll-mt-16"
      >
        <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-medium text-[#5CC0F2] mb-2">
                Assinatura transparente
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F2F7FC]">
                Escolha o plano ideal para sua tela
              </h2>
            </div>

            {/* Working billing segmented toggle placed inside Plans section */}
            <div
              className="inline-flex items-center p-1 bg-[#08131E] border border-[#163047] rounded-lg self-start md:self-auto"
              role="group"
              aria-label="Periodicidade de cobrança"
            >
              <button
                type="button"
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6] ${
                  billingCycle === 'monthly'
                    ? 'bg-[#0E2740] border-[#1A94DA] text-[#F2F7FC]'
                    : 'border-transparent text-[#9CB0C3] hover:text-[#F2F7FC]'
                }`}
              >
                Mensal
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle('annual')}
                className={`px-4 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6] ${
                  billingCycle === 'annual'
                    ? 'bg-[#0E2740] border-[#1A94DA] text-[#F2F7FC]'
                    : 'border-transparent text-[#9CB0C3] hover:text-[#F2F7FC]'
                }`}
              >
                Anual · 20% off
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {PLANS.map((plan) => {
              const price =
                billingCycle === 'annual'
                  ? plan.annualMonthlyPrice
                  : plan.monthlyPrice;

              const dailyCost = price / 30;

              return (
                <div
                  key={plan.id}
                  className={`flex flex-col justify-between rounded-xl p-7 transition-all ${
                    plan.highlighted
                      ? 'velo-frame'
                      : 'bg-[#08131E] border border-[#163047]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-xl font-bold text-[#F2F7FC]">
                        {plan.name}
                      </h3>
                      {plan.highlighted && (
                        <span className="text-xs font-medium text-[#0FC978]">
                          Melhor escolha
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-[#9CB0C3] leading-relaxed">
                      {plan.description}
                    </p>

                    <div className="mt-6 pb-6 border-b border-[#142A3E]">
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-display text-4xl font-bold tabular-nums text-[#F2F7FC]">
                          {formatBRL(price)}
                        </span>
                        <span className="text-xs text-[#9CB0C3]">/mês</span>
                      </div>
                      <p className="mt-1.5 text-xs font-mono tabular-nums text-[#5CC0F2]">
                        Equivale a {formatBRL(dailyCost)} por dia
                      </p>
                    </div>

                    <ul className="mt-6 space-y-3">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-sm text-[#D1DEEB]"
                        >
                          <Check
                            className="w-4 h-4 text-[#0FC978] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectPlan(plan, billingCycle)}
                    className={`mt-8 w-full py-3.5 px-4 text-sm font-semibold rounded-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2] ${
                      plan.highlighted
                        ? 'bg-[#118CD6] hover:bg-[#0D78B8] text-white velo-cta-glow'
                        : 'bg-[#0C1D2E] hover:bg-[#132C44] border border-[#1E3B56] text-[#F2F7FC]'
                    }`}
                  >
                    {plan.ctaLabel}
                  </button>
                </div>
              );
            })}
          </div>
          <p className="mt-6 text-xs text-[#9CB0C3]">
            Teste grátis de 6 horas disponível antes de assinar. Sem fidelidade:
            cancele quando quiser pelo WhatsApp.
          </p>
        </div>
      </section>
    </>
  );
}
