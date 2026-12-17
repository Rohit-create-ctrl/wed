import React, { useEffect, useState } from 'react';

export default function PhotoCarousel({ slides, slideFloatOverride = null }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (slideFloatOverride !== null) return undefined;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 4200);
    return () => clearInterval(id);
  }, [slides.length, slideFloatOverride]);

  const effectiveFloat = slideFloatOverride !== null ? slideFloatOverride : index;
  const activeDot = Math.round(effectiveFloat) % slides.length;

  return (
    <section className="inv-section" id="gallery-section" style={{ paddingTop: '14px' }}>
      <div className="carousel-card">
        <div
          className="carousel-track"
          style={{
            transform: `translateX(-${effectiveFloat * 100}%)`,
            transition: slideFloatOverride !== null ? 'none' : undefined,
          }}
        >
          {slides.map((slide, idx) => (
            <div className="carousel-slide" key={idx}>
              <img src={slide.src} alt={slide.caption} />
              <div className="carousel-caption">{slide.caption}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="carousel-dots">
        {slides.map((_, idx) => (
          <button
            key={idx}
            type="button"
            className={`carousel-dot ${idx === activeDot ? 'active' : ''}`}
            onClick={() => setIndex(idx)}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
