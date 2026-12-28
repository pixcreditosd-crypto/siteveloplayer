import {Download, MessageCircle} from 'lucide-react';
import {
  APK_DOWNLOAD_URL,
  APK_VERSION,
  WHATSAPP_NUMBER_DISPLAY,
  getWhatsAppUrl,
} from '../data/links';

const BENEFITS = [
  {
    index: '01',
    title: 'Mais de 40 mil conteúdos: ao vivo, filmes e séries',
    description:
      'Catálogo completo com canais ao vivo, lançamentos de cinema e séries atualizadas continuamente, tudo organizado para encontrar em segundos.',
    highlight: '+40 mil títulos',
    highlightColor: 'text-[#5CC0F2]',
  },
  {
    index: '02',
    title: 'Estabilidade real em jogos e eventos ao vivo',
    description:
      'Infraestrutura dimensionada para horários de pico e finais esportivas, com taxa adaptativa que mantém a transmissão fluida mesmo quando a internet oscila.',
    highlight: '60 fps constantes',
    highlightColor: 'text-[#5CC0F2]',
  },
  {
    index: '03',
    title: 'Suporte direto e ativação pelo WhatsApp',
    description:
      'Atendimento humano e rápido no (79) 99657-9867 para liberar seu acesso, tirar dúvidas de instalação na TV Box ou ajustar configurações do app.',
    highlight: 'Atendimento direto',
    highlightColor: 'text-[#0FC978]',
  },
  {
    index: '04',
    title: 'Qualidade 4K HDR com áudio cinematográfico',
    description:
      'Canais selecionados com imagem ultra nítida, troca de faixa de áudio em tempo real, legendas ajustáveis e suporte a som Dolby Atmos.',
    highlight: 'Até 45 Mbps',
    highlightColor: 'text-[#5CC0F2]',
  },
  {
    index: '05',
    title: 'Sem fidelidade, sem multa e sem letras miúdas',
    description:
      'Você decide se prefere renovar mês a mês ou garantir 20% de desconto no plano anual, com liberdade total para trocar de plano ou cancelar.',
    highlight: 'Liberdade total',
    highlightColor: 'text-[#F5AF14]',
  },
  {
    index: '06',
    title: 'Replay de 7 dias e atualizações contínuas',
    description:
      'Volte nos programas dos últimos dias e receba sempre a versão mais recente do APK para Android TV, TV Box e celular.',
    highlight: `Versão ${APK_VERSION}`,
    highlightColor: 'text-[#0FC978]',
  },
];

export function SubscriberBenefitsSection() {
  return (
    <section
      id="vantagens"
      className="py-20 lg:py-24 bg-[#030A11] border-t border-[#142A3E] scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left editorial sticky summary */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <p className="text-xs font-medium text-[#5CC0F2] mb-2">
              Por que assinar
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F2F7FC] leading-[1.1]">
              Vantagens de ser assinante VELOPLAYER
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#9CB0C3] leading-relaxed">
              Mais de 40 mil conteúdos entre canais ao vivo, filmes e séries em
              um aplicativo estável, leve e com suporte de verdade.
            </p>

            <div className="mt-6 pt-5 border-t border-[#142A3E] grid grid-cols-3 gap-4">
              <div>
                <p className="font-mono text-2xl font-medium tabular-nums text-[#F2F7FC]">
                  +40 mil
                </p>
                <p className="mt-0.5 text-xs text-[#9CB0C3]">Conteúdos</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-medium tabular-nums text-[#5CC0F2]">
                  4K HDR
                </p>
                <p className="mt-0.5 text-xs text-[#9CB0C3]">Ao vivo e VOD</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-medium tabular-nums text-[#0FC978]">
                  6 horas
                </p>
                <p className="mt-0.5 text-xs text-[#9CB0C3]">Teste grátis</p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={getWhatsAppUrl(
                  'Olá! Quero solicitar meu teste grátis de 6 horas do VELOPLAYER.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#118CD6] hover:bg-[#0D78B8] rounded-md transition-all velo-cta-glow whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
              >
                <MessageCircle className="w-4 h-4" />
                Fechar plano / Teste 6h
              </a>

              <a
                href={APK_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#C5D4E2] hover:text-[#5CC0F2] border-b border-[#254563] hover:border-[#5CC0F2] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6] rounded-sm"
              >
                <Download className="w-4 h-4" />
                Baixar APK {APK_VERSION}
              </a>
            </div>

            <p className="mt-5 text-xs text-[#6C849A]">
              Suporte e ativação:{' '}
              <span className="font-mono tabular-nums text-[#9CB0C3]">
                {WHATSAPP_NUMBER_DISPLAY}
              </span>
            </p>
          </div>

          {/* Right structured benefits list with hairline dividers */}
          <div className="lg:col-span-7 border-t border-[#163047] divide-y divide-[#142A3E]">
            {BENEFITS.map((benefit) => (
              <div
                key={benefit.index}
                className="py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-5 items-start"
              >
                <div className="sm:col-span-2 flex sm:flex-col items-center sm:items-start gap-3 sm:gap-1">
                  <span className="font-mono text-sm font-medium tabular-nums text-[#5CC0F2]">
                    {benefit.index}
                  </span>
                  <span
                    className={`text-xs font-mono tabular-nums whitespace-nowrap ${benefit.highlightColor}`}
                  >
                    {benefit.highlight}
                  </span>
                </div>

                <div className="sm:col-span-10">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#F2F7FC]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#B5C6D6] leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
