"use client"
import { memo, useEffect, useRef } from 'react';

const CELL = 24;
const BUCKETS = 16;
const MAJOR_STRIDE = 4;
const MAJOR_CROSS_THRESHOLD = 0.24;
const CURSOR_RADIUS = 175;
const MAX_RIPPLES = 3;
const RIPPLE_MAX_RADIUS = 260;
const RIPPLE_DURATION = 1.15;
const RIPPLE_RING_WIDTH = 36;
const STATIC_FIELD_TIME = 4.2;

const DARK_FILL_LUT = Array.from({ length: BUCKETS }, (_, i) => {
  const u = i / (BUCKETS - 1);
  const a =
    u <= 0.45
      ? 0.032 + (u / 0.45) * (0.165 - 0.032)
      : 0.165 + ((u - 0.45) / 0.55) * (0.38 - 0.165);
  return `rgba(255,255,255,${a.toFixed(3)})`;
});

const LIGHT_FILL_LUT = Array.from({ length: BUCKETS }, (_, i) => {
  const u = i / (BUCKETS - 1);
  const a =
    u <= 0.45
      ? 0.042 + (u / 0.45) * (0.18 - 0.042)
      : 0.18 + ((u - 0.45) / 0.55) * (0.4 - 0.18);
  return `rgba(24,24,27,${a.toFixed(3)})`;
});

interface DotBucket {
  xs: Float32Array;
  ys: Float32Array;
  rs: Float32Array;
  count: number;
}

interface CrossBucket {
  xs: Float32Array;
  ys: Float32Array;
  arms: Float32Array;
  count: number;
}

interface Ripple {
  x: number;
  y: number;
  age: number;
  active: boolean;
}

function sampleField(x: number, y: number, t: number): number {
  const wx = x * 0.0024 + Math.sin(y * 0.0019 + t * 0.21) * 0.72;
  const wy = y * 0.0024 + Math.cos(x * 0.0017 - t * 0.17) * 0.72;

  const w1 = Math.sin(wx * 2.1 + t * 0.34) * Math.cos(wy * 1.9 - t * 0.27);
  const w2 = Math.sin((wx + wy) * 1.45 - t * 0.23 + 1.3);
  const w3 = Math.cos((wx * 0.9 - wy * 1.6) * 1.85 + t * 0.31 - 0.7);

  const raw = (w1 * 0.45 + w2 * 0.32 + w3 * 0.23) * 0.5 + 0.5;
  const clamped = raw < 0 ? 0 : raw > 1 ? 1 : raw;
  return clamped * clamped * (3 - 2 * clamped);
}

export const Background = memo(function Background() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');
    const motionMedia = window.matchMedia('(prefers-reduced-motion: reduce)');

    const detectIsDark = () => {
      const cl = document.documentElement.classList;
      if (cl.contains('dark')) return true;
      if (cl.contains('light')) return false;
      return darkMedia.matches;
    };

    let isDark = detectIsDark();
    let reduceMotion = motionMedia.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let startX = 0;
    let startY = 0;
    let centerCol = 0;
    let centerRow = 0;

    let dotBuckets: DotBucket[] = [];
    let crossBuckets: CrossBucket[] = [];

    let scrollY = window.scrollY;
    let targetX = -9999;
    let targetY = -9999;
    let curX = -9999;
    let curY = -9999;
    let hoverTarget = 0;
    let hoverStrength = 0;

    const ripples: Ripple[] = Array.from({ length: MAX_RIPPLES }, () => ({
      x: 0,
      y: 0,
      age: 0,
      active: false,
    }));
    let nextRippleIdx = 0;

    let rafId = 0;
    let lastTimestamp = 0;
    let elapsed = 0;

    const allocateBuffers = (totalPoints: number, maxMajorPoints: number) => {
      dotBuckets = Array.from({ length: BUCKETS }, () => ({
        xs: new Float32Array(totalPoints),
        ys: new Float32Array(totalPoints),
        rs: new Float32Array(totalPoints),
        count: 0,
      }));
      crossBuckets = Array.from({ length: BUCKETS }, () => ({
        xs: new Float32Array(maxMajorPoints),
        ys: new Float32Array(maxMajorPoints),
        arms: new Float32Array(maxMajorPoints),
        count: 0,
      }));
    };

    const renderFrame = (time: number, includeInteractive: boolean) => {
      if (width <= 0 || height <= 0 || dotBuckets.length === 0) return;

      for (let i = 0; i < BUCKETS; i++) {
        dotBuckets[i].count = 0;
        crossBuckets[i].count = 0;
      }

      const scrollOffset = includeInteractive ? scrollY * 0.12 : 0;
      const cursorActive = includeInteractive && hoverStrength > 0.005;
      const cursorRadSq = CURSOR_RADIUS * CURSOR_RADIUS;
      const invRingDenom = 1 / (2 * RIPPLE_RING_WIDTH * RIPPLE_RING_WIDTH);

      let activeRippleCount = 0;
      if (includeInteractive) {
        for (let k = 0; k < MAX_RIPPLES; k++) {
          if (ripples[k].active) activeRippleCount++;
        }
      }

      for (let r = 0; r < rows; r++) {
        const y = startY + r * CELL;
        const fieldY = y + scrollOffset;
        const isMajorRow = (r - centerRow) % MAJOR_STRIDE === 0;

        for (let c = 0; c < cols; c++) {
          const x = startX + c * CELL;
          const field = sampleField(x, fieldY, time);
          let v = field * 0.45;

          if (cursorActive) {
            const dx = x - curX;
            const dy = y - curY;
            const distSq = dx * dx + dy * dy;
            if (distSq < cursorRadSq) {
              const norm = 1 - Math.sqrt(distSq) / CURSOR_RADIUS;
              v += norm * norm * 0.62 * hoverStrength;
            }
          }

          if (activeRippleCount > 0) {
            for (let k = 0; k < MAX_RIPPLES; k++) {
              const rp = ripples[k];
              if (!rp.active) continue;
              const progress = rp.age / RIPPLE_DURATION;
              const eased = 1 - (1 - progress) * (1 - progress) * (1 - progress);
              const radius = eased * RIPPLE_MAX_RADIUS;
              const dx = x - rp.x;
              const dy = y - rp.y;
              const dist = Math.sqrt(dx * dx + dy * dy);
              const diff = dist - radius;
              const band = Math.exp(-(diff * diff) * invRingDenom);
              const fade = 1 - progress;
              v += band * fade * fade * 0.56;
            }
          }

          if (v > 1) v = 1;

          const bi = Math.min(BUCKETS - 1, (v * (BUCKETS - 1) + 0.5) | 0);
          const isMajor = isMajorRow && (c - centerCol) % MAJOR_STRIDE === 0;

          if (isMajor && v > MAJOR_CROSS_THRESHOLD) {
            const cb = crossBuckets[bi];
            const idx = cb.count++;
            cb.xs[idx] = Math.round(x) + 0.5;
            cb.ys[idx] = Math.round(y) + 0.5;
            const armNorm = Math.min(1, (v - MAJOR_CROSS_THRESHOLD) / (1 - MAJOR_CROSS_THRESHOLD));
            cb.arms[idx] = 1.8 + armNorm * 2.2;
          } else {
            const db = dotBuckets[bi];
            const idx = db.count++;
            db.xs[idx] = x;
            db.ys[idx] = y;
            db.rs[idx] = 0.95 + v * 0.85;
          }
        }
      }

      ctx.clearRect(0, 0, width, height);
      const lut = isDark ? DARK_FILL_LUT : LIGHT_FILL_LUT;

      // Draw minor dot nodes batched by opacity bucket
      for (let i = 0; i < BUCKETS; i++) {
        const db = dotBuckets[i];
        if (db.count === 0) continue;

        ctx.fillStyle = lut[i];
        ctx.beginPath();
        for (let j = 0; j < db.count; j++) {
          const x = db.xs[j];
          const y = db.ys[j];
          const radius = db.rs[j];
          ctx.moveTo(x + radius, y);
          ctx.arc(x, y, radius, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      // Draw major '+' crosshair nodes batched by opacity bucket
      ctx.lineWidth = 1;
      for (let i = 0; i < BUCKETS; i++) {
        const cb = crossBuckets[i];
        if (cb.count === 0) continue;

        ctx.strokeStyle = lut[i];
        ctx.beginPath();
        for (let j = 0; j < cb.count; j++) {
          const x = cb.xs[j];
          const y = cb.ys[j];
          const arm = cb.arms[j];
          ctx.moveTo(x - arm, y);
          ctx.lineTo(x + arm, y);
          ctx.moveTo(x, y - arm);
          ctx.lineTo(x, y + arm);
        }
        ctx.stroke();
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastTimestamp = 0;
    };

    const tick = (timestamp: number) => {
      rafId = 0;
      if (reduceMotion || document.hidden) return;

      if (lastTimestamp === 0) {
        lastTimestamp = timestamp;
      }
      const rawDt = (timestamp - lastTimestamp) / 1000;
      lastTimestamp = timestamp;
      const dt = rawDt > 0.05 ? 0.05 : rawDt < 0 ? 0 : rawDt;

      elapsed += dt;

      if (curX < -5000 && targetX > -5000) {
        curX = targetX;
        curY = targetY;
      } else {
        const lerp = 1 - Math.pow(1 - 0.14, dt * 60);
        curX += (targetX - curX) * lerp;
        curY += (targetY - curY) * lerp;
      }

      const hoverLerp = 1 - Math.pow(1 - (hoverTarget > hoverStrength ? 0.14 : 0.08), dt * 60);
      hoverStrength += (hoverTarget - hoverStrength) * hoverLerp;
      if (hoverTarget === 0 && hoverStrength < 0.002) {
        hoverStrength = 0;
      }

      for (let k = 0; k < MAX_RIPPLES; k++) {
        const rp = ripples[k];
        if (!rp.active) continue;
        rp.age += dt;
        if (rp.age >= RIPPLE_DURATION) {
          rp.active = false;
        }
      }

      renderFrame(elapsed, true);
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (reduceMotion || document.hidden || rafId) return;
      lastTimestamp = 0;
      rafId = requestAnimationFrame(tick);
    };

    const redrawCurrent = () => {
      if (reduceMotion) {
        renderFrame(STATIC_FIELD_TIME, false);
      } else {
        renderFrame(elapsed, true);
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.round(rect.width));
      const nextHeight = Math.max(1, Math.round(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);

      if (nextWidth === width && nextHeight === height && nextDpr === dpr) return;

      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(width / CELL) + 1;
      rows = Math.ceil(height / CELL) + 1;
      startX = (width - (cols - 1) * CELL) / 2;
      startY = (height - (rows - 1) * CELL) / 2;
      centerCol = Math.floor(cols / 2);
      centerRow = Math.floor(rows / 2);

      const totalPoints = cols * rows;
      const maxMajorPoints =
        (Math.ceil(cols / MAJOR_STRIDE) + 2) * (Math.ceil(rows / MAJOR_STRIDE) + 2);
      allocateBuffers(totalPoints, maxMajorPoints);
      redrawCurrent();
    };

    const handleScroll = () => {
      scrollY = window.scrollY;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      targetX = e.clientX;
      targetY = e.clientY;
      hoverTarget = 1;
    };

    const handlePointerLeave = () => {
      hoverTarget = 0;
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || reduceMotion) return;
      const rp = ripples[nextRippleIdx];
      rp.x = e.clientX;
      rp.y = e.clientY;
      rp.age = 0;
      rp.active = true;
      nextRippleIdx = (nextRippleIdx + 1) % MAX_RIPPLES;
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        redrawCurrent();
        startLoop();
      }
    };

    const handleThemeChange = () => {
      const nextDark = detectIsDark();
      if (nextDark === isDark) return;
      isDark = nextDark;
      redrawCurrent();
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
      if (reduceMotion) {
        stopLoop();
        hoverTarget = 0;
        hoverStrength = 0;
        for (let k = 0; k < MAX_RIPPLES; k++) {
          ripples[k].active = false;
        }
        renderFrame(STATIC_FIELD_TIME, false);
      } else {
        startLoop();
      }
    };

    const themeObserver = new MutationObserver(handleThemeChange);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    darkMedia.addEventListener('change', handleThemeChange);
    motionMedia.addEventListener('change', handleMotionChange);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    document.addEventListener('mouseleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });

    resize();
    startLoop();

    return () => {
      stopLoop();
      themeObserver.disconnect();
      resizeObserver.disconnect();
      darkMedia.removeEventListener('change', handleThemeChange);
      motionMedia.removeEventListener('change', handleMotionChange);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('mouseleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="fixed inset-0 -z-10 pointer-events-none bg-bg overflow-hidden print:hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 85% 85% at 50% 50%, transparent 55%, var(--app-bg) 100%)',
          opacity: 0.45,
        }}
      />
    </div>
  );
});
