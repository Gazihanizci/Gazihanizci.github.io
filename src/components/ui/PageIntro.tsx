import { Component, Suspense, type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import * as THREE from 'three';
import Intro3DScene from '../3d/Intro3DScene';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { lockBackgroundScroll, unlockBackgroundScroll } from '../../hooks/scrollControl';
import { scrollState } from '../3d/scrollState';
import { syncActiveSection } from '../../hooks/useActiveSection';

const INTRO_KEY = 'portfolio-3d-intro-seen';

class IntroErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode; onError: () => void },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

export default function PageIntro() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;

  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem(INTRO_KEY) !== '1';
  });
  const [fadingOut, setFadingOut] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const dismissedRef = useRef(false);

  const completeIntro = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    sessionStorage.setItem(INTRO_KEY, '1');
    scrollState.introDone = true;
    window.dispatchEvent(new CustomEvent('portfolio-intro-handoff'));
    setFadingOut(true);
    window.setTimeout(() => {
      setVisible(false);
      unlockBackgroundScroll();
      syncActiveSection();
    }, 520);
  }, []);

  const skipIntro = useCallback(() => {
    if (dismissedRef.current) return;
    dismissedRef.current = true;
    sessionStorage.setItem(INTRO_KEY, '1');
    scrollState.introDone = true;
    window.dispatchEvent(new CustomEvent('portfolio-intro-handoff'));
    setFadingOut(true);
    setVisible(false);
    unlockBackgroundScroll();
    syncActiveSection();
  }, []);

  useEffect(() => {
    if (reduced || !visible) {
      sessionStorage.setItem(INTRO_KEY, '1');
      scrollState.introDone = true;
      setVisible(false);
      unlockBackgroundScroll();
      return;
    }

    scrollState.introDone = false;
    lockBackgroundScroll();

    const hardSafety = window.setTimeout(completeIntro, 4400);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') skipIntro();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(hardSafety);
      window.removeEventListener('keydown', onKeyDown);
      unlockBackgroundScroll();
    };
  }, [reduced, visible, completeIntro, skipIntro]);

  useEffect(() => {
    if (!contextLost || !visible) return;
    const tmr = window.setTimeout(completeIntro, 650);
    return () => window.clearTimeout(tmr);
  }, [contextLost, visible, completeIntro]);

  const aestheticFallback = (
    <div className="relative flex h-full w-full items-center justify-center bg-[#050505]">
      <div className="h-32 w-32 animate-pulse rounded-full bg-[radial-gradient(circle,rgba(255,100,31,0.55)_0%,rgba(184,189,195,0.12)_45%,transparent_72%)]" />
    </div>
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: fadingOut ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[1000] overflow-hidden bg-[#050505]"
        >
          {!contextLost ? (
            <IntroErrorBoundary fallback={aestheticFallback} onError={skipIntro}>
              <Suspense fallback={aestheticFallback}>
                <Canvas
                  dpr={isMobile ? [1, 1.3] : [1, 1.75]}
                  camera={{ position: [0, 0, 10.5], fov: 44, near: 0.1, far: 80 }}
                  gl={{ antialias: !isMobile, powerPreference: 'high-performance', alpha: false }}
                  onCreated={({ gl }) => {
                    gl.setClearColor('#050505', 1);
                    gl.toneMapping = THREE.ACESFilmicToneMapping;
                    gl.toneMappingExposure = 1.2;
                    gl.domElement.addEventListener('webglcontextlost', (e) => {
                      e.preventDefault();
                      setContextLost(true);
                    });
                  }}
                >
                  <fogExp2 attach="fog" args={['#050505', 0.036]} />
                  <ambientLight intensity={0.35} color="#141619" />
                  <directionalLight position={[6, 7, 6]} intensity={2.6} color="#F1F1EF" />
                  <directionalLight position={[-6, -3, -4]} intensity={1.2} color="#9BA2AA" />
                  <pointLight position={[0, 0, 2]} intensity={2.4} distance={16} color="#FF641F" />
                  <Environment resolution={isMobile ? 48 : 96}>
                    <Lightformer form="rect" intensity={3.2} color="#F1F1EF" position={[0, 6, -4]} scale={[10, 2, 1]} />
                    <Lightformer form="rect" intensity={1.8} color="#B8BDC3" position={[-5, 2, 3]} scale={[6, 1.5, 1]} />
                    <Lightformer form="ring" intensity={1.5} color="#FF641F" position={[3, -3, 2]} scale={2.5} />
                  </Environment>
                  <Intro3DScene
                    onPhaseHandoff={() => {
                      scrollState.introDone = true;
                      window.dispatchEvent(new CustomEvent('portfolio-intro-handoff'));
                      setFadingOut(true);
                    }}
                    onComplete={completeIntro}
                  />
                </Canvas>
              </Suspense>
            </IntroErrorBoundary>
          ) : (
            aestheticFallback
          )}

          {/* Minimal Skip Control Only — Zero Logos, Titles, or NEXUS Text */}
          <button
            type="button"
            onClick={skipIntro}
            className="fixed bottom-6 right-6 z-20 border border-[#363B43]/80 bg-[#08090A]/80 px-4 py-2 font-mono text-[11px] tracking-[0.22em] text-[#B8BDC3] uppercase backdrop-blur-sm transition-colors hover:border-[#FF641F] hover:text-[#F1F1EF] sm:bottom-8 sm:right-8"
          >
            {t('intro.skip')}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
