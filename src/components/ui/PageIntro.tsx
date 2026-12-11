import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export default function PageIntro() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(() => !reduced);

  useEffect(() => {
    if (reduced) {
      setVisible(false);
      return;
    }
    const timer = setTimeout(() => setVisible(false), 1150);
    return () => clearTimeout(timer);
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[1000] flex items-center justify-center bg-[#080B14]"
          aria-hidden="true"
        >
          <div className="grid-bg absolute inset-0 opacity-40" />
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.08, opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="relative flex flex-col items-center gap-4"
          >
            <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00E5FF] to-[#8B5CF6] p-[1.5px] shadow-[0_0_50px_rgba(0,229,255,0.35)]">
              <div className="flex h-full w-full items-center justify-center rounded-[14.5px] bg-[#080B14]">
                <span className="font-heading text-2xl font-bold text-gradient-cyan">Gİ</span>
              </div>
            </div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ duration: 0.7, ease: 'easeInOut' }}
              className="h-[2px] bg-gradient-to-r from-[#00E5FF] via-[#8B5CF6] to-[#00E5FF]"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
