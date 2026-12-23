import type Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

export function registerLenis(instance: Lenis | null) {
  lenisInstance = instance;
}

export function lockBackgroundScroll() {
  lenisInstance?.stop();
  document.body.style.overflow = 'hidden';
}

export function unlockBackgroundScroll() {
  document.body.style.overflow = '';
  lenisInstance?.start();
}
