import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface JourneyScene {
  index: number;
  start: number;
  end: number;
  caption: string;
  isFinale?: boolean;
}

export const JOURNEY_SCENES: JourneyScene[] = [
  { index: 1, start: 0, end: 2, caption: 'It begins with an emotion.' },
  { index: 2, start: 2, end: 4, caption: 'Words written from the heart.' },
  { index: 3, start: 4, end: 6, caption: 'Every detail matters.' },
  { index: 4, start: 6, end: 8, caption: 'Sealed with love.' },
  { index: 5, start: 8, end: 10, caption: 'A little touch of nature.' },
  { index: 6, start: 10, end: 12, caption: 'Choosing the perfect vessel.' },
  { index: 7, start: 12, end: 14, caption: 'Sculpted with creativity.' },
  { index: 8, start: 14, end: 16, caption: 'A fragrance. A feeling. A moment.' },
  { index: 9, start: 16, end: 18, caption: 'Little treasures, made by hand.' },
  { index: 10, start: 18, end: 20, caption: 'Not Just Handmade. Made With Emotion.', isFinale: true },
];

const DURATION_SECONDS = 20;

export const HeroPictureToFilmCard: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [showVideo, setShowVideo] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);

  useEffect(() => {
    if (!showVideo) {
      const timer = window.setTimeout(() => {
        setShowVideo(true);
      }, 3500);
      return () => window.clearTimeout(timer);
    }

    const videoEl = videoRef.current;
    if (videoEl) {
      videoEl.currentTime = 0;
      videoEl.muted = isMuted;
      videoEl.play().catch(() => {});
    }
  }, [showVideo]);

  useEffect(() => {
    if (!showVideo) return;
    let rafId = 0;
    const syncFrame = () => {
      const videoEl = videoRef.current;
      if (videoEl && !videoEl.paused && !videoEl.ended) {
        setCurrentTime(videoEl.currentTime);
      }
      rafId = window.requestAnimationFrame(syncFrame);
    };
    rafId = window.requestAnimationFrame(syncFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, [showVideo]);

  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted) {
        videoRef.current.volume = 0.5;
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const activeScene =
    JOURNEY_SCENES.find((scene) => currentTime >= scene.start && currentTime < scene.end) ||
    JOURNEY_SCENES[JOURNEY_SCENES.length - 1];

  const progressPercent = Math.min(100, Math.max(0, (currentTime / DURATION_SECONDS) * 100));

  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-[#D4B88B] p-1 border border-[#7E5534]/50 shadow-inner">
      <img
        src="/assets/aistudio/IMG_2651_8a60e8f6.jpeg"
        alt="Handmade Botanical Envelope & Letter"
        className={`w-full h-full object-cover filter sepia-[0.14] transition-opacity duration-1000 ease-in-out ${
          showVideo ? 'opacity-0' : 'opacity-100'
        }`}
      />

      <video
        ref={videoRef}
        src="/assets/craft-journey-20s-9x16.mp4"
        muted={isMuted}
        playsInline
        preload="auto"
        onEnded={() => {
          setShowVideo(false);
          setCurrentTime(0);
        }}
        className={`absolute inset-1 w-[calc(100%-0.5rem)] h-[calc(100%-0.5rem)] object-cover transition-opacity duration-1000 ease-in-out ${
          showVideo ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Scrim, captions, sound toggle & subtle amber progress only while video is playing */}
      <div
        className={`pointer-events-none absolute inset-1 transition-opacity duration-700 ${
          showVideo ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#19110C]/85 via-[#19110C]/20 to-transparent"
        />

        <button
          type="button"
          onClick={toggleSound}
          aria-label={isMuted ? 'Unmute ambient music' : 'Mute ambient music'}
          className={`pointer-events-auto absolute top-2.5 right-2.5 z-20 flex items-center justify-center w-8 h-8 rounded-full bg-[#1C140F]/55 hover:bg-[#1C140F]/80 border border-[#E6C999]/40 text-[#FAF3E6] backdrop-blur-sm transition-colors ${
            showVideo ? '' : 'pointer-events-none'
          }`}
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-[#E6C999]" />}
        </button>

        <div className="absolute inset-x-0 bottom-4 z-10 px-4 text-center">
          <div key={activeScene.index} className="animate-fadeIn">
            <p
              className={`font-serif text-[#FAF2E4] drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] text-balance ${
                activeScene.isFinale
                  ? 'text-base sm:text-lg font-semibold tracking-wide'
                  : 'italic text-sm sm:text-base tracking-wide'
              }`}
            >
              {activeScene.caption}
            </p>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#FAF6EE]/15 z-20">
          <div
            className="h-full bg-gradient-to-r from-[#D7AE76] via-[#E9C9B8] to-[#E6C999]"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export const CinematicJourneyFilm: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl) return;
    videoEl.muted = isMuted;
    videoEl.play().catch(() => {});
  }, [isDesktop]);

  useEffect(() => {
    let rafId = 0;
    const syncFrame = () => {
      const videoEl = videoRef.current;
      if (videoEl && !videoEl.paused && !videoEl.ended) {
        setCurrentTime(videoEl.currentTime % DURATION_SECONDS);
      }
      rafId = window.requestAnimationFrame(syncFrame);
    };
    rafId = window.requestAnimationFrame(syncFrame);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
      if (!nextMuted) {
        videoRef.current.volume = 0.55;
        videoRef.current.play().catch(() => {});
      }
    }
  };

  const activeScene =
    JOURNEY_SCENES.find((scene) => currentTime >= scene.start && currentTime < scene.end) ||
    JOURNEY_SCENES[JOURNEY_SCENES.length - 1];

  const progressPercent = Math.min(100, Math.max(0, (currentTime / DURATION_SECONDS) * 100));
  const videoSrc = isDesktop
    ? '/assets/craft-journey-20s-16x9.mp4'
    : '/assets/craft-journey-20s-9x16.mp4';
  const posterSrc = '/src/assets/images/journey_s1_card_painting_1797419788884.jpg';

  return (
    <div
      data-journey-stop="film"
      data-journey-group="film"
      className="relative mx-auto w-full max-w-[360px] md:max-w-none aspect-[9/16] md:aspect-[16/9] rounded-2xl overflow-hidden bg-[#1D1510] shadow-2xl border border-[#C9A875]/35 select-none"
    >
      <video
        key={videoSrc}
        ref={videoRef}
        src={videoSrc}
        poster={posterSrc}
        autoPlay
        loop
        muted={isMuted}
        playsInline
        preload="auto"
        className="w-full h-full object-cover"
      />

      {/* Warm candlelight vignette scrim for high typography legibility without obscuring artisan texture */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          activeScene.isFinale
            ? 'bg-gradient-to-t from-[#19110C]/85 via-[#19110C]/35 to-[#19110C]/20'
            : 'bg-gradient-to-t from-[#19110C]/82 via-[#19110C]/22 to-transparent'
        }`}
      />

      {/* Sound toggle (muted by default for seamless autoplay; unlocks subtle instrumental ambience) */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={isMuted ? 'Unmute ambient music' : 'Mute ambient music'}
        className="absolute top-3.5 right-3.5 sm:top-5 sm:right-5 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-[#1C140F]/55 hover:bg-[#1C140F]/80 border border-[#E6C999]/40 text-[#FAF3E6] backdrop-blur-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E6C999]"
      >
        {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-[#E6C999]" />}
      </button>

      {/* Delicate Synchronized On-Screen Story Typography (No Brand Names, No Logos, No Watermarks) */}
      <div
        className={`pointer-events-none absolute inset-x-0 z-10 px-6 sm:px-10 text-center transition-all duration-500 ${
          activeScene.isFinale ? 'bottom-10 sm:bottom-14' : 'bottom-7 sm:bottom-10'
        }`}
      >
        <div key={activeScene.index} className="animate-fadeIn space-y-1.5">
          {activeScene.isFinale ? (
            <p className="font-serif text-xl sm:text-3xl md:text-4xl font-semibold tracking-wide text-[#FFF8EE] drop-shadow-[0_2px_16px_rgba(0,0,0,0.65)] text-balance">
              {activeScene.caption}
            </p>
          ) : (
            <p className="font-serif italic text-lg sm:text-2xl md:text-[1.75rem] tracking-wide text-[#FAF2E4] drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)] text-balance">
              {activeScene.caption}
            </p>
          )}
        </div>
      </div>

      {/* Continuous 10-segment amber progress hairline */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-[#FAF6EE]/15 z-20">
        <div
          className="h-full bg-gradient-to-r from-[#D7AE76] via-[#E9C9B8] to-[#E6C999]"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
};
