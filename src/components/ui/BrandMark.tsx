import { useRef } from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface Props {
  onClick: () => void;
}

export default function BrandMark({ onClick }: Props) {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const emblemRef = useRef<HTMLDivElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (reduced || !emblemRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    emblemRef.current.style.transform = `perspective(420px) rotateX(${(-py * 28).toFixed(1)}deg) rotateY(${(px * 28).toFixed(1)}deg) scale(1.08)`;
  };

  const onMouseLeave = () => {
    if (emblemRef.current) {
      emblemRef.current.style.transform = 'perspective(420px) rotateX(0deg) rotateY(0deg) scale(1)';
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      aria-label="Gazihan İzci — Home"
      className="metal-sweep group relative flex items-center gap-3.5 border border-[#363B43]/80 bg-[#08090A]/92 px-3 py-2 backdrop-blur-md transition-colors duration-300 hover:border-[#FF641F]/75"
    >
      {/* Continuously Animated Layered 3D Geometric GI Emblem */}
      <div
        ref={emblemRef}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative flex h-10 w-10 items-center justify-center transition-transform duration-200 ease-out will-change-transform sm:h-11 sm:w-11"
      >
        {/* Continuous 3D Gyroscopic Perspective Motion Layer */}
        <motion.div
          animate={
            reduced
              ? undefined
              : {
                  rotateY: [-14, 14, -14],
                  rotateX: [8, -8, 8],
                }
          }
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformStyle: 'preserve-3d' }}
          className="relative flex h-full w-full items-center justify-center border border-[#363B43] bg-gradient-to-br from-[#181B20] via-[#0B0D10] to-[#141619] shadow-[inset_0_1px_0_rgba(241,241,239,0.14)]"
        >
          {/* Rotating Outer Parametric Calibration Arc */}
          <motion.svg
            viewBox="0 0 44 44"
            className="pointer-events-none absolute inset-0 h-full w-full"
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
          >
            <circle
              cx="22"
              cy="22"
              r="18"
              fill="none"
              stroke="#686D73"
              strokeWidth="0.8"
              strokeDasharray="10 8 4 8"
              strokeOpacity="0.65"
            />
            <path
              d="M22 4 A18 18 0 0 1 38 14"
              fill="none"
              stroke="#FF641F"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </motion.svg>

          {/* Mid 3D Metallic Faceted GI Monogram Plane */}
          <svg
            viewBox="0 0 44 44"
            className="relative h-8 w-8 sm:h-9 sm:w-9"
            style={{ transform: 'translateZ(6px)' }}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="giChromeGrad" x1="6" y1="8" x2="36" y2="36" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F1F1EF" />
                <stop offset="55%" stopColor="#B8BDC3" />
                <stop offset="100%" stopColor="#777F89" />
              </linearGradient>
            </defs>

            {/* Chamfered inner metallic plate frame */}
            <polygon
              points="11,5 33,5 39,11 39,33 33,39 11,39 5,33 5,11"
              fill="none"
              stroke="#25292D"
              strokeWidth="1.1"
            />

            {/* Architectural G */}
            <path
              d="M25 13 H14.5 L10 17.5 V26.5 L14.5 31 H25 V22.5 H19"
              fill="none"
              stroke="url(#giChromeGrad)"
              strokeWidth="2.4"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />

            {/* Architectural I Pillar */}
            <path
              d="M32 18 V31"
              fill="none"
              stroke="url(#giChromeGrad)"
              strokeWidth="2.4"
              strokeLinecap="square"
            />

            {/* Continuous Traveling Electric Orange Energy Trace */}
            <motion.path
              d="M11 34 H33 L38 29"
              fill="none"
              stroke="#FF641F"
              strokeWidth="1.4"
              strokeDasharray="14 26"
              animate={reduced ? undefined : { strokeDashoffset: [40, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
            />

            {/* Pulsing Orange Diamond Node on top of I */}
            <motion.polygon
              points="32,9.5 35,12.5 32,15.5 29,12.5"
              fill="#FF641F"
              animate={reduced ? undefined : { scale: [1, 1.25, 1], opacity: [0.85, 1, 0.85] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '32px 12.5px' }}
            />
          </svg>
        </motion.div>
      </div>

      {/* Integrated Architectural Typography */}
      <div className="hidden flex-col text-left sm:flex">
        <div className="flex items-center gap-2">
          <span className="font-display text-xs font-bold tracking-[0.2em] text-[#F1F1EF] transition-colors group-hover:text-white">
            GAZİHAN İZCİ
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[#FF641F] opacity-80 transition-opacity group-hover:opacity-100"
          />
        </div>
        <span className="mt-0.5 font-mono text-[10px] tracking-[0.18em] text-[#B8BDC3] uppercase transition-colors group-hover:text-[#FF641F]">
          {t('hero.badge')}
        </span>
      </div>
    </button>
  );
}
