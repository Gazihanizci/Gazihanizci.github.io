import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollState } from '../components/3d/scrollState';
import { useReducedMotion } from './useReducedMotion';
import { registerLenis } from './scrollControl';
import { syncActiveSection } from './useActiveSection';

gsap.registerPlugin(ScrollTrigger);

export function useScrollChoreography() {
  const reduced = useReducedMotion();

  useEffect(() => {
    // Ensure initial room detection matches current scroll offset (including page refresh mid-page)
    syncActiveSection();

    const onMouse = (e: MouseEvent) => {
      scrollState.mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      scrollState.mouseY = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMouse, { passive: true });

    if (reduced) {
      return () => window.removeEventListener('mousemove', onMouse);
    }

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    registerLenis(lenis);

    const onLenisScroll = () => {
      ScrollTrigger.update();
      syncActiveSection();
    };
    lenis.on('scroll', onLenisScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const st = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        scrollState.progress = self.progress;
        syncActiveSection();
      },
    });

    // Re-sync after initial layout settles (e.g., fonts/images/restore scroll position)
    const settleTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      syncActiveSection();
    }, 120);

    return () => {
      window.clearTimeout(settleTimer);
      st.kill();
      gsap.ticker.remove(tick);
      lenis.off('scroll', onLenisScroll);
      window.removeEventListener('mousemove', onMouse);
      registerLenis(null);
      lenis.destroy();
    };
  }, [reduced]);
}
