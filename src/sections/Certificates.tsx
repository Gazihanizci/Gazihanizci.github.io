import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import TiltCard from '../components/ui/TiltCard';
import { useReducedMotion } from '../hooks/useReducedMotion';

const certificates = [
  { key: 'cisco', issuer: 'Cisco', focusArea: 'Networking & Security' },
  { key: 'sibervatan', issuer: 'Siber Vatan', focusArea: '2025 Cybersecurity Bootcamp' },
  { key: 'hackviser', issuer: 'Hackviser', focusArea: 'Practical Security & CAPT' },
  { key: 'hackviser_ccf', issuer: 'Hackviser', focusArea: 'Certified Cybersecurity Foundations' },
];

export default function Certificates() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const [focusedIdx, setFocusedIdx] = useState(0);

  const step = (dir: number) => {
    setFocusedIdx((prev) => (prev + dir + certificates.length) % certificates.length);
  };

  const activeCert = certificates[focusedIdx];

  return (
    <section
      id="certificates"
      className="relative overflow-hidden border-t border-[#25292D]/80 bg-transparent py-20 sm:py-28 lg:py-36"
    >
      <div className="section-container relative z-10">
        <SectionHeader
          number="08"
          tag={t('community.certificates')}
          title={t('community.certificates')}
          subtitle={t('community.certificatesSubtitle')}
        />

        {/* Pure Typographic 3D Metallic Plaques — No Sequence Numbers, No Photos */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4" style={{ perspective: '1400px' }}>
          {certificates.map((cert, idx) => {
            const isFocused = idx === focusedIdx;
            const distance = Math.abs(idx - focusedIdx);
            const curveRotateY = reduced ? 0 : (idx - focusedIdx) * -6;
            const depthScale = reduced ? 1 : isFocused ? 1.03 : Math.max(0.94, 1 - distance * 0.025);

            return (
              <motion.div
                key={cert.key}
                initial={reduced ? {} : { opacity: 0, y: 26, rotateX: 8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                animate={
                  reduced
                    ? undefined
                    : {
                        rotateY: curveRotateY,
                        scale: depthScale,
                        y: isFocused ? -6 : 0,
                      }
                }
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
                className="flex"
              >
                <TiltCard cursorMode="hover" maxTilt={7} scrollDepth={false}>
                  <button
                    type="button"
                    onClick={() => setFocusedIdx(idx)}
                    onMouseEnter={() => setFocusedIdx(idx)}
                    className={`metal-panel metal-sweep group relative flex h-full min-h-[240px] w-full cursor-pointer flex-col justify-between p-6 text-left transition-all duration-300 sm:p-7 ${
                      isFocused
                        ? 'border-[#FF641F] shadow-[0_24px_60px_-15px_rgba(255,100,31,0.28)]'
                        : 'hover:border-[#B8BDC3]/70'
                    }`}
                  >
                    {/* Electric-Orange Top Energy Line on Hover / Focus */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-0 top-0 h-[2px] bg-gradient-to-r from-[#FF641F] via-[#F1F1EF] to-[#C84412] transition-all duration-500 ${
                        isFocused ? 'w-full' : 'w-0 group-hover:w-full'
                      }`}
                    />

                    <div>
                      <div className="mb-7 flex items-center justify-between">
                        <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#FF641F] uppercase">
                          {cert.issuer}
                        </span>
                        <Award
                          size={20}
                          className={isFocused ? 'text-[#FF641F]' : 'text-[#9BA2AA]'}
                        />
                      </div>

                      <h3 className="font-display text-xl font-bold leading-snug text-[#F1F1EF] sm:text-2xl">
                        {t(`community.certs.${cert.key}`)}
                      </h3>
                    </div>

                    <div className="mt-8 border-t border-[#25292D] pt-4">
                      <div className="font-mono text-xs leading-relaxed text-[#D4D9DF]">
                        {cert.focusArea}
                      </div>
                    </div>
                  </button>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Focused Plaque Readout & Prev/Next Transitions (Without Sequence Numbers) */}
        <div className="mt-8 border border-[#363B43] bg-[#08090A]/88 p-6 backdrop-blur-md sm:flex sm:items-center sm:justify-between sm:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCert.key}
              initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? { opacity: 1 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-1"
            >
              <div className="font-mono text-xs tracking-[0.18em] text-[#FF641F] uppercase">
                {activeCert.issuer}
              </div>
              <div className="font-display text-lg font-semibold text-[#F1F1EF] sm:text-xl">
                {t(`community.certs.${activeCert.key}`)}{' '}
                <span className="font-body text-sm font-normal text-[#C6CBD1]">
                  — {activeCert.focusArea}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 flex items-center gap-3 sm:mt-0">
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous certificate"
              className="flex h-10 w-10 items-center justify-center border border-[#363B43] bg-[#141619] text-[#F1F1EF] transition-colors hover:border-[#FF641F]"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next certificate"
              className="flex h-10 w-10 items-center justify-center border border-[#363B43] bg-[#141619] text-[#F1F1EF] transition-colors hover:border-[#FF641F]"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
