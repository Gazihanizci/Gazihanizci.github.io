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
      currentX += (targetX - currentX) * 0.1;
      currentY += (targetY - currentY) * 0.1;
      el.style.transform = `translate3d(${currentX - 320}px, ${currentY - 320}px, 0)`;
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
      {/* Animated Aurora & Dynamic Mesh Gradients */}
      <div className="aurora-blob aurora-blob-1" />
      <div className="aurora-blob aurora-blob-2" />
      <div className="aurora-blob aurora-blob-3" />

      {/* Perspective Grid Horizon */}
      <div className="perspective-grid-wrap">
        <div className="perspective-grid" />
      </div>

      {/* Floating Geometric Objects (Layered Depth) */}
      {!reduced && (
        <>
          <div className="geo-float-1 absolute left-[8%] top-[18%] h-24 w-24 rotate-45 border border-electric-cyan/15 bg-electric-cyan/[0.02]" />
          <div className="geo-float-2 absolute right-[10%] top-[28%] h-32 w-32 rounded-full border border-neon-violet/15" />
          <div className="geo-float-3 absolute left-[14%] bottom-[22%] h-16 w-16 rounded-full border border-electric-cyan/20 border-dashed" />
          <div className="geo-float-1 absolute right-[16%] bottom-[16%] h-20 w-20 rotate-12 border border-neon-violet/15 bg-neon-violet/[0.02]" />
        </>
      )}

      {/* Mouse-Following Spotlight */}
      {!reduced && (
        <div
          ref={spotlightRef}
          className="mouse-spotlight fixed left-0 top-0 h-[640px] w-[640px] rounded-full will-change-transform"
        />
      )}

      {/* Subtle Noise Texture */}
      <div className="noise-overlay absolute inset-0" />
    </div>
  );
}
