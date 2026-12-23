import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useScroll } from 'framer-motion';
import SectionHeader from '../components/ui/SectionHeader';
import TiltCard from '../components/ui/TiltCard';
import { useReducedMotion } from '../hooks/useReducedMotion';

const entries = [
  { key: 'university', shortYear: '2022–26', kindKey: 'experience.education' },
  { key: 'sanko', shortYear: '2024', kindKey: 'experience.work' },
  { key: 'sibervatan', shortYear: '2025', kindKey: 'experience.security' },
  { key: 'zayotem', shortYear: 'ZAYOTEM', kindKey: 'experience.security' },
  { key: 'btk', shortYear: '2026', kindKey: 'experience.work' },
];

export default function Experience() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement>(null);
  const [activeKey, setActiveKey] = useState<string>('btk');

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  });

  return (
    <section
      id="experience"
      className="relative overflow-hidden border-t border-[#25292D]/80 bg-transparent py-20 sm:py-28 lg:py-36"
    >
      <div className="section-container relative z-10">
        <SectionHeader
          number="05"
          tag={t('experience.sectionTag')}
          title={t('experience.title')}
          subtitle={t('experience.subtitle')}
        />

        <div
          ref={timelineRef}
          style={{ perspective: '1600px' }}
          className="relative mx-auto max-w-5xl pl-7 sm:pl-12"
        >
          {/* Metallic Vertical Spine + Illuminated Orange Energy Beam */}
          <div className="absolute bottom-0 left-1 top-0 w-px bg-[#25292D]" />
          <motion.div
            style={reduced ? undefined : { scaleY: scrollYProgress }}
            className="absolute bottom-0 left-1 top-0 w-[2px] origin-top bg-gradient-to-b from-[#FF641F] via-[#F1F1EF] to-[#C84412] shadow-[0_0_14px_rgba(255,100,31,0.55)]"
          />

          <div className="space-y-10" style={{ transformStyle: 'preserve-3d' }}>
            {entries.map((entry, i) => {
              const isActive = activeKey === entry.key;
              const sideOffset = i % 2 === 0 ? -1 : 1;

              return (
                <motion.div
                  key={entry.key}
                  initial={
                    reduced
                      ? {}
                      : {
                          opacity: 0,
                          x: sideOffset * 42,
                          y: 24,
                          rotateY: sideOffset * 14,
                          rotateX: 8,
                          scale: 0.92,
                        }
                  }
                  whileInView={{
                    opacity: 1,
                    x: 0,
                    y: 0,
                    rotateY: 0,
                    rotateX: 0,
                    scale: 1,
                  }}
                  onViewportEnter={() => setActiveKey(entry.key)}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.62, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformStyle: 'preserve-3d' }}
                  className="relative"
                >
                  {/* 3D Energy Node Connector on the Spine */}
                  <span
                    className={`absolute -left-[31px] top-9 flex h-3.5 w-3.5 items-center justify-center border transition-all duration-300 sm:-left-[51px] ${
                      isActive
                        ? 'scale-125 border-[#FF641F] bg-[#FF641F] shadow-[0_0_16px_rgba(255,100,31,0.75)]'
                        : 'border-[#FF641F] bg-[#050505]'
                    }`}
                    aria-hidden="true"
                  >
                    <span className="h-1 w-1 bg-[#050505]" />
                  </span>

                  {/* Horizontal Beam Connecting Spine to Record */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -left-[17px] top-[42px] h-px w-4 bg-gradient-to-r from-[#FF641F] to-transparent sm:-left-[37px] sm:w-9"
                  />

                  <TiltCard cursorMode="hover" maxTilt={4} scrollDepth={false}>
                    <div
                      onMouseEnter={() => setActiveKey(entry.key)}
                      className={`metal-panel metal-sweep group grid w-full gap-4 p-6 transition-all duration-300 sm:grid-cols-12 sm:items-center sm:p-8 ${
                        isActive
                          ? 'border-[#FF641F]/65 shadow-[0_22px_54px_-18px_rgba(255,100,31,0.22)]'
                          : 'hover:border-[#FF641F]/50'
                      }`}
                    >
                      {/* Oversized Spatial Year / Period Typography */}
                      <div className="sm:col-span-4">
                        <div className="font-mono text-xs tracking-[0.18em] text-[#FF641F] uppercase">
                          {t(entry.kindKey)} · {t(`experience.items.${entry.key}.period`)}
                        </div>
                        <div
                          className={`mt-1 font-display text-3xl font-bold tracking-tight transition-colors duration-300 sm:text-5xl ${
                            isActive
                              ? 'text-[#B8BDC3]'
                              : 'text-[#25292D] group-hover:text-[#686D73]'
                          }`}
                        >
                          {entry.shortYear}
                        </div>
                      </div>

                      {/* Role & Organization Record */}
                      <div className="sm:col-span-8">
                        <h3 className="font-display text-xl font-semibold text-[#F1F1EF] sm:text-2xl">
                          {t(`experience.items.${entry.key}.title`)}
                        </h3>
                        <div className="mt-1 font-mono text-xs tracking-[0.12em] text-[#B8BDC3]">
                          {t(`experience.items.${entry.key}.org`)}
                        </div>

                        {t(`experience.items.${entry.key}.department`, '') && (
                          <div className="mt-1 font-mono text-[11px] text-[#FF641F]">
                            {t(`experience.items.${entry.key}.department`)}
                          </div>
                        )}

                        {t(`experience.items.${entry.key}.description`, '') && (
                          <p className="mt-3 max-w-[62ch] font-body text-sm leading-relaxed text-[#D4D9DF]">
                            {t(`experience.items.${entry.key}.description`)}
                          </p>
                        )}
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
