import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Props {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  cursorMode?: 'project' | 'hover';
  scrollDepth?: boolean;
}

export default function TiltCard({
  children,
  className = '',
  maxTilt = 8,
  cursorMode = 'project',
  scrollDepth = true,
}: Props) {
  const outerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ['start end', 'end start'],
  });

  const scrollRotateX = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [12, 0, 0, -10]);
  const scrollScale = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.92, 1, 1, 0.94]);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateZ(14px)`;

    if (glowRef.current) {
      glowRef.current.style.opacity = '1';
      glowRef.current.style.background = `radial-gradient(360px circle at ${px * 100}% ${py * 100}%, rgba(255, 100, 31, 0.14), rgba(184, 189, 195, 0.06) 45%, transparent 75%)`;
    }
  };

  const onMouseLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    }
    if (glowRef.current) {
      glowRef.current.style.opacity = '0';
    }
  };

  return (
    <div ref={outerRef} style={{ perspective: '1200px' }} className="flex w-full">
      <motion.div
        style={
          !reduced && scrollDepth
            ? {
                rotateX: scrollRotateX,
                scale: scrollScale,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        className="flex w-full will-change-transform"
      >
        <div
          ref={cardRef}
          onMouseMove={onMouseMove}
          onMouseLeave={onMouseLeave}
          data-cursor={cursorMode}
          style={{ transformStyle: 'preserve-3d' }}
          className={`relative w-full transition-transform duration-300 ease-out will-change-transform ${className}`}
        >
          <div
            ref={glowRef}
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] opacity-0 transition-opacity duration-300"
          />
          {children}
        </div>
      </motion.div>
    </div>
  );
}
