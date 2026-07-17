"use client";

import * as React from "react";

/**
 * Interactive dot-field background.
 *
 * Three coupled behaviours:
 *
 *  1. LERP TRAIL — the rendered cursor position (`lerped`) chases the real
 *     pointer (`target`) via exponential smoothing, creating a short, lively
 *     delay. Frame-rate independent.
 *
 *  2. SHRINK-ON-MOVE — the steady influence circle shrinks with movement lag
 *     (so during motion the brightened region stays tight around the trailing
 *     cursor and recovers when settled).
 *
 *  3. SETTLED WAVES — once the lerped position catches up, concentric wave
 *     rings emit periodically, expanding outward uniformly and synchronously.
 *     Each dot's wave boost is a clamped lerp toward the max, so centre dots
 *     stay brighter than edge dots — hierarchy always preserved.
 *
 * Idle (no pointer, no waves, fully settled) stops the rAF loop so the page
 * spends zero CPU when nothing is happening. Respects prefers-reduced-motion.
 */
export function InteractiveBackground() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let spacing = 30;
    let dots: Float32Array = new Float32Array(0); // x,y pairs

    // Real pointer (target) and smoothed (rendered) position.
    const target = { x: -9999, y: -9999, active: false };
    const lerped = { x: -9999, y: -9999 };
    let radiusScale = 0; // 0..1, shrinks during fast movement

    // --- Tunables --------------------------------------------------------
    const BASE_R = 0.9;
    const MAX_R = 3.2;
    const BASE_A = 0.07;
    const MAX_A = 0.72;
    const FULL_RADIUS = 260; // px influence radius at rest
    const LERP_RATE = 7.5; // 1/s — cursor smoothing (≈130ms time constant)
    const SHRINK_MAX_DIST = 200; // px lag at which the radius is fully shrunk
    const SHRINK_MIN = 0.28; // min radiusScale during fast movement
    const SETTLE_DIST = 16; // px — "settled" when lag below this
    const WAVE_INTERVAL = 1.0; // s between waves when settled
    const WAVE_SPEED = 185; // px/s expansion
    const WAVE_WIDTH = 54; // px ring thickness
    const WAVE_MAX_R = 360; // px — wave dies beyond this
    const WAVE_SIZE_AMP = 0.6; // fraction of the remaining gap closed (size)
    const WAVE_ALPHA_AMP = 0.3; // fraction of the remaining gap closed (alpha)
    // ---------------------------------------------------------------------

    interface Wave {
      x: number;
      y: number;
      r: number;
    }
    const waves: Wave[] = [];
    let nextWaveAt = 0;

    const build = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      spacing = width < 640 ? 26 : 30;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      dots = new Float32Array(cols * rows * 2);
      let i = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          dots[i++] = c * spacing;
          dots[i++] = r * spacing;
        }
      }
      draw(performance.now(), 0);
    };

    const draw = (now: number, dt: number) => {
      // 1. Lerp the rendered position toward the real pointer.
      if (target.active) {
        const k = 1 - Math.exp(-LERP_RATE * dt);
        lerped.x += (target.x - lerped.x) * k;
        lerped.y += (target.y - lerped.y) * k;
      }

      // 2. Lag → radiusScale. Shrinks while moving (lerped trails target),
      //    recovers when settled. Clamped so the circle never fully vanishes
      //    while the pointer is active, and fades to 0 when inactive.
      const lagDx = target.x - lerped.x;
      const lagDy = target.y - lerped.y;
      const lag = Math.sqrt(lagDx * lagDx + lagDy * lagDy);
      const targetScale = target.active
        ? Math.max(SHRINK_MIN, 1 - lag / SHRINK_MAX_DIST)
        : 0;
      radiusScale += (targetScale - radiusScale) * (1 - Math.exp(-12 * dt));

      // 3. Emit a wave only when settled (lag small) and pointer active.
      const settled = target.active && lag < SETTLE_DIST;
      const nowSec = now / 1000;
      if (settled && nowSec >= nextWaveAt) {
        waves.push({ x: lerped.x, y: lerped.y, r: 0 });
        nextWaveAt = nowSec + WAVE_INTERVAL;
      }

      // 4. Advance waves; cull expired ones.
      for (let i = waves.length - 1; i >= 0; i--) {
        waves[i].r += WAVE_SPEED * dt;
        if (waves[i].r > WAVE_MAX_R) waves.splice(i, 1);
      }

      // 5. Render.
      ctx.clearRect(0, 0, width, height);
      const radius = FULL_RADIUS * radiusScale;
      const r2 = radius * radius;
      const mx = lerped.x;
      const my = lerped.y;
      const hasInfluence = radiusScale > 0.02;
      const hasWaves = waves.length > 0;

      for (let i = 0; i < dots.length; i += 2) {
        const x = dots[i];
        const y = dots[i + 1];
        let r = BASE_R;
        let a = BASE_A;

        // Mouse proximity influence (linear falloff).
        if (hasInfluence) {
          const dx = x - mx;
          const dy = y - my;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < r2) {
            const f = 1 - Math.sqrt(dist2) / radius;
            r = BASE_R + f * (MAX_R - BASE_R);
            a = BASE_A + f * (MAX_A - BASE_A);
          }
        }

        // Wave contribution: the strongest ring passing over this dot.
        // Boost is a clamped lerp toward MAX, so a dot already near MAX
        // (centre) barely changes, while an edge dot rises but never
        // surpasses the centre — hierarchy preserved.
        if (hasWaves) {
          let bestBoost = 0;
          for (let w = 0; w < waves.length; w++) {
            const wave = waves[w];
            const wdx = x - wave.x;
            const wdy = y - wave.y;
            const wd = Math.sqrt(wdx * wdx + wdy * wdy);
            const ringDist = Math.abs(wd - wave.r);
            if (ringDist < WAVE_WIDTH) {
              const wf = 1 - ringDist / WAVE_WIDTH; // 0..1 bump
              const fade = 1 - wave.r / WAVE_MAX_R; // fade as it expands
              const boost = wf * fade;
              if (boost > bestBoost) bestBoost = boost;
            }
          }
          if (bestBoost > 0) {
            r += bestBoost * WAVE_SIZE_AMP * (MAX_R - r);
            a += bestBoost * WAVE_ALPHA_AMP * (MAX_A - a);
          }
        }

        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${a})`;
        ctx.fill();
      }
    };

    // rAF loop with idle sleep: stops when nothing is dynamic, so the page
    // uses zero CPU when the pointer is absent and all waves have dissipated.
    let rafId = 0;
    let lastT = performance.now();
    let running = false;
    const loop = (now: number) => {
      const dt = Math.min((now - lastT) / 1000, 0.05);
      lastT = now;
      draw(now, dt);

      const idle =
        !target.active &&
        waves.length === 0 &&
        radiusScale < 0.02;
      if (idle) {
        running = false;
        return; // stop the loop; canvas keeps the last (base-grid) frame
      }
      rafId = requestAnimationFrame(loop);
    };
    const startLoop = () => {
      if (running || reduce) return;
      running = true;
      lastT = performance.now();
      rafId = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      target.active = true;
      startLoop();
    };
    const onLeave = () => {
      target.active = false;
      // Keep the loop running so lerped settles and waves finish, then it
      // self-stops when fully idle.
      startLoop();
    };

    build();
    window.addEventListener("resize", build);
    if (!reduce) {
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("pointerleave", onLeave);
      document.addEventListener("mouseleave", onLeave);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", build);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
