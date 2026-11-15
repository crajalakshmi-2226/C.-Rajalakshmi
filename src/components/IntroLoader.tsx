import { useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  INTRO_FADE_DURATION_MS,
  INTRO_PLAY_DURATION_MS,
  shouldSkipIntro,
} from '../utils/portfolioFilters';

interface StarNode {
  xRatio: number;
  yRatio: number;
  radius: number;
  twinkleOffset: number;
  twinkleSpeed: number;
  driftSpeed: number;
}

interface SparkleParticle {
  angle: number;
  radius: number;
  speed: number;
  size: number;
  hue: 'purple' | 'fuchsia' | 'cyan' | 'white';
}

interface FloatingGlyph {
  char: string;
  gx: string;
  gy: string;
  grot: string;
  delayMs: number;
}

const NAME_GLYPHS: FloatingGlyph[] = [
  { char: 'C', gx: '-240px', gy: '-150px', grot: '-34deg', delayMs: 0 },
  { char: '.', gx: '-185px', gy: '125px', grot: '24deg', delayMs: 45 },
  { char: ' ', gx: '0px', gy: '0px', grot: '0deg', delayMs: 70 },
  { char: 'R', gx: '-145px', gy: '-190px', grot: '28deg', delayMs: 90 },
  { char: 'a', gx: '-90px', gy: '165px', grot: '-26deg', delayMs: 125 },
  { char: 'j', gx: '-35px', gy: '-175px', grot: '21deg', delayMs: 160 },
  { char: 'a', gx: '20px', gy: '150px', grot: '-19deg', delayMs: 195 },
  { char: 'l', gx: '75px', gy: '-185px', grot: '31deg', delayMs: 230 },
  { char: 'a', gx: '125px', gy: '175px', grot: '-29deg', delayMs: 265 },
  { char: 'k', gx: '175px', gy: '-160px', grot: '25deg', delayMs: 300 },
  { char: 's', gx: '215px', gy: '140px', grot: '-32deg', delayMs: 335 },
  { char: 'h', gx: '250px', gy: '-140px', grot: '22deg', delayMs: 370 },
  { char: 'm', gx: '275px', gy: '160px', grot: '-24deg', delayMs: 405 },
  { char: 'i', gx: '300px', gy: '-110px', grot: '36deg', delayMs: 440 },
];

function drawSoftDotLight(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  rgb: string,
  alpha: number
) {
  const glowRadius = radius * 3.4;
  const glow = ctx.createRadialGradient(x, y, 0, x, y, glowRadius);
  glow.addColorStop(0, `rgba(${rgb}, ${alpha.toFixed(3)})`);
  glow.addColorStop(0.45, `rgba(${rgb}, ${(alpha * 0.45).toFixed(3)})`);
  glow.addColorStop(1, `rgba(${rgb}, 0)`);
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(x, y, glowRadius, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(0.9, alpha * 1.1).toFixed(3)})`;
  ctx.beginPath();
  ctx.arc(x, y, radius * 0.65, 0, Math.PI * 2);
  ctx.fill();
}

function drawSpaceBrain(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  t: number
) {
  ctx.save();
  ctx.translate(cx, cy + Math.sin(t * 2.1) * 7);
  ctx.rotate(Math.sin(t * 1.3) * 0.05);
  ctx.scale(scale, scale);

  ctx.strokeStyle = 'rgba(192, 132, 252, 0.72)';
  ctx.lineWidth = 1.6;
  ctx.shadowColor = 'rgba(168, 85, 247, 0.75)';
  ctx.shadowBlur = 14;

  // Outer dual-hemisphere brain silhouette
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.bezierCurveTo(-24, -44, -46, -24, -44, -2);
  ctx.bezierCurveTo(-50, 16, -34, 34, -14, 30);
  ctx.bezierCurveTo(-8, 38, -2, 34, 0, 24);
  ctx.bezierCurveTo(2, 34, 8, 38, 14, 30);
  ctx.bezierCurveTo(34, 34, 50, 16, 44, -2);
  ctx.bezierCurveTo(46, -24, 24, -44, 0, -34);
  ctx.stroke();

  // Corpus callosum center divide + sulci curves
  ctx.beginPath();
  ctx.moveTo(0, -32);
  ctx.lineTo(0, 24);
  ctx.moveTo(-26, -16);
  ctx.quadraticCurveTo(-14, -10, -20, 2);
  ctx.moveTo(-30, 8);
  ctx.quadraticCurveTo(-18, 16, -8, 10);
  ctx.moveTo(26, -16);
  ctx.quadraticCurveTo(14, -10, 20, 2);
  ctx.moveTo(30, 8);
  ctx.quadraticCurveTo(18, 16, 8, 10);
  ctx.stroke();

  // Synaptic pulsing nodes
  const nodes: [number, number][] = [
    [-22, -16],
    [-28, 6],
    [-12, 14],
    [22, -16],
    [28, 6],
    [12, 14],
    [0, -24],
  ];
  for (let i = 0; i < nodes.length; i++) {
    const pulse = 2 + Math.sin(t * 5 + i) * 1.1;
    ctx.beginPath();
    ctx.fillStyle = i % 2 === 0 ? 'rgba(232, 121, 249, 0.9)' : 'rgba(103, 232, 249, 0.9)';
    ctx.arc(nodes[i][0], nodes[i][1], pulse, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawSpaceRobot(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  t: number
) {
  ctx.save();
  ctx.translate(cx, cy + Math.cos(t * 1.9) * 8);
  ctx.rotate(Math.cos(t * 1.1) * 0.05);
  ctx.scale(scale, scale);

  ctx.strokeStyle = 'rgba(217, 70, 239, 0.72)';
  ctx.lineWidth = 1.6;
  ctx.shadowColor = 'rgba(217, 70, 239, 0.7)';
  ctx.shadowBlur = 14;

  // Antenna
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.lineTo(0, -48);
  ctx.stroke();
  ctx.beginPath();
  ctx.fillStyle = 'rgba(103, 232, 249, 0.95)';
  ctx.arc(0, -51, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Robot head frame
  ctx.beginPath();
  ctx.roundRect(-28, -34, 56, 40, 12);
  ctx.stroke();

  // Glowing AI visor + eyes
  ctx.beginPath();
  ctx.strokeStyle = 'rgba(103, 232, 249, 0.85)';
  ctx.roundRect(-20, -22, 40, 14, 6);
  ctx.stroke();
  ctx.fillStyle = 'rgba(165, 243, 252, 0.95)';
  ctx.beginPath();
  ctx.arc(-10, -15, 2.8, 0, Math.PI * 2);
  ctx.arc(10, -15, 2.8, 0, Math.PI * 2);
  ctx.fill();

  // Neck + futuristic armored shoulders/core
  ctx.strokeStyle = 'rgba(192, 132, 252, 0.72)';
  ctx.beginPath();
  ctx.moveTo(-8, 6);
  ctx.lineTo(-8, 14);
  ctx.moveTo(8, 6);
  ctx.lineTo(8, 14);
  ctx.roundRect(-34, 14, 68, 32, 10);
  ctx.stroke();

  // Chest AI core ring
  ctx.beginPath();
  ctx.strokeStyle = 'rgba(232, 121, 249, 0.85)';
  ctx.arc(0, 30, 8, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

function drawSpaceLaptop(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  scale: number,
  t: number
) {
  ctx.save();
  ctx.translate(cx, cy + Math.sin(t * 2.3 + 1.4) * 7);
  ctx.rotate(-0.07 + Math.sin(t * 1.4) * 0.04);
  ctx.scale(scale, scale);

  ctx.strokeStyle = 'rgba(168, 85, 247, 0.78)';
  ctx.lineWidth = 1.6;
  ctx.shadowColor = 'rgba(168, 85, 247, 0.75)';
  ctx.shadowBlur = 14;

  // Laptop screen lid
  ctx.beginPath();
  ctx.roundRect(-42, -32, 84, 52, 6);
  ctx.stroke();

  // Inner hologram display lines
  ctx.strokeStyle = 'rgba(103, 232, 249, 0.75)';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(-30, -18);
  ctx.lineTo(14, -18);
  ctx.moveTo(-30, -8);
  ctx.lineTo(28, -8);
  ctx.moveTo(-30, 2);
  ctx.lineTo(4, 2);
  ctx.stroke();

  // Glowing bracket < /> icon on screen
  ctx.strokeStyle = 'rgba(232, 121, 249, 0.9)';
  ctx.beginPath();
  ctx.moveTo(24, -20);
  ctx.lineTo(18, -14);
  ctx.lineTo(24, -8);
  ctx.moveTo(28, -20);
  ctx.lineTo(34, -14);
  ctx.lineTo(28, -8);
  ctx.stroke();

  // Laptop keyboard base perspective trapezoid
  ctx.strokeStyle = 'rgba(192, 132, 252, 0.78)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-42, 20);
  ctx.lineTo(42, 20);
  ctx.lineTo(56, 36);
  ctx.lineTo(-56, 36);
  ctx.closePath();
  ctx.stroke();

  ctx.restore();
}

export function IntroLoader() {
  const [phase, setPhase] = useState<'active' | 'fading' | 'done'>(() => {
    if (typeof window === 'undefined') return 'done';
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return shouldSkipIntro(window.location.search, reduced) ? 'done' : 'active';
  });
  const [skipping, setSkipping] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (phase === 'active') {
      const fadeTimer = window.setTimeout(
        () => setPhase('fading'),
        INTRO_PLAY_DURATION_MS
      );
      return () => window.clearTimeout(fadeTimer);
    }
    if (phase === 'fading') {
      const doneTimer = window.setTimeout(
        () => setPhase('done'),
        skipping ? 180 : INTRO_FADE_DURATION_MS
      );
      return () => window.clearTimeout(doneTimer);
    }
  }, [phase, skipping]);

  useEffect(() => {
    if (phase === 'done') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;
    let lastTick = 0;
    const startTime = performance.now();

    const stars: StarNode[] = Array.from({ length: 52 }, (_, i) => ({
      xRatio: ((i * 73 + 19) % 100) / 100,
      yRatio: ((i * 41 + 37) % 100) / 100,
      radius: 0.55 + (i % 3) * 0.4,
      twinkleOffset: i * 0.65,
      twinkleSpeed: 2.0 + (i % 4) * 0.6,
      driftSpeed: 0.006 + (i % 5) * 0.003,
    }));

    const dotLights: SparkleParticle[] = Array.from({ length: 20 }, (_, idx) => ({
      angle: (idx / 20) * Math.PI * 2 + (idx % 4) * 0.18,
      radius: 18 + (idx % 5) * 24,
      speed: 1.1 + (idx % 4) * 0.55,
      size: 1.1 + (idx % 3) * 0.5,
      hue:
        idx % 4 === 0
          ? 'white'
          : idx % 3 === 0
            ? 'cyan'
            : idx % 2 === 0
              ? 'fuchsia'
              : 'purple',
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const renderFrame = (now: number) => {
      animId = window.requestAnimationFrame(renderFrame);
      if (now - lastTick < 28) return;
      lastTick = now;

      const elapsed = Math.min(
        now - startTime,
        INTRO_PLAY_DURATION_MS + INTRO_FADE_DURATION_MS
      );
      const tSec = elapsed / 1000;
      const progress = Math.min(elapsed / INTRO_PLAY_DURATION_MS, 1);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxDim = Math.max(width, height);
      const minDim = Math.min(width, height);

      // Pure deep space cosmos backdrop
      ctx.fillStyle = '#020206';
      ctx.fillRect(0, 0, width, height);

      // Nebula cosmic violet & indigo glow behind center
      const nebula = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxDim * 0.58);
      nebula.addColorStop(0, `rgba(147, 51, 234, ${0.22 + progress * 0.14})`);
      nebula.addColorStop(0.45, 'rgba(88, 28, 135, 0.14)');
      nebula.addColorStop(0.75, 'rgba(30, 27, 75, 0.08)');
      nebula.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = nebula;
      ctx.fillRect(0, 0, width, height);

      // Twinkling deep-space stars
      for (const s of stars) {
        const sx = ((s.xRatio + tSec * s.driftSpeed * 0.35) % 1) * width;
        const sy = ((s.yRatio - tSec * s.driftSpeed * 0.2 + 1) % 1) * height;
        const alpha =
          0.25 + 0.65 * (0.5 + 0.5 * Math.sin(tSec * s.twinkleSpeed + s.twinkleOffset));
        ctx.beginPath();
        ctx.fillStyle = `rgba(244, 244, 255, ${alpha.toFixed(3)})`;
        ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Subtle space orbital ellipses
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.16)';
      ctx.lineWidth = 1;
      for (let ring = 0; ring < 2; ring++) {
        ctx.beginPath();
        ctx.ellipse(
          0,
          0,
          minDim * (0.34 + ring * 0.16),
          minDim * (0.19 + ring * 0.1),
          (ring === 0 ? 0.25 : -0.3) + progress * 0.2,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }
      ctx.restore();

      // Floating Zero-Gravity Cosmic Icons: Human Brain, AI Robot, and Laptop
      const motifAlpha = Math.min(1, tSec / 0.55) * 0.78;
      ctx.save();
      ctx.globalAlpha = motifAlpha;
      const motifScale = width < 640 ? 0.66 : 0.92;
      drawSpaceBrain(ctx, width * 0.19, height * 0.24, motifScale, tSec);
      drawSpaceRobot(ctx, width * 0.81, height * 0.24, motifScale, tSec);
      drawSpaceLaptop(ctx, width * 0.50, height * 0.79, motifScale, tSec);
      ctx.restore();

      // Subtle small glowing dot lights drifting softly behind the centered name
      const dotIntensity =
        progress < 0.35 ? 0.3 : Math.min(1, (progress - 0.35) / 0.3);
      for (const dot of dotLights) {
        dot.radius += dot.speed * (0.85 + dotIntensity * 1.45);
        if (dot.radius > minDim * 0.44) {
          dot.radius = 16;
        }
        const xSpread = width < 640 ? 1.1 : 1.7;
        const ySpread = 0.58;
        const dx = cx + Math.cos(dot.angle) * dot.radius * xSpread;
        const dy = cy + Math.sin(dot.angle) * dot.radius * ySpread;
        const fadeEdge = Math.max(0, 1 - dot.radius / (minDim * 0.46));
        const a = Math.min(0.75, dotIntensity * fadeEdge * 0.85);

        const rgb =
          dot.hue === 'white'
            ? '245, 243, 255'
            : dot.hue === 'cyan'
              ? '103, 232, 249'
              : dot.hue === 'fuchsia'
                ? '232, 121, 249'
                : '192, 132, 252';

        drawSoftDotLight(
          ctx,
          dx,
          dy,
          dot.size * (0.75 + dotIntensity * 0.35),
          rgb,
          a
        );
      }

      // Soft outer space vignette
      const vignette = ctx.createRadialGradient(
        cx,
        cy,
        maxDim * 0.16,
        cx,
        cy,
        maxDim * 0.78
      );
      vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vignette.addColorStop(1, 'rgba(0, 0, 0, 0.72)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, width, height);
    };

    animId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [phase]);

  if (phase === 'done') return null;

  const handleSkip = () => {
    setSkipping(true);
    setPhase('fading');
  };

  return (
    <div
      data-testid="intro-overlay"
      data-phase={phase}
      style={{
        transitionDuration: skipping ? '180ms' : `${INTRO_FADE_DURATION_MS}ms`,
      }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-black px-4 transition-opacity ease-out ${
        phase === 'fading' ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <canvas
        ref={canvasRef}
        data-testid="intro-canvas"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Ambient luminous sparkle halo directly behind the centered name */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-[5] flex items-center justify-center"
      >
        <div className="absolute h-36 w-[min(88vw,740px)] rounded-full bg-purple-500/20 blur-3xl animate-[sparkleHalo_3000ms_ease-out_forwards]" />
      </div>

      {/* Zero-Gravity Flying Calligraphic Name Lockup — strictly typographic, zero user images */}
      <div className="relative z-10 flex max-w-6xl flex-col items-center text-center">
        <div
          data-testid="intro-name"
          aria-label="C. Rajalakshmi"
          style={{ fontFamily: 'var(--font-script)' }}
          className="flex flex-wrap items-center justify-center text-[clamp(3.3rem,10vw,7.5rem)] leading-[1.08] font-normal tracking-normal select-none"
        >
          {NAME_GLYPHS.map((glyph, index) => {
            if (glyph.char === ' ') {
              return (
                <span key={index} className="inline-block w-[0.28em]" aria-hidden="true">
                  &nbsp;
                </span>
              );
            }
            const style = {
              '--gx': glyph.gx,
              '--gy': glyph.gy,
              '--grot': glyph.grot,
              animationDelay: `${glyph.delayMs}ms`,
            } as CSSProperties;

            return (
              <span
                key={`${glyph.char}-${index}`}
                style={style}
                className="inline-block animate-[zeroGravitySettle_1750ms_cubic-bezier(0.19,1,0.22,1)_both] bg-gradient-to-b from-white via-purple-100 to-fuchsia-300 bg-clip-text px-[0.015em] text-transparent drop-shadow-[0_0_24px_rgba(217,70,239,0.55)]"
              >
                {glyph.char}
              </span>
            );
          })}
        </div>

        {/* 3.0s cosmic timeline progress bar */}
        <div className="mt-6 h-[2px] w-60 overflow-hidden rounded-full bg-white/15 sm:w-80">
          <div className="h-full w-full origin-left animate-[introBar_3000ms_linear_forwards] bg-gradient-to-r from-purple-500 via-fuchsia-400 to-cyan-300" />
        </div>
      </div>

      <button
        type="button"
        onClick={handleSkip}
        className="fixed right-6 bottom-6 z-20 rounded-md border border-white/15 bg-black/70 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-purple-400/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-400"
      >
        Skip Intro
      </button>

      <style>{`
        @keyframes introBar {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        @keyframes sparkleHalo {
          0% { opacity: 0.1; transform: scale(0.7); }
          55% { opacity: 0.65; transform: scale(1.05); }
          100% { opacity: 0.95; transform: scale(1.18); }
        }
        @keyframes zeroGravitySettle {
          0% {
            opacity: 0;
            transform: translate3d(var(--gx), var(--gy), 0) rotate(var(--grot)) scale(1.22);
            filter: blur(5px);
          }
          42% {
            opacity: 0.92;
            transform: translate3d(calc(var(--gx) * 0.42), calc(var(--gy) * -0.35), 0) rotate(calc(var(--grot) * -0.45)) scale(1.08);
            filter: blur(1px);
          }
          100% {
            opacity: 1;
            transform: translate3d(0, 0, 0) rotate(0deg) scale(1);
            filter: blur(0px);
          }
        }
      `}</style>
    </div>
  );
}
