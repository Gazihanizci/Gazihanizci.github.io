import { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

type CursorMode = 'default' | 'hover' | 'button' | 'link' | 'project' | 'text';

export default function CustomCursor() {
  const reduced = useReducedMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const outerRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    const root = document.documentElement;
    root.classList.add('has-custom-cursor');

    let mouseX = -100;
    let mouseY = -100;
    let innerX = -100;
    let innerY = -100;
    let outerX = -100;
    let outerY = -100;
    let trailX = -100;
    let trailY = -100;
    let lastX = -100;
    let lastY = -100;
    let mode: CursorMode = 'default';
    let isPressed = false;
    let isVisible = false;
    let rafId: number;

    const applyMode = (next: CursorMode) => {
      if (mode === next) return;
      mode = next;
      const dot = dotRef.current;
      const inner = innerRef.current;
      const outer = outerRef.current;
      if (!dot || !inner || !outer) return;

      dot.dataset.mode = next;
      inner.dataset.mode = next;
      outer.dataset.mode = next;
    };

    const detectMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return 'default';
      if (target.closest('input, textarea, select, [contenteditable="true"]')) return 'text';
      if (target.closest('[data-cursor="project"]')) return 'project';
      if (target.closest('[data-cursor="button"], button')) return 'button';
      if (target.closest('a')) return 'link';
      if (target.closest('[data-cursor="hover"], [role="button"]')) return 'hover';
      return 'default';
    };

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) {
        isVisible = true;
        innerX = mouseX;
        innerY = mouseY;
        outerX = mouseX;
        outerY = mouseY;
        trailX = mouseX;
        trailY = mouseY;
      }
      applyMode(detectMode(e.target));
    };

    const onMouseDown = (e: MouseEvent) => {
      isPressed = true;
      const ripple = rippleRef.current;
      if (ripple) {
        ripple.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
        ripple.classList.remove('cursor-ripple-active');
        void ripple.offsetWidth;
        ripple.classList.add('cursor-ripple-active');
      }
    };

    const onMouseUp = () => {
      isPressed = false;
    };

    const onMouseLeave = () => {
      isVisible = false;
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);

    const tick = () => {
      const vx = mouseX - lastX;
      const vy = mouseY - lastY;
      const speed = Math.min(Math.hypot(vx, vy), 40);
      lastX = mouseX;
      lastY = mouseY;

      innerX += (mouseX - innerX) * 0.35;
      innerY += (mouseY - innerY) * 0.35;
      outerX += (mouseX - outerX) * 0.14;
      outerY += (mouseY - outerY) * 0.14;
      trailX += (mouseX - trailX) * 0.08;
      trailY += (mouseY - trailY) * 0.08;

      const dot = dotRef.current;
      const inner = innerRef.current;
      const outer = outerRef.current;
      const trail = trailRef.current;

      const opacity = isVisible && mode !== 'text' ? '1' : '0';
      const pressScale = isPressed ? 0.8 : 1;

      if (dot) {
        dot.style.opacity = opacity;
        dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${pressScale})`;
      }
      if (inner) {
        inner.style.opacity = opacity;
        inner.style.transform = `translate3d(${innerX}px, ${innerY}px, 0) translate(-50%, -50%) scale(${pressScale})`;
      }
      if (outer) {
        outer.style.opacity = opacity;
        outer.style.transform = `translate3d(${outerX}px, ${outerY}px, 0) translate(-50%, -50%) scale(${pressScale})`;
      }
      if (trail) {
        const trailOpacity = isVisible && mode !== 'text' ? Math.min(speed / 28, 0.55) : 0;
        trail.style.opacity = `${trailOpacity}`;
        trail.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%) scale(${1 + speed * 0.015})`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      root.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeave);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999]" aria-hidden="true">
      <div ref={trailRef} className="custom-cursor-trail" />
      <div ref={outerRef} className="custom-cursor-outer" data-mode="default" />
      <div ref={innerRef} className="custom-cursor-inner" data-mode="default" />
      <div ref={dotRef} className="custom-cursor-dot" data-mode="default" />
      <div ref={rippleRef} className="custom-cursor-ripple" />
    </div>
  );
}
