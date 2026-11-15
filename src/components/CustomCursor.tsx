import { useEffect, useRef, useState } from 'react';

const INTERACTIVE_SELECTOR =
  'a, button, [role="tab"], [role="button"], input, textarea, select, article, [data-interactive="true"]';

export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);

    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.5;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = 0;

    const handleMouseMove = (event: MouseEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }

      const target = event.target as Element | null;
      const isInteractive = Boolean(target && target.closest(INTERACTIVE_SELECTOR));
      setHovering(isInteractive);
    };

    const handleMouseLeave = () => {
      setVisible(false);
      setHovering(false);
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.2;
      currentY += (targetY - currentY) * 0.2;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      data-testid="custom-cursor"
      data-hovering={hovering ? 'true' : 'false'}
      data-visible={visible ? 'true' : 'false'}
      className={`pointer-events-none fixed inset-0 z-[70] transition-opacity duration-200 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Trailing glowing circular ring */}
      <div
        ref={ringRef}
        data-testid="custom-cursor-ring"
        style={{
          left: 0,
          top: 0,
          width: hovering ? '54px' : '34px',
          height: hovering ? '54px' : '34px',
        }}
        className={`fixed rounded-full border transition-[width,height,background-color,border-color,box-shadow] duration-200 ease-out ${
          hovering
            ? 'border-fuchsia-300/90 bg-purple-500/15 shadow-[0_0_28px_rgba(217,70,239,0.55),inset_0_0_12px_rgba(168,85,247,0.3)]'
            : 'border-purple-400/75 bg-purple-500/[0.04] shadow-[0_0_18px_rgba(168,85,247,0.38)]'
        }`}
      />

      {/* Crisp center anchor dot */}
      <div
        ref={dotRef}
        style={{ left: 0, top: 0 }}
        className={`fixed rounded-full transition-[width,height,background-color,box-shadow] duration-150 ${
          hovering
            ? 'h-2 w-2 bg-fuchsia-200 shadow-[0_0_10px_rgba(232,121,249,0.9)]'
            : 'h-1.5 w-1.5 bg-purple-200 shadow-[0_0_8px_rgba(192,132,252,0.8)]'
        }`}
      />
    </div>
  );
}
