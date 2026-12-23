import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SectionHeader from '../components/ui/SectionHeader';
import { useReducedMotion } from '../hooks/useReducedMotion';

const researchNodes = [
  { key: 'quantum', shortLabel: 'Q-CRYPTO', x: 18, y: 28 },
  { key: 'kyber', shortLabel: 'KYBER', x: 42, y: 18 },
  { key: 'pqc', shortLabel: 'PQC', x: 68, y: 26 },
  { key: 'sca', shortLabel: 'SCA', x: 30, y: 55 },
  { key: 'power', shortLabel: 'POWER', x: 56, y: 50 },
  { key: 'cnn', shortLabel: '1D-CNN', x: 82, y: 54 },
  { key: 'python', shortLabel: 'PYTHON', x: 36, y: 80 },
  { key: 'tubitak', shortLabel: 'TÜBİTAK', x: 66, y: 78 },
];

const siberVatanTracks = ['pentest', 'malware', 'cti', 'blueteam'];

export default function Research() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const [selectedIdx, setSelectedIdx] = useState(1);

  const selected = researchNodes[selectedIdx];

  return (
    <section
      id="research"
      className="relative overflow-hidden border-t border-[#25292D]/80 bg-transparent py-20 sm:py-28 lg:py-36"
    >
      <div className="section-container relative z-10">
        <SectionHeader
          number="06"
          tag={t('research.sectionTag')}
          title={t('research.title')}
          subtitle={t('research.subtitle')}
        />

        {/* Research Split: Interactive Topic Network + Domain Inspection */}
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="relative overflow-hidden border border-[#25292D] bg-[#050505]/90 p-5 sm:p-8 lg:col-span-7">
            <div className="computational-grid pointer-events-none absolute inset-0 opacity-60" />

            <div className="relative z-10 mb-4 flex items-center justify-between font-mono text-xs tracking-[0.16em] text-[#C6CBD1]">
              <span>{t('research.graphLabel')}</span>
              <span className="text-[#FF641F]">{selected.shortLabel}</span>
            </div>

            <div className="relative h-[300px] w-full sm:h-[360px]">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full" aria-hidden="true">
                {/* Parametric Mathematical Wave Surface Background */}
                {[20, 35, 50, 65, 80].map((yBase, row) => (
                  <path
                    key={yBase}
                    d={`M 0 ${yBase} Q 25 ${yBase - 6 + row * 2}, 50 ${yBase} T 100 ${yBase}`}
                    fill="none"
                    stroke="#25292D"
                    strokeWidth="0.35"
                  />
                ))}

                {/* Network Edges */}
                {researchNodes.map((a, i) =>
                  researchNodes.slice(i + 1).map((b, j) => {
                    if (Math.abs(i - (i + 1 + j)) > 3) return null;
                    const isActive = i === selectedIdx || i + 1 + j === selectedIdx;
                    return (
                      <line
                        key={`${a.key}-${b.key}`}
                        x1={a.x}
                        y1={a.y}
                        x2={b.x}
                        y2={b.y}
                        stroke={isActive ? '#FF641F' : '#363B43'}
                        strokeWidth={isActive ? '0.45' : '0.25'}
                        strokeOpacity={isActive ? 0.9 : 0.6}
                      />
                    );
                  })
                )}

                {/* Animated Data Pulse */}
                {!reduced && (
                  <motion.circle
                    r="0.9"
                    fill="#FF641F"
                    animate={{
                      cx: [selected.x, researchNodes[(selectedIdx + 2) % researchNodes.length].x],
                      cy: [selected.y, researchNodes[(selectedIdx + 2) % researchNodes.length].y],
                    }}
                    transition={{ duration: 1.6, repeat: Infinity, repeatType: 'reverse', ease: 'easeInOut' }}
                  />
                )}
              </svg>

              {/* Interactive Research Nodes */}
              {researchNodes.map((node, i) => {
                const isActive = i === selectedIdx;
                return (
                  <button
                    key={node.key}
                    onClick={() => setSelectedIdx(i)}
                    onMouseEnter={() => setSelectedIdx(i)}
                    style={{ left: `${node.x}%`, top: `${node.y}%` }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
                  >
                    <span
                      className={`block h-3 w-3 rounded-full border transition-all duration-300 ${
                        isActive
                          ? 'scale-125 border-[#FF641F] bg-[#FF641F] shadow-[0_0_16px_#FF641F]'
                          : 'border-[#B8BDC3] bg-[#08090A] group-hover:border-[#FF641F]'
                      }`}
                    />
                    <span
                      className={`mt-1.5 block whitespace-nowrap border px-2 py-0.5 font-mono text-[10px] transition-colors ${
                        isActive
                          ? 'border-[#FF641F] bg-[#08090A] text-[#F1F1EF]'
                          : 'border-[#363B43] bg-[#08090A]/90 text-[#DDE2E7] group-hover:text-[#F1F1EF]'
                      }`}
                    >
                      {node.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Research Topics Index & Active Node Focus */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="metal-panel border-[#FF641F]/60 p-6">
              <div className="font-mono text-xs tracking-[0.18em] text-[#FF641F]">
                {selected.shortLabel} · {t('research.activeFocusLabel')}
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F1F1EF]">
                {t(`research.areas.${selected.key}.title`)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#E2E6EC]">
                {t(`research.areas.${selected.key}.desc`)}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {researchNodes.map((node, i) => {
                const isActive = i === selectedIdx;
                return (
                  <button
                    key={node.key}
                    onClick={() => setSelectedIdx(i)}
                    className={`border p-3 text-left backdrop-blur-md transition-colors ${
                      isActive
                        ? 'border-[#FF641F] bg-[#08090A]/95 text-[#F1F1EF]'
                        : 'border-[#25292D] bg-[#08090A]/85 text-[#DDE2E7] hover:border-[#686D73]'
                    }`}
                  >
                    <div className="font-mono text-[10px] text-[#FF641F]">{node.shortLabel}</div>
                    <div className="mt-1 truncate font-editorial text-xs font-medium">
                      {t(`research.areas.${node.key}.title`)}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Siber Vatan 2025 Security Laboratory Tracks */}
        <div className="mt-10 border border-[#25292D] bg-[#08090A] p-6 sm:p-8">
          <div className="mb-6 flex flex-col justify-between gap-3 border-b border-[#25292D] pb-5 sm:flex-row sm:items-end">
            <div>
              <div className="font-mono text-[10px] tracking-[0.22em] text-[#FF641F] uppercase">
                {t('research.sibervatan.tag')}
              </div>
              <h3 className="mt-1 font-display text-xl font-semibold text-[#F1F1EF] sm:text-2xl">
                {t('research.sibervatan.title')}
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#C6CBD1] sm:text-right">
              {t('research.sibervatan.subtitle')}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siberVatanTracks.map((track, idx) => (
              <div
                key={track}
                className="metal-sweep border border-[#25292D] bg-[#141619]/85 p-5 transition-colors hover:border-[#FF641F]/50"
              >
                <div className="mb-3 font-mono text-xs text-[#FF641F]">0{idx + 1}</div>
                <h4 className="font-editorial text-sm font-semibold text-[#F1F1EF]">
                  {t(`research.sibervatan.tracks.${track}.title`)}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[#D4D9DF]">
                  {t(`research.sibervatan.tracks.${track}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
