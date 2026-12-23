import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function AmbientBackdrop() {
  const spotlightRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = spotlightRef.current;
    if (!el) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const tick = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;
      el.style.transform = `translate3d(${currentX - 280}px, ${currentY - 280}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [reduced]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Calm radial engineering vignette */}
      <div className="calm-vignette absolute inset-0" />

      {/* Subtle Mouse-Following Spotlight */}
      {!reduced && (
        <div
          ref={spotlightRef}
          className="mouse-spotlight fixed left-0 top-0 h-[560px] w-[560px] rounded-full opacity-70 will-change-transform"
        />
      )}

      {/* Subtle Noise Texture */}
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
