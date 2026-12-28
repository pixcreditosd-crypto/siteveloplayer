/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useEffect, useMemo, useState} from 'react';
import {CinemaModal} from './components/CinemaModal';
import {
  FaqAndClosingSection,
  SavingsComparisonSection,
  StickyConversionBar,
} from './components/ConversionSections';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {LiveGuideSection} from './components/LiveGuideSection';
import {SubscriberBenefitsSection} from './components/SubscriberBenefitsSection';
import {
  PlanOption,
  TechAndPlansSection,
} from './components/TechAndPlansSection';
import {TrialModal} from './components/TrialModal';
import {WorkWithUsSection} from './components/WorkWithUsSection';
import {
  CHANNELS,
  getElapsedMinutes,
  getEpgBaseTime,
} from './data/channels';

const STORAGE_FAVS = 'veloplayer_favorites';
const STORAGE_REMINDERS = 'veloplayer_reminders';

function readStoredList(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [now, setNow] = useState<Date>(() => new Date());
  const baseTime = useMemo(() => getEpgBaseTime(now), [now.getHours(), Math.floor(now.getMinutes() / 30)]);
  const elapsedMinutes = getElapsedMinutes(baseTime, now);

  const [activeChannelId, setActiveChannelId] = useState<string>(CHANNELS[0].id);
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStoredList(STORAGE_FAVS)
  );
  const [reminders, setReminders] = useState<string[]>(() =>
    readStoredList(STORAGE_REMINDERS)
  );

  // Playback state
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(75);
  const [selectedQuality, setSelectedQuality] = useState('Auto (4K HDR)');
  const [selectedAudio, setSelectedAudio] = useState(
    CHANNELS[0].audioTracks[0]
  );
  const [subtitlesOn, setSubtitlesOn] = useState(false);

  // Modals
  const [cinemaOpen, setCinemaOpen] = useState(false);
  const [trialModal, setTrialModal] = useState<{
    open: boolean;
    plan: PlanOption | null;
    cycle: 'monthly' | 'annual';
  }>({open: false, plan: null, cycle: 'annual'});

  // Update clock every 30s so live progress and "Agora" marker stay accurate
  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 30_000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_FAVS, JSON.stringify(favorites));
    } catch {
      // ignore storage quota errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_REMINDERS, JSON.stringify(reminders));
    } catch {
      // ignore storage quota errors
    }
  }, [reminders]);

  const activeChannel =
    CHANNELS.find((c) => c.id === activeChannelId) ?? CHANNELS[0];

  const handleSelectChannel = (channelId: string) => {
    setActiveChannelId(channelId);
    const next = CHANNELS.find((c) => c.id === channelId);
    if (next) {
      setSelectedAudio(next.audioTracks[0]);
    }
  };

  const scrollToGuide = () => {
    const el = document.getElementById('grade');
    el?.scrollIntoView({behavior: 'smooth', block: 'start'});
  };

  const handleTuneAndScroll = (channelId: string) => {
    handleSelectChannel(channelId);
    scrollToGuide();
  };

  const handlePrevChannel = () => {
    const idx = CHANNELS.findIndex((c) => c.id === activeChannel.id);
    const prevIdx = (idx - 1 + CHANNELS.length) % CHANNELS.length;
    handleSelectChannel(CHANNELS[prevIdx].id);
  };

  const handleNextChannel = () => {
    const idx = CHANNELS.findIndex((c) => c.id === activeChannel.id);
    const nextIdx = (idx + 1) % CHANNELS.length;
    handleSelectChannel(CHANNELS[nextIdx].id);
  };

  const handleToggleFavorite = (channelId: string) => {
    setFavorites((prev) =>
      prev.includes(channelId)
        ? prev.filter((id) => id !== channelId)
        : [...prev, channelId]
    );
  };

  const handleToggleReminder = (programId: string) => {
    setReminders((prev) =>
      prev.includes(programId)
        ? prev.filter((id) => id !== programId)
        : [...prev, programId]
    );
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val);
    if (val === 0) {
      setIsMuted(true);
    } else if (isMuted) {
      setIsMuted(false);
    }
  };

  const featuredChannels = useMemo(
    () => CHANNELS.filter((ch) => Boolean(ch.image)),
    []
  );

  return (
    <div className="min-h-screen bg-[#030A11] text-[#F2F7FC] flex flex-col">
      <Header />

      <main className="flex-1">
        <HeroSection
          featuredChannels={featuredChannels}
          elapsedMinutes={elapsedMinutes}
          onTuneAndScroll={handleTuneAndScroll}
          onExploreGuide={scrollToGuide}
        />

        <LiveGuideSection
          channels={CHANNELS}
          activeChannelId={activeChannel.id}
          baseTime={baseTime}
          now={now}
          favorites={favorites}
          reminders={reminders}
          isPlaying={isPlaying}
          isMuted={isMuted}
          volume={volume}
          selectedQuality={selectedQuality}
          selectedAudio={selectedAudio}
          subtitlesOn={subtitlesOn}
          onSelectChannel={handleSelectChannel}
          onToggleFavorite={handleToggleFavorite}
          onToggleReminder={handleToggleReminder}
          onTogglePlay={() => setIsPlaying((p) => !p)}
          onToggleMute={() => setIsMuted((m) => !m)}
          onVolumeChange={handleVolumeChange}
          onQualityChange={setSelectedQuality}
          onAudioChange={setSelectedAudio}
          onToggleSubtitles={() => setSubtitlesOn((s) => !s)}
          onPrevChannel={handlePrevChannel}
          onNextChannel={handleNextChannel}
          onOpenCinema={() => setCinemaOpen(true)}
        />

        <TechAndPlansSection
          middleSlot={
            <>
              <SubscriberBenefitsSection />
              <SavingsComparisonSection />
            </>
          }
          onSelectPlan={(plan, cycle) =>
            setTrialModal({open: true, plan, cycle})
          }
        />

        <WorkWithUsSection />
        <FaqAndClosingSection />
      </main>

      <Footer />
      <StickyConversionBar />

      <CinemaModal
        isOpen={cinemaOpen}
        channel={activeChannel}
        baseTime={baseTime}
        elapsedMinutes={elapsedMinutes}
        isPlaying={isPlaying}
        isMuted={isMuted}
        selectedQuality={selectedQuality}
        selectedAudio={selectedAudio}
        onClose={() => setCinemaOpen(false)}
        onTogglePlay={() => setIsPlaying((p) => !p)}
        onToggleMute={() => setIsMuted((m) => !m)}
        onPrevChannel={handlePrevChannel}
        onNextChannel={handleNextChannel}
      />

      <TrialModal
        isOpen={trialModal.open}
        plan={trialModal.plan}
        billingCycle={trialModal.cycle}
        onClose={() =>
          setTrialModal((prev) => ({...prev, open: false}))
        }
      />
    </div>
  );
}
