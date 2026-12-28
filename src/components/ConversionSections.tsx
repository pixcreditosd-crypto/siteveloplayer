import {
  ArrowRight,
  Check,
  ChevronDown,
  MessageCircle,
  X,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {WHATSAPP_NUMBER_DISPLAY, getWhatsAppUrl} from '../data/links';

const SEPARATE_SERVICES = [
  {id: 'tv', label: 'TV por assinatura completa', monthlyCost: 119.9},
  {id: 'sports', label: 'Pacote de esportes ao vivo', monthlyCost: 59.9},
  {id: 'movies', label: 'Plataforma de filmes em 4K', monthlyCost: 44.9},
  {id: 'series', label: 'Plataforma de séries e documentários', monthlyCost: 39.9},
];

const VELO_ANNUAL_COST = 39.9;

function formatBRL(val: number): string {
  return val.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function SavingsComparisonSection() {
  const [selectedIds, setSelectedIds] = useState<string[]>([
    'tv',
    'sports',
    'movies',
    'series',
  ]);

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((item) => item !== id)
          : prev
        : [...prev, id]
    );
  };

  const separateTotal = SEPARATE_SERVICES.filter((s) =>
    selectedIds.includes(s.id)
  ).reduce((sum, s) => sum + s.monthlyCost, 0);

  const monthlySaving = Math.max(0, separateTotal - VELO_ANNUAL_COST);
  const annualSaving = monthlySaving * 12;

  return (
    <section
      id="economia"
      className="relative py-20 lg:py-24 bg-[#050E17] velo-grid-bg velo-ambient-radial border-t border-[#142A3E] scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left selector */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium text-[#5CC0F2] mb-2">
                Custo-benefício real
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F2F7FC] leading-[1.1]">
                Por que pagar por 4 assinaturas quando uma entrega tudo?
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#9CB0C3] max-w-xl leading-relaxed">
                Marque os serviços que você paga hoje e veja quanto sobra no seu
                bolso todos os meses ao migrar para o VELOPLAYER Família 4K.
              </p>
            </div>

            <div className="mt-8 border-t border-[#163047] divide-y divide-[#112335]">
              {SEPARATE_SERVICES.map((service) => {
                const checked = selectedIds.includes(service.id);
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => toggleItem(service.id)}
                    aria-pressed={checked}
                    className="w-full py-4 flex items-center justify-between gap-4 text-left hover:bg-[#0C1D2E]/50 px-2 -mx-2 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6]"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-5 h-5 rounded flex items-center justify-center shrink-0 border transition-colors ${
                          checked
                            ? 'bg-[#118CD6] border-[#1A94DA] text-white'
                            : 'bg-[#08131E] border-[#264766] text-transparent'
                        }`}
                        aria-hidden="true"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span
                        className={`text-sm sm:text-base truncate ${
                          checked ? 'text-[#F2F7FC]' : 'text-[#6C849A]'
                        }`}
                      >
                        {service.label}
                      </span>
                    </div>

                    <span
                      className={`font-mono text-sm tabular-nums shrink-0 ${
                        checked
                          ? 'text-[#C5D4E2] line-through decoration-[#F5AF14]/80'
                          : 'text-[#6C849A]'
                      }`}
                    >
                      {formatBRL(service.monthlyCost)}/mês
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right futuristic closing panel */}
          <div className="lg:col-span-5 velo-frame rounded-xl p-7 lg:p-8 flex flex-col justify-between gap-8">
            <div>
              <p className="text-xs font-medium text-[#5CC0F2]">
                Simulação do seu contrato
              </p>

              <div className="mt-5 pb-5 border-b border-[#163047] flex items-baseline justify-between gap-4">
                <span className="text-sm text-[#9CB0C3]">
                  Pagando separado
                </span>
                <span className="font-mono text-xl tabular-nums text-[#F5AF14] line-through">
                  {formatBRL(separateTotal)}/mês
                </span>
              </div>

              <div className="mt-5 pb-5 border-b border-[#163047] flex items-baseline justify-between gap-4">
                <span className="text-sm font-medium text-[#F2F7FC]">
                  VELOPLAYER Família 4K
                </span>
                <span className="font-display text-3xl font-bold tabular-nums text-[#0FC978]">
                  {formatBRL(VELO_ANNUAL_COST)}/mês
                </span>
              </div>

              <div className="mt-6">
                <p className="text-xs text-[#9CB0C3]">
                  Economia estimada em 12 meses
                </p>
                <p className="mt-1 font-display text-4xl sm:text-5xl font-bold tabular-nums text-[#F2F7FC] tracking-[-0.03em]">
                  {formatBRL(annualSaving)}
                </p>
                <p className="mt-1.5 text-xs font-mono tabular-nums text-[#5CC0F2]">
                  {formatBRL(monthlySaving)} a menos todo mês · +40 mil conteúdos
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <a
                href={getWhatsAppUrl(
                  `Olá! Quero fechar o VELOPLAYER Família 4K (${formatBRL(VELO_ANNUAL_COST)}/mês) e economizar ${formatBRL(annualSaving)} por ano. Como faço para ativar?`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm font-semibold text-white bg-[#118CD6] hover:bg-[#0D78B8] rounded-md transition-all velo-cta-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
              >
                <MessageCircle className="w-4 h-4" />
                Fechar plano com economia agora
              </a>

              <a
                href="#planos"
                className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-xs font-medium text-[#C5D4E2] hover:text-[#5CC0F2] transition-colors"
              >
                Comparar todos os planos
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const FAQS = [
  {
    q: 'Como funciona o teste grátis de 6 horas?',
    a: 'Você baixa o APK no seu aparelho, chama nosso WhatsApp (79) 99657-9867 e recebe seu login de teste liberado para conferir canais ao vivo, filmes, séries e qualidade 4K antes de fechar o plano.',
  },
  {
    q: 'Quanto tempo leva para liberar minha assinatura?',
    a: 'Após a confirmação pelo WhatsApp, a ativação é feita diretamente pela nossa equipe em poucos minutos, junto com qualquer ajuda necessária para configurar sua TV.',
  },
  {
    q: 'Em quais aparelhos o VELOPLAYER funciona?',
    a: 'O aplicativo APK roda em Smart TVs Android, TV Box, Fire TV Stick, celulares e tablets Android. Também há suporte para Smart TVs LG/Samsung e navegador.',
  },
  {
    q: 'Tem contrato de fidelidade ou multa para cancelar?',
    a: 'Não. Você pode contratar no modelo mensal ou aproveitar 20% de desconto no anual, com total liberdade para ajustar telas ou encerrar diretamente pelo WhatsApp.',
  },
];

export function FaqAndClosingSection() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section
      id="duvidas"
      className="py-20 lg:py-24 bg-[#030A11] velo-grid-bg border-t border-[#142A3E]"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* FAQ */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#5CC0F2] mb-2">
              Perguntas frequentes
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F2F7FC] mb-8">
              Tudo claro antes de fechar
            </h2>

            <div className="border-t border-[#163047] divide-y divide-[#142A3E]">
              {FAQS.map((item, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full py-5 flex items-center justify-between gap-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6] rounded-sm"
                    >
                      <span className="font-display text-base sm:text-lg font-semibold text-[#F2F7FC]">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#5CC0F2] shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="pb-5 text-sm text-[#B5C6D6] leading-relaxed max-w-2xl">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Final decisive closing card */}
          <div className="lg:col-span-5 velo-frame rounded-xl p-7 lg:p-8">
            <p className="text-xs font-medium text-[#0FC978]">
              Liberação imediata · Teste grátis de 6 horas
            </p>
            <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#F2F7FC] leading-tight">
              Pronto para ter a TV do futuro hoje?
            </h3>
            <p className="mt-3 text-sm text-[#B5C6D6] leading-relaxed">
              Mais de 40 mil conteúdos ao vivo, filmes e séries em 4K HDR. Fale
              direto com nosso atendimento e feche seu plano em minutos.
            </p>

            <div className="mt-6 pt-5 border-t border-[#163047] space-y-2.5 text-sm text-[#D1DEEB]">
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#0FC978] shrink-0" />
                <span>Planos a partir de R$ 23,90/mês no anual</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#0FC978] shrink-0" />
                <span>Teste grátis de 6h antes de confirmar o contrato</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Check className="w-4 h-4 text-[#0FC978] shrink-0" />
                <span>Suporte direto no {WHATSAPP_NUMBER_DISPLAY}</span>
              </div>
            </div>

            <a
              href={getWhatsAppUrl(
                'Olá! Quero fechar minha assinatura do VELOPLAYER e liberar meu acesso agora.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm font-semibold text-white bg-[#118CD6] hover:bg-[#0D78B8] rounded-md transition-all velo-cta-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
            >
              <MessageCircle className="w-4 h-4" />
              Fechar assinatura no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function StickyConversionBar() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 640);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible || dismissed) return null;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-30 bg-[#050E17]/95 backdrop-blur-md border-t border-[#1A94DA]/40"
      role="region"
      aria-label="Atalho para assinatura"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 h-14 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="text-xs sm:text-sm font-medium text-[#F2F7FC] truncate">
            +40 mil conteúdos em 4K
          </span>
          <span className="hidden md:inline text-xs font-mono tabular-nums text-[#5CC0F2] whitespace-nowrap">
            · A partir de R$ 23,90/mês · Teste 6h grátis
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={getWhatsAppUrl(
              'Olá! Quero fechar minha assinatura do VELOPLAYER agora.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#118CD6] hover:bg-[#0D78B8] rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            Assinar agora
          </a>

          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Ocultar barra de assinatura"
            className="w-8 h-8 rounded-md flex items-center justify-center text-[#9CB0C3] hover:text-white hover:bg-[#0E2740] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
