import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Props {
  children: ReactNode;
  tiltDirection?: number;
}

export default function Section3D({ children, tiltDirection = 1 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Enter from 3D depth -> flat readable center -> recede angled away
  const rotateX = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [10, 0, 0, -9]);
  const rotateY = useTransform(
    scrollYProgress,
    [0, 0.25, 0.75, 1],
    [tiltDirection * 4, 0, 0, -tiltDirection * 4]
  );
  const scale = useTransform(scrollYProgress, [0, 0.22, 0.78, 1], [0.92, 1, 1, 0.94]);
  const opacity = useTransform(scrollYProgress, [0, 0.16, 0.84, 1], [0.35, 1, 1, 0.35]);

  if (reduced) {
    return <div>{children}</div>;
  }

  return (
    <div ref={ref} style={{ perspective: '1400px' }} className="relative">
      <motion.div
        style={{
          rotateX,
          rotateY,
          scale,
          opacity,
          transformStyle: 'preserve-3d',
        }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
