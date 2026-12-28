import {ArrowRight, Download, MessageCircle, Play} from 'lucide-react';
import {useState} from 'react';
import {
  Channel,
  HERO_BACKDROP,
  getLiveProgram,
} from '../data/channels';
import {
  APK_DOWNLOAD_URL,
  APK_VERSION,
  WHATSAPP_NUMBER_DISPLAY,
  getWhatsAppUrl,
} from '../data/links';

interface HeroSectionProps {
  featuredChannels: Channel[];
  elapsedMinutes: number;
  onTuneAndScroll: (channelId: string) => void;
  onExploreGuide: () => void;
}

export function HeroSection({
  featuredChannels,
  elapsedMinutes,
  onTuneAndScroll,
  onExploreGuide,
}: HeroSectionProps) {
  const [heroPreviewId, setHeroPreviewId] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});

  const previewChannel = heroPreviewId
    ? featuredChannels.find((c) => c.id === heroPreviewId) ?? null
    : null;

  const activeImage = previewChannel?.image ?? HERO_BACKDROP;
  const activeKey = previewChannel?.id ?? 'default-hero';
  const activeProgram = previewChannel
    ? getLiveProgram(previewChannel, elapsedMinutes)
    : null;

  return (
    <section
      id="topo"
      className="relative min-h-[90vh] lg:min-h-[820px] flex flex-col justify-between pt-24 pb-8 lg:pb-12 overflow-hidden bg-[#030A11]"
    >
      {/* Full-bleed atmospheric 16:9 backdrop with measured scrim */}
      <div className="absolute inset-0">
        {!imgFailed[activeKey] ? (
          <img
            key={activeKey}
            src={activeImage}
            alt={
              previewChannel
                ? `Prévia ao vivo do canal ${previewChannel.name}`
                : 'Sala moderna de cinema com tela OLED 4K exibindo o VELOPLAYER'
            }
            referrerPolicy="no-referrer"
            onError={() =>
              setImgFailed((prev) => ({...prev, [activeKey]: true}))
            }
            className="w-full h-full object-cover object-center animate-cinema-drift opacity-90 transition-opacity duration-500"
          />
        ) : (
          <div
            className="w-full h-full"
            style={{
              background:
                previewChannel?.fallbackGradient ??
                'radial-gradient(circle at 70% 35%, #0c2640 0%, #030a11 72%)',
            }}
          />
        )}

        {/* Measured futuristic navy contrast scrims guaranteeing WCAG AA text contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#030A11] via-[#030A11]/86 to-[#030A11]/25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#030A11] via-[#030A11]/35 to-[#030A11]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 velo-ambient-radial pointer-events-none"
        />
      </div>

      {/* Main editorial focal anchor */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-6 lg:px-10 my-auto py-12 lg:py-16">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-[#5CC0F2] mb-5">
            {previewChannel ? (
              <>
                <span className="inline-flex items-center gap-1.5 text-[#0FC978]">
                  <span
                    className="w-2 h-2 rounded-full bg-[#0FC978]"
                    aria-hidden="true"
                  />
                  Ao vivo
                </span>
                <span aria-hidden="true" className="text-[#3C5C78]">
                  ·
                </span>
                <span className="font-mono tabular-nums text-[#C5D4E2]">
                  CH {previewChannel.number}
                </span>
                <span aria-hidden="true" className="text-[#3C5C78]">
                  ·
                </span>
                <span>{previewChannel.quality}</span>
                <span aria-hidden="true" className="text-[#3C5C78]">
                  ·
                </span>
                <span className="text-[#9CB0C3]">{previewChannel.audioFormat}</span>
              </>
            ) : (
              <>
                <span>A TV do futuro</span>
                <span aria-hidden="true" className="text-[#3C5C78]">
                  ·
                </span>
                <span>+40 mil conteúdos</span>
                <span aria-hidden="true" className="text-[#3C5C78]">
                  ·
                </span>
                <span className="text-[#0FC978]">Teste grátis de 6h</span>
              </>
            )}
          </div>

          <h1 className="font-display font-bold text-[#F2F7FC] tracking-[-0.035em] leading-[1.04] text-[clamp(2.45rem,4.6vw,4.15rem)]">
            {previewChannel && activeProgram
              ? activeProgram.title
              : 'Pare de pagar caro em vários apps. Tenha tudo em 4K aqui.'}
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#B5C6D6] leading-relaxed max-w-xl">
            {previewChannel && activeProgram
              ? activeProgram.synopsis
              : 'Mais de 40 mil conteúdos ao vivo, filmes e séries a partir de R$ 23,90/mês. Teste 6 horas grátis e feche seu plano direto pelo WhatsApp.'}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            {previewChannel ? (
              <button
                type="button"
                onClick={() => onTuneAndScroll(previewChannel.id)}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#118CD6] hover:bg-[#0D78B8] rounded-md transition-all velo-cta-glow whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
              >
                <Play className="w-4 h-4 fill-current" />
                Sintonizar {previewChannel.name}
              </button>
            ) : (
              <a
                href={getWhatsAppUrl(
                  'Olá! Quero fechar minha assinatura do VELOPLAYER e liberar meu acesso.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 text-sm font-semibold text-white bg-[#118CD6] hover:bg-[#0D78B8] rounded-md transition-all velo-cta-glow whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
              >
                <MessageCircle className="w-4 h-4" />
                Assinar agora no WhatsApp
              </a>
            )}

            {!previewChannel && (
              <a
                href={APK_DOWNLOAD_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-2 text-sm font-medium text-[#5CC0F2] hover:text-white border-b border-[#5CC0F2]/40 hover:border-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2] rounded-sm"
              >
                <Download className="w-4 h-4" />
                Baixar APK {APK_VERSION}
              </a>
            )}

            {!previewChannel && (
              <button
                type="button"
                onClick={onExploreGuide}
                className="inline-flex items-center gap-1.5 py-2 text-sm font-medium text-[#C5D4E2] hover:text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6] rounded-sm"
              >
                Ver grade
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

          <p className="mt-4 text-xs text-[#9CB0C3]">
            Sem fidelidade · Liberação imediata no WhatsApp{' '}
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono tabular-nums text-[#0FC978] hover:underline"
            >
              {WHATSAPP_NUMBER_DISPLAY}
            </a>
          </p>

          {previewChannel && (
            <button
              type="button"
              onClick={() => setHeroPreviewId(null)}
              className="mt-4 text-xs text-[#9CB0C3] hover:text-[#5CC0F2] transition-colors underline underline-offset-4"
            >
              Voltar à capa principal
            </button>
          )}
        </div>
      </div>

      {/* Bottom quick channel preview switcher strip */}
      <div className="relative z-10 max-w-[1360px] w-full mx-auto px-6 lg:px-10">
        <div className="border-t border-[#142A3E] pt-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-[#9CB0C3]">
              Destaques no ar agora — selecione para pré-visualizar
            </span>
            <span className="hidden sm:inline text-xs font-mono tabular-nums text-[#5CC0F2]">
              60 fps · HDR10+ · +40 mil títulos
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {featuredChannels.slice(0, 4).map((channel) => {
              const live = getLiveProgram(channel, elapsedMinutes);
              const isSelected = heroPreviewId === channel.id;

              return (
                <button
                  key={channel.id}
                  type="button"
                  onClick={() => setHeroPreviewId(channel.id)}
                  className={`group text-left p-3.5 rounded-lg border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6] ${
                    isSelected
                      ? 'velo-frame bg-[#0E2740]/95'
                      : 'bg-[#08131E]/82 hover:bg-[#0C1D2E]/92 border-[#163047] hover:border-[#1A94DA]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-[#9CB0C3]">
                    <span className="font-mono tabular-nums text-[#C5D4E2]">
                      {channel.number} · {channel.name}
                    </span>
                    <span
                      className={`font-mono tabular-nums shrink-0 ${
                        channel.is4K ? 'text-[#5CC0F2]' : 'text-[#9CB0C3]'
                      }`}
                    >
                      {channel.is4K ? '4K' : 'HD'}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm font-medium text-[#F2F7FC] truncate">
                    {live.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#9CB0C3] truncate">
                    {channel.category} · {channel.audioFormat}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
