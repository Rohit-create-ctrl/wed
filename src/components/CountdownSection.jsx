import React, { useEffect, useState } from 'react';

function getTimeParts(targetIso, nowMs) {
  const target = new Date(targetIso).getTime();
  const diff = Math.max(0, target - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function CountdownSection({ heading, targetIso, clockOffsetMs = null }) {
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    if (clockOffsetMs !== null) return undefined;
    const id = setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => clearInterval(id);
  }, [clockOffsetMs]);

  const time = getTimeParts(targetIso, clockOffsetMs !== null ? clockOffsetMs : nowMs);

  const boxes = [
    { value: String(time.days).padStart(2, '0'), label: 'Days' },
    { value: String(time.hours).padStart(2, '0'), label: 'Hours' },
    { value: String(time.minutes).padStart(2, '0'), label: 'Minutes' },
    { value: String(time.seconds).padStart(2, '0'), label: 'Seconds' },
  ];

  return (
    <section className="inv-section" id="countdown-section">
      <h2 className="section-script-title">{heading}</h2>
      <div className="countdown-grid">
        {boxes.map((b) => (
          <div className="countdown-box" key={b.label}>
            <div className="countdown-value">{b.value}</div>
            <div className="countdown-label">{b.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
