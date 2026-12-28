import {
  Bell,
  BellRing,
  ChevronLeft,
  ChevronRight,
  Heart,
  Maximize2,
  Pause,
  Play,
  Search,
  Subtitles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {useMemo, useState} from 'react';
import {
  CATEGORIES,
  Channel,
  ChannelCategory,
  EPG_WINDOW_MINUTES,
  ProgramSlot,
  formatTime,
  getElapsedMinutes,
  getLiveProgram,
  getSlotTimeRange,
} from '../data/channels';
import {ChannelBadge} from './ChannelBadge';

interface LiveGuideSectionProps {
  channels: Channel[];
  activeChannelId: string;
  baseTime: Date;
  now: Date;
  favorites: string[];
  reminders: string[];
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  selectedQuality: string;
  selectedAudio: string;
  subtitlesOn: boolean;
  onSelectChannel: (channelId: string) => void;
  onToggleFavorite: (channelId: string) => void;
  onToggleReminder: (programId: string) => void;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onVolumeChange: (val: number) => void;
  onQualityChange: (val: string) => void;
  onAudioChange: (val: string) => void;
  onToggleSubtitles: () => void;
  onPrevChannel: () => void;
  onNextChannel: () => void;
  onOpenCinema: () => void;
}

const QUALITY_OPTIONS = ['Auto (4K HDR)', '4K HDR', '1080p Full HD', '720p'];
const PX_PER_MINUTE = 4.4;
const TIMELINE_WIDTH = Math.round(EPG_WINDOW_MINUTES * PX_PER_MINUTE);

export function LiveGuideSection({
  channels,
  activeChannelId,
  baseTime,
  now,
  favorites,
  reminders,
  isPlaying,
  isMuted,
  volume,
  selectedQuality,
  selectedAudio,
  subtitlesOn,
  onSelectChannel,
  onToggleFavorite,
  onToggleReminder,
  onTogglePlay,
  onToggleMute,
  onVolumeChange,
  onQualityChange,
  onAudioChange,
  onToggleSubtitles,
  onPrevChannel,
  onNextChannel,
  onOpenCinema,
}: LiveGuideSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    'Todos' | ChannelCategory | 'Favoritos'
  >('Todos');
  const [only4K, setOnly4K] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [detailSlot, setDetailSlot] = useState<{
    channel: Channel;
    slot: ProgramSlot;
  } | null>(null);

  const elapsedMinutes = getElapsedMinutes(baseTime, now);

  const activeChannel =
    channels.find((c) => c.id === activeChannelId) ?? channels[0];
  const liveProgram = getLiveProgram(activeChannel, elapsedMinutes);
  const isFavorite = favorites.includes(activeChannel.id);

  const liveProgressPct = Math.max(
    4,
    Math.min(
      100,
      ((elapsedMinutes - liveProgram.startOffsetMin) / liveProgram.durationMin) *
        100
    )
  );

  const filteredChannels = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return channels.filter((ch) => {
      if (selectedCategory === 'Favoritos' && !favorites.includes(ch.id)) {
        return false;
      }
      if (
        selectedCategory !== 'Todos' &&
        selectedCategory !== 'Favoritos' &&
        ch.category !== selectedCategory
      ) {
        return false;
      }
      if (only4K && !ch.is4K) return false;
      if (q) {
        const matchesChannel =
          ch.name.toLowerCase().includes(q) || ch.number.includes(q);
        const matchesProgram = ch.programs.some((p) =>
          p.title.toLowerCase().includes(q)
        );
        return matchesChannel || matchesProgram;
      }
      return true;
    });
  }, [channels, selectedCategory, only4K, searchQuery, favorites]);

  const timeTicks = useMemo(() => {
    const ticks: Array<{offset: number; label: string}> = [];
    for (let m = 0; m < EPG_WINDOW_MINUTES; m += 30) {
      const t = new Date(baseTime.getTime() + m * 60_000);
      ticks.push({
        offset: m,
        label: formatTime(t),
      });
    }
    return ticks;
  }, [baseTime]);

  const handleProgramClick = (channel: Channel, slot: ProgramSlot) => {
    const isSlotLive =
      elapsedMinutes >= slot.startOffsetMin &&
      elapsedMinutes < slot.startOffsetMin + slot.durationMin;

    if (isSlotLive) {
      onSelectChannel(channel.id);
      setDetailSlot(null);
    } else {
      setDetailSlot({channel, slot});
    }
  };

  const audioOptions = activeChannel.audioTracks;
  const resolvedAudio = audioOptions.includes(selectedAudio)
    ? selectedAudio
    : audioOptions[0];

  return (
    <section
      id="grade"
      className="relative py-20 lg:py-24 bg-[#030A11] velo-grid-bg border-t border-[#142A3E] scroll-mt-16"
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-medium text-[#5CC0F2] mb-2">
              Player ao vivo & guia eletrônico
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F2F7FC]">
              Grade de canais ao vivo
            </h2>
          </div>

          <p className="text-sm text-[#9CB0C3] max-w-md leading-relaxed">
            Clique em qualquer programa no ar para sintonizar instantaneamente ou
            toque nos horários futuros para ativar um lembrete.
          </p>
        </div>

        {/* Active 4K Theater Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch mb-12">
          {/* Player Screen (8 cols) */}
          <div className="lg:col-span-8 flex flex-col bg-[#08131E] border border-[#163047] rounded-xl overflow-hidden">
            <div className="relative aspect-video bg-[#02070D] overflow-hidden">
              {activeChannel.image && !imgErrors[activeChannel.id] ? (
                <img
                  key={activeChannel.id}
                  src={activeChannel.image}
                  alt={`${activeChannel.name} — ${liveProgram.title}`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgErrors((prev) => ({
                      ...prev,
                      [activeChannel.id]: true,
                    }))
                  }
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    isPlaying ? 'animate-cinema-drift' : 'opacity-75'
                  }`}
                />
              ) : (
                <div
                  className="w-full h-full flex flex-col items-center justify-center p-8 text-center"
                  style={{background: activeChannel.fallbackGradient}}
                >
                  <ChannelBadge
                    shortCode={activeChannel.shortCode}
                    accentColor={activeChannel.accentColor}
                  />
                  <p className="mt-4 font-display text-2xl sm:text-3xl font-bold text-[#F2F7FC]">
                    {activeChannel.name}
                  </p>
                  <p className="mt-1.5 text-sm text-[#C5D4E2] max-w-md">
                    {liveProgram.title}
                  </p>
                  <p className="mt-3 text-xs font-mono tabular-nums text-[#5CC0F2]">
                    {activeChannel.quality} · {activeChannel.frameRate} ·{' '}
                    {activeChannel.bitrateMbps}
                  </p>
                </div>
              )}

              {/* Bottom scrim & subtitles simulation */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-[#030A11]/92 via-[#030A11]/40 to-transparent"
              />

              {subtitlesOn && (
                <div className="absolute bottom-16 inset-x-0 flex justify-center px-6 pointer-events-none">
                  <p className="bg-[#030A11]/85 border border-[#1E3B56] text-[#F2F7FC] text-xs sm:text-sm px-3 py-1 rounded">
                    [Transmissão em {activeChannel.quality} — {activeChannel.audioFormat}]
                  </p>
                </div>
              )}

              {/* Top discreet metadata */}
              <div className="absolute top-0 inset-x-0 flex items-center justify-between p-4 sm:p-5 bg-gradient-to-b from-[#030A11]/80 to-transparent">
                <div className="flex items-center gap-2 text-xs font-medium text-white">
                  <span className="inline-flex items-center gap-1.5 text-[#0FC978]">
                    <span
                      className="w-2 h-2 rounded-full bg-[#0FC978]"
                      aria-hidden="true"
                    />
                    Ao vivo
                  </span>
                  <span className="text-white/40">·</span>
                  <span className="font-mono tabular-nums">
                    {activeChannel.number}
                  </span>
                  <span className="text-white/40">·</span>
                  <span>{activeChannel.name}</span>
                </div>

                <span className="text-xs font-mono tabular-nums text-[#5CC0F2]">
                  {selectedQuality === 'Auto (4K HDR)'
                    ? activeChannel.quality
                    : selectedQuality}{' '}
                  · {activeChannel.frameRate}
                </span>
              </div>

              {/* Bottom playback controls */}
              <div className="absolute bottom-0 inset-x-0 px-4 sm:px-5 pb-3.5 pt-2">
                <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden mb-3">
                  <div
                    className="h-full bg-[#118CD6] transition-transform duration-300"
                    style={{width: `${liveProgressPct}%`}}
                  />
                </div>

                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={onTogglePlay}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-[#118CD6] hover:bg-[#0D78B8] text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
                      aria-label={isPlaying ? 'Pausar prévia' : 'Reproduzir prévia'}
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 fill-current" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={onToggleMute}
                      className="inline-flex items-center justify-center w-9 h-9 rounded-md text-white/90 hover:bg-[#0E2740]/90 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
                      aria-label={isMuted ? 'Ativar som' : 'Silenciar'}
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>

                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={isMuted ? 0 : volume}
                      onChange={(e) => onVolumeChange(Number(e.target.value))}
                      aria-label="Controle de volume"
                      className="hidden sm:block w-20 accent-[#118CD6] cursor-pointer"
                    />

                    <span className="ml-1 text-xs font-mono tabular-nums text-[#C5D4E2] whitespace-nowrap">
                      {getSlotTimeRange(baseTime, liveProgram)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={onToggleSubtitles}
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2] ${
                        subtitlesOn
                          ? 'bg-[#118CD6] text-white'
                          : 'text-white/85 hover:bg-[#0E2740]/90'
                      }`}
                      aria-label={
                        subtitlesOn ? 'Desativar legendas' : 'Ativar legendas'
                      }
                      aria-pressed={subtitlesOn}
                    >
                      <Subtitles className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleFavorite(activeChannel.id)}
                      className={`inline-flex items-center justify-center w-9 h-9 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2] ${
                        isFavorite
                          ? 'text-[#5CC0F2] bg-[#0E2740]'
                          : 'text-white/85 hover:bg-[#0E2740]/90'
                      }`}
                      aria-label={
                        isFavorite
                          ? 'Remover canal dos favoritos'
                          : 'Adicionar canal aos favoritos'
                      }
                      aria-pressed={isFavorite}
                    >
                      <Heart
                        className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`}
                      />
                    </button>

                    <button
                      type="button"
                      onClick={onOpenCinema}
                      className="inline-flex items-center gap-1.5 px-3 h-9 rounded-md bg-[#0C1A29]/90 hover:bg-[#13293F] border border-[#1E3B56] text-xs font-medium text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Modo cinema</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Active Channel Information & Stream Controls (4 cols) */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-[#08131E] border border-[#163047] rounded-xl p-6">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <ChannelBadge
                    shortCode={activeChannel.shortCode}
                    accentColor={activeChannel.accentColor}
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-xs tabular-nums text-[#5CC0F2]">
                      Canal {activeChannel.number} · {activeChannel.category}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#F2F7FC] truncate">
                      {activeChannel.name}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={onPrevChannel}
                    className="w-8 h-8 rounded-md border border-[#1A354E] hover:bg-[#0E2740] flex items-center justify-center text-[#C5D4E2] transition-colors"
                    aria-label="Canal anterior"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onNextChannel}
                    className="w-8 h-8 rounded-md border border-[#1A354E] hover:bg-[#0E2740] flex items-center justify-center text-[#C5D4E2] transition-colors"
                    aria-label="Próximo canal"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#142A3E]">
                <p className="text-xs font-medium text-[#9CB0C3]">
                  Em exibição agora · {liveProgram.genre} · Classificação{' '}
                  {liveProgram.rating}
                </p>
                <h4 className="mt-1.5 font-display text-xl font-bold text-[#F2F7FC] leading-snug">
                  {liveProgram.title}
                </h4>
                <p className="mt-2.5 text-sm text-[#B5C6D6] leading-relaxed">
                  {liveProgram.synopsis}
                </p>
                {liveProgram.castOrHost && (
                  <p className="mt-2 text-xs text-[#6C849A]">
                    {liveProgram.castOrHost}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[#142A3E] space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <label className="block">
                  <span className="block text-xs text-[#9CB0C3] mb-1.5">
                    Qualidade
                  </span>
                  <select
                    value={selectedQuality}
                    onChange={(e) => onQualityChange(e.target.value)}
                    className="w-full h-10 px-2.5 text-xs font-medium bg-[#0C1A29] border border-[#1A354E] rounded-md text-[#F2F7FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6]"
                  >
                    {QUALITY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="block text-xs text-[#9CB0C3] mb-1.5">
                    Faixa de áudio
                  </span>
                  <select
                    value={resolvedAudio}
                    onChange={(e) => onAudioChange(e.target.value)}
                    className="w-full h-10 px-2.5 text-xs font-medium bg-[#0C1A29] border border-[#1A354E] rounded-md text-[#F2F7FC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6]"
                  >
                    {audioOptions.map((track) => (
                      <option key={track} value={track}>
                        {track}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="flex items-center justify-between text-xs font-mono tabular-nums pt-1">
                <span className="text-[#0FC978]">
                  Taxa: {activeChannel.bitrateMbps}
                </span>
                <span className="text-[#9CB0C3]">
                  {activeChannel.audioFormat}
                </span>
                <span className="text-[#5CC0F2]">{activeChannel.frameRate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Toolbar for EPG (echoing app's dark rounded tab bar) */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div
            className="flex items-center gap-1 p-1 bg-[#08131E] border border-[#142A3E] rounded-lg overflow-x-auto epg-scroll"
            role="tablist"
            aria-label="Filtrar canais por categoria"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              const label =
                category === 'Favoritos' && favorites.length > 0
                  ? `Favoritos (${favorites.length})`
                  : category;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6] ${
                    active
                      ? 'bg-[#0E2740] border-[#1A94DA] text-[#F2F7FC]'
                      : 'border-transparent text-[#9CB0C3] hover:text-[#F2F7FC] hover:bg-[#0C1D2E]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <div className="relative flex-1 md:w-64">
              <Search
                className="w-4 h-4 text-[#6C849A] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar canal ou programa..."
                aria-label="Buscar canal ou programa"
                className="w-full h-10 pl-9 pr-3 text-xs bg-[#08131E] border border-[#163047] rounded-md text-[#F2F7FC] placeholder:text-[#6C849A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6]"
              />
            </div>

            <button
              type="button"
              onClick={() => setOnly4K((prev) => !prev)}
              aria-pressed={only4K}
              className={`h-10 px-3.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6] ${
                only4K
                  ? 'bg-[#118CD6] border-[#118CD6] text-white'
                  : 'bg-[#08131E] border-[#163047] text-[#C5D4E2] hover:border-[#1A94DA] hover:text-white'
              }`}
            >
              Apenas 4K
            </button>
          </div>
        </div>

        {/* EPG Horizontal Timeline Matrix */}
        <div className="bg-[#08131E] border border-[#163047] rounded-xl overflow-hidden">
          {filteredChannels.length === 0 ? (
            <div className="py-16 px-6 text-center">
              <p className="font-display text-lg font-semibold text-[#F2F7FC]">
                Nenhum canal encontrado
              </p>
              <p className="mt-1.5 text-sm text-[#9CB0C3]">
                {selectedCategory === 'Favoritos'
                  ? 'Adicione canais clicando no ícone de coração no player para montar sua lista.'
                  : 'Ajuste sua busca ou desative os filtros para visualizar toda a grade.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('Todos');
                  setOnly4K(false);
                  setSearchQuery('');
                }}
                className="mt-5 px-4 py-2 text-xs font-semibold text-white bg-[#118CD6] hover:bg-[#0D78B8] rounded-md transition-colors"
              >
                Mostrar todos os canais
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto epg-scroll">
              <div
                style={{
                  minWidth: `${230 + TIMELINE_WIDTH}px`,
                }}
              >
                {/* Time ruler header */}
                <div className="flex border-b border-[#142A3E] bg-[#050E17]">
                  <div className="w-[230px] shrink-0 sticky left-0 z-20 bg-[#050E17] px-4 py-3 border-r border-[#142A3E] flex items-center justify-between text-xs font-medium text-[#9CB0C3]">
                    <span>Canais ({filteredChannels.length})</span>
                    <span className="font-mono tabular-nums text-[#5CC0F2]">
                      {formatTime(now)}
                    </span>
                  </div>

                  <div
                    className="relative flex"
                    style={{width: `${TIMELINE_WIDTH}px`}}
                  >
                    {timeTicks.map((tick) => (
                      <div
                        key={tick.offset}
                        className="shrink-0 px-3 py-3 text-xs font-mono tabular-nums text-[#9CB0C3] border-r border-[#112335]"
                        style={{width: `${30 * PX_PER_MINUTE}px`}}
                      >
                        {tick.label}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Channel rows */}
                <div className="divide-y divide-[#112335] relative">
                  {filteredChannels.map((channel) => {
                    const isChannelActive = channel.id === activeChannel.id;
                    const fav = favorites.includes(channel.id);

                    return (
                      <div
                        key={channel.id}
                        className={`flex transition-colors ${
                          isChannelActive
                            ? 'bg-[#0C2033]/55'
                            : 'hover:bg-[#0C1A29]/45'
                        }`}
                      >
                        {/* Sticky channel label column */}
                        <button
                          type="button"
                          onClick={() => {
                            onSelectChannel(channel.id);
                            setDetailSlot(null);
                          }}
                          className={`w-[230px] shrink-0 sticky left-0 z-20 px-4 py-3.5 text-left border-r border-[#142A3E] flex items-center gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#118CD6] ${
                            isChannelActive
                              ? 'bg-[#0C1E30] hover:bg-[#10263C]'
                              : 'bg-[#08131E] hover:bg-[#0C1D2E]'
                          }`}
                        >
                          <ChannelBadge
                            shortCode={channel.shortCode}
                            accentColor={channel.accentColor}
                            size="sm"
                          />
                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-sm font-medium text-[#F2F7FC] truncate">
                                {channel.name}
                              </span>
                              {fav && (
                                <Heart
                                  className="w-3.5 h-3.5 text-[#5CC0F2] fill-current shrink-0"
                                  aria-label="Favorito"
                                />
                              )}
                            </div>
                            <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#9CB0C3] font-mono tabular-nums">
                              <span>{channel.number}</span>
                              <span>·</span>
                              <span
                                className={
                                  channel.is4K ? 'text-[#5CC0F2]' : undefined
                                }
                              >
                                {channel.quality}
                              </span>
                            </div>
                          </div>
                        </button>

                        {/* Timeline slots */}
                        <div
                          className="relative h-[74px] shrink-0"
                          style={{width: `${TIMELINE_WIDTH}px`}}
                        >
                          {/* Subtle current time marker line */}
                          <div
                            aria-hidden="true"
                            className="absolute top-0 bottom-0 w-px bg-[#118CD6]/85 z-10 pointer-events-none"
                            style={{left: `${elapsedMinutes * PX_PER_MINUTE}px`}}
                          />

                          {channel.programs.map((slot) => {
                            const left = slot.startOffsetMin * PX_PER_MINUTE;
                            const width = Math.max(
                              110,
                              slot.durationMin * PX_PER_MINUTE - 4
                            );
                            const isSlotLive =
                              elapsedMinutes >= slot.startOffsetMin &&
                              elapsedMinutes <
                                slot.startOffsetMin + slot.durationMin;
                            const hasReminder = reminders.includes(slot.id);
                            const isDetailSelected =
                              detailSlot?.slot.id === slot.id;

                            return (
                              <button
                                key={slot.id}
                                type="button"
                                onClick={() => handleProgramClick(channel, slot)}
                                style={{left: `${left + 2}px`, width: `${width}px`}}
                                className={`absolute top-2 bottom-2 px-3 py-2 rounded-md text-left border transition-colors overflow-hidden flex flex-col justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#118CD6] ${
                                  isSlotLive && isChannelActive
                                    ? 'bg-[#0E2740] border-[#1A94DA] text-white'
                                    : isSlotLive
                                    ? 'bg-[#0C1D2E] border-[#1C3B58] hover:border-[#1A94DA]/70 text-[#F2F7FC]'
                                    : isDetailSelected
                                    ? 'bg-[#10253A] border-[#5CC0F2]/60 text-[#F2F7FC]'
                                    : 'bg-[#060F18] border-[#112335] hover:bg-[#0B1A29] hover:border-[#1C3B58] text-[#C5D4E2]'
                                }`}
                              >
                                <div className="flex items-center justify-between gap-2 text-[11px] text-[#9CB0C3]">
                                  <span className="font-mono tabular-nums truncate">
                                    {getSlotTimeRange(baseTime, slot)}
                                    {isSlotLive ? (
                                      <span className="text-[#0FC978]">
                                        {' '}
                                        · No ar
                                      </span>
                                    ) : null}
                                  </span>
                                  {hasReminder && (
                                    <BellRing
                                      className="w-3.5 h-3.5 text-[#F5AF14] shrink-0"
                                      aria-label="Lembrete ativado"
                                    />
                                  )}
                                </div>
                                <p className="mt-0.5 text-xs sm:text-[13px] font-medium truncate">
                                  {slot.title}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Selected upcoming program detail drawer inside guide container */}
          {detailSlot && (
            <div className="border-t border-[#163047] bg-[#0B1A29] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#9CB0C3]">
                  <span className="font-medium text-[#5CC0F2]">
                    {detailSlot.channel.name}
                  </span>
                  <span>·</span>
                  <span className="font-mono tabular-nums">
                    {getSlotTimeRange(baseTime, detailSlot.slot)}
                  </span>
                  <span>·</span>
                  <span>{detailSlot.slot.genre}</span>
                  <span>·</span>
                  <span>Classificação {detailSlot.slot.rating}</span>
                </div>
                <h4 className="mt-1 font-display text-lg font-bold text-[#F2F7FC]">
                  {detailSlot.slot.title}
                </h4>
                <p className="mt-1 text-sm text-[#B5C6D6] leading-relaxed">
                  {detailSlot.slot.synopsis}
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => onToggleReminder(detailSlot.slot.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2] ${
                    reminders.includes(detailSlot.slot.id)
                      ? 'bg-[#0E2740] border border-[#F5AF14]/60 text-[#F5AF14] hover:bg-[#133252]'
                      : 'bg-[#118CD6] text-white hover:bg-[#0D78B8]'
                  }`}
                >
                  {reminders.includes(detailSlot.slot.id) ? (
                    <>
                      <BellRing className="w-4 h-4 text-[#F5AF14]" />
                      Lembrete salvo
                    </>
                  ) : (
                    <>
                      <Bell className="w-4 h-4" />
                      Lembrar-me
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setDetailSlot(null)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#1E3B56] text-[#9CB0C3] hover:text-white hover:bg-[#13293F] transition-colors"
                  aria-label="Fechar detalhes do programa"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
