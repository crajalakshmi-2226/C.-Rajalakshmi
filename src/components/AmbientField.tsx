import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

export function AmbientField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;

    const handlePointerMove = (e: PointerEvent) => {
      if (glowRef.current && isFinePointer && !prefersReducedMotion) {
        glowRef.current.style.transform = `translate3d(${e.clientX - 240}px, ${e.clientY - 240}px, 0)`;
        glowRef.current.style.opacity = '1';
      }
    };

    if (isFinePointer && !prefersReducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true });
    }

    const canvas = canvasRef.current;
    if (!canvas) {
      return () => {
        window.removeEventListener('pointermove', handlePointerMove);
      };
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particleCount = Math.min(24, Math.max(14, Math.floor(width / 60)));
    const particles: Particle[] = Array.from({ length: particleCount }, (_, i) => ({
      x: ((i * 197) % Math.max(width, 1)),
      y: ((i * 313) % Math.max(height, 1)),
      vx: (((i % 5) - 2) * 0.22) || 0.18,
      vy: (((i % 7) - 3) * 0.2) || -0.15,
      radius: (i % 2) + 1.1,
    }));

    let lastTime = 0;
    const drawFrame = (timestamp = 0) => {
      if (!prefersReducedMotion && timestamp - lastTime < 33) {
        animId = window.requestAnimationFrame(drawFrame);
        return;
      }
      lastTime = timestamp;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0 || p.x > width) p.vx *= -1;
          if (p.y < 0 || p.y > height) p.vy *= -1;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(168, 85, 247, 0.28)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 21000) {
            const alpha = (1 - distSq / 21000) * 0.12;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(192, 132, 252, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }

      if (!prefersReducedMotion) {
        animId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      if (prefersReducedMotion) drawFrame(0);
    };

    window.addEventListener('resize', handleResize);
    drawFrame(0);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <canvas ref={canvasRef} className="h-full w-full opacity-75" />
      <div
        ref={glowRef}
        style={{ opacity: 0 }}
        className="fixed top-0 left-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.09)_0%,rgba(217,70,239,0.03)_42%,transparent_72%)] transition-opacity duration-300 will-change-transform"
      />
    </div>
  );
}
