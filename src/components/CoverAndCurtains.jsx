import React from 'react';
import { ScallopedSeal } from './OrnamentSVGs';

export default function CoverAndCurtains({
  stage, // 'closed' | 'unzipping' | 'parting' | 'curtains-open' | 'done'
  onOpen,
  coverConfig,
  renderState = null, // deterministic frame override when rendering 60fps MP4
}) {
  const bgStyle = coverConfig.backgroundImage
    ? {
        backgroundImage: `linear-gradient(180deg, rgba(65,78,44,0.18), rgba(45,56,28,0.28)), url(${coverConfig.backgroundImage})`,
      }
    : undefined;

  if (renderState) {
    const { sealFade, zipProgress, coverPart, curtainOpen } = renderState;
    const showCover = coverPart < 0.999;
    const showCurtains = curtainOpen < 0.999;
    const zipOpacity = Math.max(0, 1 - coverPart * 2.5);

    return (
      <>
        {showCurtains && (
          <div
            className="curtain-stage"
            style={{ opacity: curtainOpen > 0.72 ? 1 - (curtainOpen - 0.72) / 0.28 : 1 }}
            aria-hidden="true"
          >
            <div
              className="curtain-panel left"
              style={{
                transition: 'none',
                transform: `translateX(${-curtainOpen * 92}%) skewX(${-curtainOpen * 3}deg)`,
              }}
            />
            <div
              className="curtain-panel right"
              style={{
                transition: 'none',
                transform: `translateX(${curtainOpen * 92}%) skewX(${curtainOpen * 3}deg)`,
              }}
            />
          </div>
        )}

        {showCover && (
          <div className="cover-overlay">
            <div
              className="cover-half left"
              style={{
                ...bgStyle,
                transition: 'none',
                transform: `translateX(${-coverPart * 105}%)`,
              }}
            />
            <div
              className="cover-half right"
              style={{
                ...bgStyle,
                transition: 'none',
                transform: `translateX(${coverPart * 105}%)`,
              }}
            />

            <div className="zipper-track" style={{ transition: 'none', opacity: zipOpacity }}>
              <div className="zipper-teeth" />
            </div>

            <div
              className="zipper-pull"
              style={{
                transition: 'none',
                top: `${4 + zipProgress * 98}%`,
                opacity: zipOpacity,
              }}
            >
              <svg width="28" height="54" viewBox="0 0 28 54" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="6" y="2" width="16" height="16" rx="4" fill="#D5B376" stroke="#7A5B2A" strokeWidth="1.5" />
                <path
                  d="M9 18 H19 L21 44 C21 48.4 17.9 52 14 52 C10.1 52 7 48.4 7 44 Z"
                  fill="#E6C994"
                  stroke="#7A5B2A"
                  strokeWidth="1.5"
                />
                <circle cx="14" cy="40" r="3" fill="#7A5B2A" />
              </svg>
            </div>

            <button
              type="button"
              className="seal-button"
              style={{
                animation: 'none',
                transition: 'none',
                opacity: 1 - sealFade,
                transform: `translate(-50%, -50%) scale(${1 - sealFade * 0.14})`,
              }}
              aria-label={coverConfig.tapPrompt}
            >
              <ScallopedSeal label={coverConfig.tapPrompt} subNote={coverConfig.subNote} />
            </button>
          </div>
        )}
      </>
    );
  }

  const showCover = stage !== 'curtains-open' && stage !== 'done';
  const showCurtains = stage !== 'done';

  const coverClass = [
    'cover-overlay',
    stage === 'unzipping' ? 'unzipping' : '',
    stage === 'parting' || stage === 'curtains-open' || stage === 'done' ? 'parting' : '',
    !showCover ? 'done' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const curtainClass = [
    'curtain-stage',
    stage === 'curtains-open' || stage === 'done' ? 'open' : '',
    stage === 'done' ? 'hidden' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      {showCurtains && (
        <div className={curtainClass} aria-hidden="true">
          <div className="curtain-panel left" />
          <div className="curtain-panel right" />
        </div>
      )}

      {showCover && (
        <div className={coverClass}>
          <div className="cover-half left" style={bgStyle} />
          <div className="cover-half right" style={bgStyle} />

          <div className="zipper-track">
            <div className="zipper-teeth" />
          </div>

          <div className="zipper-pull">
            <svg width="28" height="54" viewBox="0 0 28 54" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="6" y="2" width="16" height="16" rx="4" fill="#D5B376" stroke="#7A5B2A" strokeWidth="1.5" />
              <path
                d="M9 18 H19 L21 44 C21 48.4 17.9 52 14 52 C10.1 52 7 48.4 7 44 Z"
                fill="#E6C994"
                stroke="#7A5B2A"
                strokeWidth="1.5"
              />
              <circle cx="14" cy="40" r="3" fill="#7A5B2A" />
            </svg>
          </div>

          <button
            type="button"
            className="seal-button"
            onClick={onOpen}
            aria-label={coverConfig.tapPrompt}
          >
            <ScallopedSeal label={coverConfig.tapPrompt} subNote={coverConfig.subNote} />
          </button>
        </div>
      )}
    </>
  );
}
