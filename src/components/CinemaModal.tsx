import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {useEffect, useState} from 'react';
import {
  Channel,
  getLiveProgram,
  getSlotTimeRange,
} from '../data/channels';
import {ChannelBadge} from './ChannelBadge';

interface CinemaModalProps {
  isOpen: boolean;
  channel: Channel;
  baseTime: Date;
  elapsedMinutes: number;
  isPlaying: boolean;
  isMuted: boolean;
  selectedQuality: string;
  selectedAudio: string;
  onClose: () => void;
  onTogglePlay: () => void;
  onToggleMute: () => void;
  onPrevChannel: () => void;
  onNextChannel: () => void;
}

export function CinemaModal({
  isOpen,
  channel,
  baseTime,
  elapsedMinutes,
  isPlaying,
  isMuted,
  selectedQuality,
  selectedAudio,
  onClose,
  onTogglePlay,
  onToggleMute,
  onPrevChannel,
  onNextChannel,
}: CinemaModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [channel.id]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrevChannel();
      if (e.key === 'ArrowRight') onNextChannel();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose, onPrevChannel, onNextChannel]);

  if (!isOpen) return null;

  const liveProgram = getLiveProgram(channel, elapsedMinutes);
  const progress = Math.max(
    4,
    Math.min(
      100,
      ((elapsedMinutes - liveProgram.startOffsetMin) / liveProgram.durationMin) *
        100
    )
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#02070D] flex flex-col justify-between"
      role="dialog"
      aria-modal="true"
      aria-label={`Modo cinema: ${channel.name}`}
    >
      {/* Background 4K media */}
      <div className="absolute inset-0 overflow-hidden">
        {channel.image && !imgError ? (
          <img
            src={channel.image}
            alt={liveProgram.title}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className={`w-full h-full object-cover ${
              isPlaying ? 'animate-cinema-drift' : ''
            }`}
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center"
            style={{background: channel.fallbackGradient}}
          >
            <div className="text-center px-6">
              <p className="font-mono text-sm text-[#5CC0F2] tabular-nums">
                CH {channel.number} · {channel.quality}
              </p>
              <p className="mt-2 font-display text-4xl font-bold text-[#F2F7FC]">
                {channel.name}
              </p>
            </div>
          </div>
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#030A11]/92 via-black/15 to-[#030A11]/75"
        />
      </div>

      {/* Top overlay bar */}
      <div className="relative z-10 flex items-center justify-between gap-4 px-6 lg:px-10 py-5">
        <div className="flex items-center gap-3.5 min-w-0">
          <ChannelBadge
            shortCode={channel.shortCode}
            accentColor={channel.accentColor}
          />
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#C5D4E2]">
              <span className="inline-flex items-center gap-1.5 text-[#0FC978] font-medium">
                <span className="w-2 h-2 rounded-full bg-[#0FC978]" />
                Ao vivo
              </span>
              <span>·</span>
              <span className="font-mono tabular-nums">CH {channel.number}</span>
              <span>·</span>
              <span className="truncate">{channel.name}</span>
            </div>
            <p className="text-sm sm:text-base font-medium text-white truncate">
              {liveProgram.title}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium text-[#F2F7FC] bg-[#0C1A29]/85 hover:bg-[#13293F] border border-[#1E3B56] rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
        >
          <X className="w-4 h-4" />
          Sair do modo cinema
        </button>
      </div>

      {/* Bottom control deck */}
      <div className="relative z-10 px-6 lg:px-10 pb-8 pt-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between text-xs text-[#C5D4E2] mb-2">
            <span>{getSlotTimeRange(baseTime, liveProgram)}</span>
            <span className="font-mono tabular-nums text-[#5CC0F2]">
              {selectedQuality} · {selectedAudio} · {channel.frameRate}
            </span>
          </div>

          <div className="h-1 w-full bg-white/20 rounded-full overflow-hidden mb-5">
            <div
              className="h-full bg-[#118CD6]"
              style={{width: `${progress}%`}}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onTogglePlay}
                className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-[#118CD6] hover:bg-[#0D78B8] text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
                aria-label={isPlaying ? 'Pausar transmissão' : 'Retomar transmissão'}
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5 fill-current" />
                )}
              </button>

              <button
                type="button"
                onClick={onToggleMute}
                className="inline-flex items-center justify-center w-11 h-11 rounded-md bg-[#0C1A29]/85 hover:bg-[#13293F] border border-[#1E3B56] text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
                aria-label={isMuted ? 'Ativar áudio' : 'Silenciar áudio'}
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
              </button>

              <div className="ml-3 hidden sm:block">
                <p className="text-sm font-medium text-white">
                  {liveProgram.genre}
                  {liveProgram.castOrHost ? ` · ${liveProgram.castOrHost}` : ''}
                </p>
                <p className="text-xs text-[#9CB0C3]">
                  Use as setas do teclado para trocar de canal instantaneamente.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onPrevChannel}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md bg-[#0C1A29]/85 hover:bg-[#13293F] border border-[#1E3B56] text-xs font-medium text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
              >
                <ChevronLeft className="w-4 h-4" />
                Canal anterior
              </button>
              <button
                type="button"
                onClick={onNextChannel}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-md bg-[#0C1A29]/85 hover:bg-[#13293F] border border-[#1E3B56] text-xs font-medium text-white transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5CC0F2]"
              >
                Próximo canal
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
