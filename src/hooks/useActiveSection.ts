import { useState, useEffect } from 'react';
import { scrollState } from '../components/3d/scrollState';

export const sectionIds = [
  'hero',
  'about',
  'projects',
  'skills',
  'experience',
  'research',
  'community',
  'certificates',
  'contact',
] as const;

type Listener = (activeId: string, index: number) => void;
const listeners = new Set<Listener>();
let currentActiveId = 'hero';
let currentActiveIdx = 0;

export function syncActiveSection(): { id: string; index: number } {
  if (typeof window === 'undefined') {
    return { id: currentActiveId, index: currentActiveIdx };
  }

  const vh = window.innerHeight || 1;
  const scanY = vh * 0.42;
  const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
  const docHeight = document.documentElement.scrollHeight;

  let matchedIdx = 0;

  if (scrollTop + vh >= docHeight - 24) {
    matchedIdx = sectionIds.length - 1;
  } else {
    for (let i = 0; i < sectionIds.length; i++) {
      const el = document.getElementById(sectionIds[i]);
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (rect.top <= scanY) {
        matchedIdx = i;
      }
      if (rect.top <= scanY && rect.bottom >= scanY) {
        matchedIdx = i;
        break;
      }
    }
  }

  const matchedId = sectionIds[matchedIdx];
  const activeEl = document.getElementById(matchedId);
  let secProgress = 0;
  if (activeEl) {
    const r = activeEl.getBoundingClientRect();
    const total = r.height + vh;
    secProgress = total > 0 ? Math.min(1, Math.max(0, (vh - r.top) / total)) : 0;
  }

  scrollState.activeRoom = matchedIdx;
  scrollState.activeSectionId = matchedId;
  scrollState.activeSectionProgress = secProgress;

  if (matchedId !== currentActiveId || matchedIdx !== currentActiveIdx) {
    currentActiveId = matchedId;
    currentActiveIdx = matchedIdx;
    listeners.forEach((cb) => cb(matchedId, matchedIdx));
  }

  return { id: matchedId, index: matchedIdx };
}

export function useActiveSection() {
  const [active, setActive] = useState<string>(() => {
    if (typeof window !== 'undefined') {
      return syncActiveSection().id;
    }
    return 'hero';
  });

  useEffect(() => {
    const onUpdate: Listener = (id) => setActive(id);
    listeners.add(onUpdate);

    // Sync immediately on mount and handle native scroll/resize even if Lenis is paused or reduced-motion is enabled
    const handleSync = () => {
      syncActiveSection();
    };

    handleSync();
    window.addEventListener('scroll', handleSync, { passive: true });
    window.addEventListener('resize', handleSync, { passive: true });

    const rafId = requestAnimationFrame(handleSync);

    return () => {
      listeners.delete(onUpdate);
      window.removeEventListener('scroll', handleSync);
      window.removeEventListener('resize', handleSync);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return active;
}
