import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Heart, Volume2, VolumeX } from 'lucide-react';
import { weddingConfig } from './config/weddingConfig';
import CoverAndCurtains from './components/CoverAndCurtains';
import { HeroDrapedCurtains } from './components/OrnamentSVGs';
import ScratchHeartCard from './components/ScratchHeartCard';
import PhotoCarousel from './components/PhotoCarousel';
import CountdownSection from './components/CountdownSection';
import DetailsAndRsvp from './components/DetailsAndRsvp';
import { computeDemoFrame, DEMO_TOTAL_MS } from './utils/demoTimeline';

export default function App() {
  const params = useMemo(
    () => (typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : new URLSearchParams()),
    []
  );
  const isRenderMode = params.get('render') === '1';
  const isFit1080 = params.get('fit') === '1080';

  const [stage, setStage] = useState('closed'); // closed | unzipping | parting | curtains-open | done
  const [heroVisible, setHeroVisible] = useState(false);
  const [heartRevealed, setHeartRevealed] = useState(false);
  const [muted, setMuted] = useState(false);
  const [renderTimeMs, setRenderTimeMs] = useState(0);

  const scrollRef = useRef(null);
  const audioRef = useRef(null);
  const baseEpochRef = useRef(Date.now());

  const startMusic = useCallback(() => {
    if (!audioRef.current || muted) return;
    audioRef.current.volume = 0.55;
    audioRef.current.play().catch(() => {});
  }, [muted]);

  const toggleAudio = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (!audioRef.current) return;
    if (nextMuted) {
      audioRef.current.pause();
    } else {
      audioRef.current.volume = 0.55;
      audioRef.current.play().catch(() => {});
    }
  };

  // Snappy interactive opening sequence
  const handleOpenInvitation = useCallback(() => {
    if (stage !== 'closed' || isRenderMode) return;
    startMusic();
    setStage('unzipping');
    setTimeout(() => setStage('parting'), 700);
    setTimeout(() => {
      setStage('curtains-open');
      setHeroVisible(true);
    }, 1350);
    setTimeout(() => setStage('done'), 2650);
  }, [stage, startMusic, isRenderMode]);

  // Compute anchors for deterministic scroll targets
  const anchorsRef = useRef({
    scratchY: 880,
    galleryY: 1420,
    countdownY: 1920,
    maxScroll: 3600,
  });

  const measureAnchors = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const scratchEl = document.getElementById('scratch-section');
    const galleryEl = document.getElementById('gallery-section');
    const countdownEl = document.getElementById('countdown-section');
    anchorsRef.current = {
      scratchY: scratchEl ? Math.max(0, scratchEl.offsetTop - 95) : 880,
      galleryY: galleryEl ? Math.max(0, galleryEl.offsetTop - 75) : 1420,
      countdownY: countdownEl ? Math.max(0, countdownEl.offsetTop - 90) : 1920,
      maxScroll: Math.max(0, el.scrollHeight - el.clientHeight),
    };
  }, []);

  // Preload all fonts & images and expose deterministic frame stepper for Playwright render mode
  useEffect(() => {
    if (!isRenderMode) return undefined;

    const preloadImage = (src) =>
      new Promise((resolve) => {
        if (!src) return resolve();
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => resolve();
        img.src = src;
      });

    (async () => {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }
      await Promise.all([
        preloadImage(weddingConfig.cover.backgroundImage),
        preloadImage(weddingConfig.hero.backgroundImage),
        ...weddingConfig.gallery.map((g) => preloadImage(g.src)),
      ]);
      measureAnchors();
      window.__DEMO_TOTAL_MS__ = DEMO_TOTAL_MS;
      window.__renderAt = (tMs) => {
        setRenderTimeMs(tMs);
      };
      window.__RENDER_READY__ = true;
    })();

    return () => {
      delete window.__renderAt;
      delete window.__RENDER_READY__;
    };
  }, [isRenderMode, measureAnchors]);

  const demoFrame = useMemo(
    () => (isRenderMode ? computeDemoFrame(renderTimeMs, anchorsRef.current) : null),
    [isRenderMode, renderTimeMs]
  );

  // Sync scrollTop synchronously in render mode before screenshot
  useEffect(() => {
    if (!isRenderMode || !demoFrame || !scrollRef.current) return;
    scrollRef.current.scrollTop = demoFrame.scrollY;
  }, [isRenderMode, demoFrame]);

  const { hero } = weddingConfig;

  const effectiveHeroStyle = demoFrame
    ? {
        transition: 'none',
        opacity: demoFrame.heroText,
        transform: `translateY(${(1 - demoFrame.heroText) * 18}px)`,
      }
    : undefined;

  return (
    <div className={`app-shell ${isFit1080 ? 'fit-1080' : ''}`}>
      <div className="phone-stage">
        <audio
          ref={audioRef}
          src={weddingConfig.audio.src}
          loop
          preload={isRenderMode ? 'none' : 'auto'}
        />

        <button
          type="button"
          className="audio-toggle-btn"
          onClick={toggleAudio}
          aria-label={muted ? 'Unmute music' : 'Mute music'}
          title={muted ? 'Unmute music' : 'Mute music'}
        >
          {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
        </button>

        <CoverAndCurtains
          stage={stage}
          onOpen={handleOpenInvitation}
          coverConfig={weddingConfig.cover}
          renderState={demoFrame}
        />

        {demoFrame?.finger && (
          <div
            className={`demo-finger ${demoFrame.finger.tapping ? 'tapping' : ''}`}
            style={{
              transition: 'none',
              left: demoFrame.finger.x,
              top: demoFrame.finger.y,
            }}
          />
        )}

        <div className="scroll-container" ref={scrollRef}>
          <section
            className="hero-section"
            style={{
              backgroundImage: `linear-gradient(180deg, rgba(246,239,228,0.88) 0%, rgba(246,239,228,0.35) 56%, rgba(246,239,228,0.06) 100%), url(${hero.backgroundImage})`,
            }}
          >
            <HeroDrapedCurtains />

            <div
              className={`hero-content hero-reveal ${heroVisible ? 'visible' : ''}`}
              style={effectiveHeroStyle}
            >
              <Heart size={13} fill="#26211C" color="#26211C" />
              <div className="hero-eyebrow">{hero.eyebrow}</div>

              <h1 className="couple-name">{hero.groom.firstName}</h1>
              <div className="couple-meta">
                <div>{hero.groom.parents}</div>
                <div>{hero.groom.credentials}</div>
                <div>{hero.groom.profession}</div>
              </div>

              <div className="couple-ampersand">&amp;</div>

              <h1 className="couple-name">{hero.bride.firstName}</h1>
              <div className="couple-meta">
                <div>{hero.bride.parents}</div>
                <div>{hero.bride.credentials}</div>
                <div>{hero.bride.profession}</div>
              </div>

              <div className="hero-spacer-fountain" />
            </div>
          </section>

          <section className="welcome-block">
            <p className="welcome-text">{hero.welcomeMessage}</p>
            <div style={{ marginTop: '8px' }}>
              <Heart size={12} fill="#3F3830" color="#3F3830" />
            </div>
            <div className="ornament-divider">
              <span className="line" />
              <Heart size={10} fill="#9C7C46" color="#9C7C46" />
              <span className="line" />
            </div>
          </section>

          <ScratchHeartCard
            saveTheDate={weddingConfig.saveTheDate}
            forceRevealProgress={demoFrame ? demoFrame.scratchProgress : 0}
            revealed={demoFrame ? demoFrame.heartRevealed : heartRevealed}
            onReveal={() => setHeartRevealed(true)}
            confettiProgress={demoFrame ? demoFrame.confettiProgress : null}
          />

          <PhotoCarousel
            slides={weddingConfig.gallery}
            slideFloatOverride={demoFrame ? demoFrame.slideFloat : null}
          />

          <CountdownSection
            heading={weddingConfig.countdown.heading}
            targetIso={weddingConfig.saveTheDate.isoDateTime}
            clockOffsetMs={demoFrame ? baseEpochRef.current + demoFrame.tMs : null}
          />

          <DetailsAndRsvp config={weddingConfig} />
        </div>
      </div>
    </div>
  );
}
