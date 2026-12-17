// Deterministic 60fps choreography timeline for zero-lag MP4 video export

export const DEMO_TOTAL_MS = 24000;

export function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

export function easeInOutCubic(t) {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function easeOutCubic(t) {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

export function segment(tMs, startMs, endMs, easeFn = easeInOutCubic) {
  if (tMs <= startMs) return 0;
  if (tMs >= endMs) return 1;
  return easeFn((tMs - startMs) / (endMs - startMs));
}

export function computeDemoFrame(tMs, anchors) {
  // Fast, snappy opening (hero revealed by ~2.5s!)
  const tapActive = tMs >= 320 && tMs <= 620;
  const sealFade = segment(tMs, 550, 920, easeOutCubic);
  const zipProgress = segment(tMs, 560, 1280, easeInOutCubic);
  const coverPart = segment(tMs, 1180, 1920, easeInOutCubic);
  const curtainOpen = segment(tMs, 1680, 2650, easeInOutCubic);
  const heroText = segment(tMs, 2000, 2680, easeOutCubic);

  // Scroll positions
  const scratchY = anchors.scratchY ?? 880;
  const galleryY = anchors.galleryY ?? 1420;
  const countdownY = anchors.countdownY ?? 1920;
  const maxScroll = anchors.maxScroll ?? 3600;

  let scrollY = 0;
  if (tMs < 4400) {
    scrollY = 0;
  } else if (tMs < 6300) {
    scrollY = scratchY * segment(tMs, 4400, 6300);
  } else if (tMs < 9600) {
    scrollY = scratchY;
  } else if (tMs < 11000) {
    scrollY = scratchY + (galleryY - scratchY) * segment(tMs, 9600, 11000);
  } else if (tMs < 13800) {
    scrollY = galleryY;
  } else if (tMs < 15600) {
    scrollY = galleryY + (countdownY - galleryY) * segment(tMs, 13800, 15600);
  } else if (tMs < 23000) {
    scrollY = countdownY + (maxScroll - countdownY) * segment(tMs, 15600, 23000);
  } else {
    scrollY = maxScroll;
  }

  // Scratch heart choreography (6450ms -> 8100ms)
  const scratchProgress = segment(tMs, 6450, 8100, (x) => x);
  const heartRevealed = tMs >= 8100;
  const confettiProgress = heartRevealed ? clamp01((tMs - 8100) / 1350) : 0;

  // Carousel slide sweep (11100ms -> 13700ms)
  let slideFloat = 0;
  if (tMs >= 11500 && tMs < 12600) {
    slideFloat = segment(tMs, 11500, 12150);
  } else if (tMs >= 12600) {
    slideFloat = 1 + segment(tMs, 12600, 13250);
  }

  // Finger indicator position
  let finger = null;
  if (tMs >= 260 && tMs <= 640) {
    finger = { x: '50%', y: '48%', tapping: tapActive };
  } else if (tMs >= 6420 && tMs <= 8120) {
    const pts = [
      [36, 42],
      [56, 37],
      [66, 43],
      [39, 48],
      [61, 49],
      [42, 54],
      [54, 56],
    ];
    const p = scratchProgress * (pts.length - 1);
    const idx = Math.min(pts.length - 2, Math.floor(p));
    const frac = p - idx;
    const x = pts[idx][0] + (pts[idx + 1][0] - pts[idx][0]) * frac;
    const y = pts[idx][1] + (pts[idx + 1][1] - pts[idx][1]) * frac;
    finger = { x: `${x}%`, y: `${y}%`, tapping: true };
  }

  return {
    tMs,
    sealFade,
    zipProgress,
    coverPart,
    curtainOpen,
    heroText,
    scrollY,
    scratchProgress,
    heartRevealed,
    confettiProgress,
    slideFloat,
    finger,
  };
}
