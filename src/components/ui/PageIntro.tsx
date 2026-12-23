import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const INTRO_KEY = 'nexus-computational-intro-seen';

export default function PageIntro() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return sessionStorage.getItem(INTRO_KEY) !== '1';
  });

  const dismiss = () => {
    sessionStorage.setItem(INTRO_KEY, '1');
    setVisible(false);
  };

  useEffect(() => {
    if (reduced || !visible) {
      sessionStorage.setItem(INTRO_KEY, '1');
      setVisible(false);
      return;
    }

    const timer = setTimeout(dismiss, 1250);
    const onSkip = () => dismiss();

    window.addEventListener('wheel', onSkip, { passive: true, once: true });
    window.addEventListener('touchstart', onSkip, { passive: true, once: true });
    window.addEventListener('keydown', onSkip, { once: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener('wheel', onSkip);
      window.removeEventListener('touchstart', onSkip);
      window.removeEventListener('keydown', onSkip);
    };
  }, [reduced, visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[1000] flex flex-col items-center justify-center bg-[#050505] px-6"
        >
          <div className="computational-grid pointer-events-none absolute inset-0 opacity-60" />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            <span className="font-mono text-[10px] tracking-[0.34em] text-[#686D73] uppercase">
              COMPUTATIONAL STUDY 001
            </span>
            <div className="mt-3 font-display text-4xl font-bold tracking-[0.2em] text-[#F1F1EF] sm:text-5xl">
              NEX<span className="text-[#FF641F]">U</span>S
            </div>
            <div className="mt-6 h-px w-56 overflow-hidden bg-[#25292D]">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#25292D] via-[#FF641F] to-[#F1F1EF]"
              />
            </div>
            <button
              onClick={dismiss}
              className="mt-6 font-mono text-[10px] tracking-[0.28em] text-[#686D73] uppercase transition-colors hover:text-[#FF641F]"
            >
              Skip
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
