import React, { useEffect, useMemo, useRef } from 'react';
import { CalendarPlus } from 'lucide-react';

const CONFETTI_PALETTE = ['#C6A46C', '#E5CFA8', '#3F4E2C', '#7E8B63', '#D9A7A0', '#F2DFBE'];

function drawHeartPath(ctx, width, height) {
  ctx.beginPath();
  const topCurveHeight = height * 0.28;
  const cx = width / 2;
  ctx.moveTo(cx, height * 0.28);
  ctx.bezierCurveTo(
    cx - width * 0.08,
    height * 0.04,
    width * 0.04,
    height * 0.04,
    width * 0.06,
    topCurveHeight + height * 0.08
  );
  ctx.bezierCurveTo(width * 0.08, height * 0.62, cx - width * 0.14, height * 0.80, cx, height * 0.94);
  ctx.bezierCurveTo(
    cx + width * 0.14,
    height * 0.80,
    width * 0.92,
    height * 0.62,
    width * 0.94,
    topCurveHeight + height * 0.08
  );
  ctx.bezierCurveTo(
    width * 0.96,
    height * 0.04,
    cx + width * 0.08,
    height * 0.04,
    cx,
    height * 0.28
  );
  ctx.closePath();
}

function downloadIcsFile(saveTheDate) {
  const formatIcsDate = (iso) => iso.replace(/[-:]/g, '').split('.')[0];
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Luxury Wedding Invitation//EN',
    'BEGIN:VEVENT',
    `DTSTART:${formatIcsDate(saveTheDate.isoDateTime)}`,
    `DTEND:${formatIcsDate(saveTheDate.isoEndDateTime)}`,
    `SUMMARY:${saveTheDate.calendarTitle}`,
    `DESCRIPTION:${saveTheDate.calendarDescription}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'save-the-date.ics';
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

export default function ScratchHeartCard({
  saveTheDate,
  forceRevealProgress = 0,
  revealed,
  onReveal,
  confettiProgress = null, // null for CSS animation, 0..1 for deterministic render mode
}) {
  const canvasRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPtRef = useRef(null);
  const checkCounterRef = useRef(0);

  const confettiPieces = useMemo(
    () =>
      Array.from({ length: 28 }, (_, idx) => {
        const angle = (idx / 28) * Math.PI * 2 + (idx % 3) * 0.14;
        const dist = 90 + (idx % 5) * 28;
        return {
          id: idx,
          dx: Math.cos(angle) * dist,
          dy: Math.sin(angle) * dist - 20,
          color: CONFETTI_PALETTE[idx % CONFETTI_PALETTE.length],
          size: 6 + (idx % 4) * 2,
        };
      }),
    []
  );

  // Paint the shimmering sage-green foil heart once on mount
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = 286;
    const h = 266;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    ctx.save();
    drawHeartPath(ctx, w, h);
    ctx.clip();

    const grad = ctx.createRadialGradient(w * 0.42, h * 0.35, 16, w * 0.5, h * 0.5, w * 0.65);
    grad.addColorStop(0, '#9DA87F');
    grad.addColorStop(0.55, '#6C7A52');
    grad.addColorStop(1, '#4C5936');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 620; i += 1) {
      const gx = ((i * 73) % 286) + ((i * 19) % 7) * 0.3;
      const gy = ((i * 137) % 266) + ((i * 11) % 5) * 0.4;
      const r = (i % 4) * 0.45 + 0.4;
      ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 248, 228, 0.36)' : 'rgba(229, 207, 168, 0.24)';
      ctx.beginPath();
      ctx.arc(gx, gy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = 'rgba(251, 247, 240, 0.35)';
    ctx.lineWidth = 1.5;
    drawHeartPath(ctx, w, h);
    ctx.stroke();
    ctx.restore();
  }, []);

  const scratchLine = (x1, y1, x2, y2) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = canvas.width / 286;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 42;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  };

  // Smooth continuous interpolation along scratch path during deterministic render mode
  const lastForcedRef = useRef(0);
  useEffect(() => {
    if (forceRevealProgress <= 0 || revealed) return;
    const pts = [
      [85, 110],
      [155, 88],
      [205, 108],
      [110, 142],
      [182, 138],
      [96, 168],
      [168, 174],
      [142, 206],
    ];
    const getPos = (t) => {
      const scaled = Math.max(0, Math.min(1, t)) * (pts.length - 1);
      const idx = Math.min(pts.length - 2, Math.floor(scaled));
      const frac = scaled - idx;
      return [
        pts[idx][0] + (pts[idx + 1][0] - pts[idx][0]) * frac,
        pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * frac,
      ];
    };
    const prevPos = getPos(lastForcedRef.current);
    const currPos = getPos(forceRevealProgress);
    scratchLine(prevPos[0], prevPos[1], currPos[0], currPos[1]);
    lastForcedRef.current = forceRevealProgress;
  }, [forceRevealProgress, revealed]);

  const evaluateScratchRatio = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext('2d');
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparent = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 64) {
      total += 1;
      if (data[i] < 40) transparent += 1;
    }
    if (total > 0 && transparent / total > 0.42) {
      onReveal();
    }
  };

  const getLocalCoords = (e) => {
    const rect = canvasRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * 286,
      y: ((clientY - rect.top) / rect.height) * 266,
    };
  };

  const handlePointerDown = (e) => {
    if (revealed) return;
    isDrawingRef.current = true;
    const pt = getLocalCoords(e);
    lastPtRef.current = pt;
    scratchLine(pt.x, pt.y, pt.x + 0.1, pt.y + 0.1);
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || revealed) return;
    const pt = getLocalCoords(e);
    const prev = lastPtRef.current || pt;
    scratchLine(prev.x, prev.y, pt.x, pt.y);
    lastPtRef.current = pt;
    checkCounterRef.current += 1;
    if (checkCounterRef.current % 6 === 0) {
      evaluateScratchRatio();
    }
  };

  const handlePointerUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPtRef.current = null;
    evaluateScratchRatio();
  };

  return (
    <section className="inv-section" id="scratch-section">
      <h2 className="section-script-title">
        {revealed ? saveTheDate.revealedHeading : saveTheDate.scratchPrompt}
      </h2>

      <div className="scratch-stage">
        <div className="scratch-reveal-content">
          <svg
            width="286"
            height="266"
            viewBox="0 0 286 266"
            fill="none"
            style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
          >
            <path
              d="M143 74 C120 11, 11 11, 17 95 C23 165, 103 213, 143 250 C183 213, 263 165, 269 95 C275 11, 166 11, 143 74 Z"
              fill="#FBF7F0"
              stroke="#C6A46C"
              strokeWidth="1.8"
            />
          </svg>
          <div style={{ position: 'relative', zIndex: 2, marginTop: '8px' }}>
            <div style={{ fontSize: '15px', fontStyle: 'italic', color: '#6C6257' }}>
              {saveTheDate.label}
            </div>
            <div style={{ fontSize: '24px', fontWeight: 600, color: '#2F2A24', marginTop: '4px' }}>
              {saveTheDate.dateDisplay}
            </div>
            <div
              className="font-sans"
              style={{ fontSize: '12px', color: '#6C6257', marginTop: '4px' }}
            >
              {saveTheDate.dayDisplay} · {saveTheDate.timeDisplay}
            </div>
          </div>
        </div>

        <canvas
          ref={canvasRef}
          className={`scratch-canvas ${revealed ? 'faded' : ''}`}
          style={
            confettiProgress !== null && revealed
              ? {
                  transition: 'none',
                  opacity: Math.max(0, 1 - confettiProgress * 2.5),
                  transform: `scale(${1 + Math.min(0.04, confettiProgress * 0.1)})`,
                }
              : undefined
          }
          onMouseDown={handlePointerDown}
          onMouseMove={handlePointerMove}
          onMouseUp={handlePointerUp}
          onMouseLeave={handlePointerUp}
          onTouchStart={handlePointerDown}
          onTouchMove={handlePointerMove}
          onTouchEnd={handlePointerUp}
        />

        {revealed && (
          <div className="confetti-layer" aria-hidden="true">
            {confettiPieces.map((piece) => {
              if (confettiProgress !== null) {
                const eased = 1 - Math.pow(1 - confettiProgress, 3);
                const op = confettiProgress < 0.7 ? 1 : Math.max(0, 1 - (confettiProgress - 0.7) / 0.3);
                return (
                  <span
                    key={piece.id}
                    className="confetti-piece"
                    style={{
                      animation: 'none',
                      left: '50%',
                      top: '50%',
                      width: `${piece.size}px`,
                      height: `${piece.size}px`,
                      backgroundColor: piece.color,
                      opacity: op,
                      transform: `translate(${piece.dx * eased}px, ${piece.dy * eased}px) scale(${0.4 + 0.6 * eased})`,
                    }}
                  />
                );
              }
              return (
                <span
                  key={piece.id}
                  className="confetti-piece"
                  style={{
                    left: '50%',
                    top: '50%',
                    width: `${piece.size}px`,
                    height: `${piece.size}px`,
                    backgroundColor: piece.color,
                    '--tx': `${piece.dx}px`,
                    '--ty': `${piece.dy}px`,
                  }}
                />
              );
            })}
          </div>
        )}
      </div>

      <button
        type="button"
        className="btn-sage-pill"
        onClick={() => {
          if (!revealed) onReveal();
          downloadIcsFile(saveTheDate);
        }}
      >
        <CalendarPlus size={14} />
        {saveTheDate.buttonText}
      </button>
    </section>
  );
}
