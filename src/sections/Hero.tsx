import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/ui/BrandIcons';
import MagneticButton from '../components/ui/MagneticButton';
import CharReveal from '../components/ui/CharReveal';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { scrollState } from '../components/3d/scrollState';

export default function Hero() {
  const { t, i18n } = useTranslation();
  const reduced = useReducedMotion();
  const [heroReady, setHeroReady] = useState<boolean>(() => reduced || scrollState.introDone);
  const isTr = i18n.language === 'tr';
  const cvPath = isTr ? './cv/gazihan-izci-cv-tr.pdf' : './cv/gazihan-izci-cv-en.pdf';
  const cvDownloadName = isTr ? 'Gazihan_Izci_CV_TR.pdf' : 'Gazihan_Izci_CV_EN.pdf';

  useEffect(() => {
    if (reduced || scrollState.introDone) {
      setHeroReady(true);
      return;
    }
    const onHandoff = () => setHeroReady(true);
    window.addEventListener('portfolio-intro-handoff', onHandoff, { once: true });
    const fallbackTimer = window.setTimeout(() => setHeroReady(true), 4600);
    return () => {
      window.removeEventListener('portfolio-intro-handoff', onHandoff);
      window.clearTimeout(fallbackTimer);
    };
  }, [reduced]);

  const reveal = (delay: number) =>
    reduced
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: heroReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section
      id="hero"
      className="relative flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-transparent pt-24 pb-10 sm:pt-28 sm:pb-12"
    >
      {/* Left Protective Gradient Scrim for Razor-Sharp Typography over Bright 3D Chrome */}
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-full bg-gradient-to-r from-[#050505]/92 via-[#050505]/65 to-transparent lg:w-3/4"
        aria-hidden="true"
      />
      {/* Subtle Computational Construction Grid */}
      <div className="computational-grid pointer-events-none absolute inset-0 z-[1] opacity-40" aria-hidden="true" />

      {/* Top Construction Coordinate Bar */}
      <div className="section-container relative z-10 flex w-full items-center justify-between border-b border-[#25292D] pb-4">
        <div className="flex items-center gap-2.5">
          <span className="h-1.5 w-1.5 bg-[#FF641F]" />
          <span className="font-mono text-[11px] tracking-[0.2em] text-[#DDE2E7] uppercase">
            {t('hero.eyebrow')}
          </span>
        </div>
        <span className="hidden font-mono text-[11px] tracking-[0.18em] text-[#9BA2AA] uppercase sm:inline">
          {t('hero.locationLabel')}
        </span>
      </div>

      {/* Main Asymmetric Exhibition Stage */}
      <div className="section-container relative z-10 my-auto py-12 lg:py-16">
        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <motion.div {...reveal(0.1)} className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#FF641F]" />
              <span className="font-mono text-[11px] tracking-[0.2em] text-[#B8BDC3] uppercase">
                {t('hero.title')} · {t('hero.subtitle')}
              </span>
            </motion.div>

            <h1 className="font-display text-[clamp(3.2rem,8.5vw,7.5rem)] font-bold leading-[0.88] tracking-[-0.03em] text-[#F1F1EF]">
              {heroReady ? (
                <>
                  <CharReveal text={t('hero.firstName')} delay={0.08} className="block" />
                  <CharReveal
                    text={t('hero.lastName')}
                    delay={0.28}
                    className="block text-metallic sm:pl-10 lg:pl-16"
                  />
                </>
              ) : (
                <span className="opacity-0 select-none" aria-hidden="true">
                  {t('hero.firstName')}
                </span>
              )}
            </h1>

            <motion.p
              {...reveal(0.45)}
              className="mt-7 max-w-xl font-body text-base leading-relaxed text-[#D8DDE3] sm:text-lg [text-shadow:0_2px_14px_rgba(5,5,5,0.95)]"
            >
              {t('hero.description')}
            </motion.p>

            {/* Primary & Secondary Actions */}
            <motion.div {...reveal(0.58)} className="mt-9 flex flex-wrap items-center gap-3.5">
              <MagneticButton>
                <button
                  onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
                  className="metal-sweep group inline-flex items-center gap-3 border border-[#FF641F] bg-[#FF641F]/10 px-6 py-3.5 font-mono text-xs font-medium tracking-[0.18em] text-[#F1F1EF] uppercase transition-all duration-300 hover:bg-[#FF641F] hover:text-[#050505]"
                >
                  <span className="h-1.5 w-1.5 bg-[#FF641F] transition-colors group-hover:bg-[#050505]" />
                  {t('hero.explore')}
                </button>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={cvPath}
                  download={cvDownloadName}
                  className="metal-sweep inline-flex items-center gap-2.5 border border-[#25292D] bg-[#141619]/90 px-5 py-3.5 font-mono text-xs tracking-[0.16em] text-[#F1F1EF] uppercase transition-colors duration-300 hover:border-[#B8BDC3]"
                >
                  <Download size={14} className="text-[#FF641F]" />
                  {t('hero.downloadCV')}
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="https://github.com/Gazihanizci"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#25292D] bg-[#08090A]/80 px-4 py-3.5 font-mono text-xs tracking-[0.14em] text-[#B8BDC3] uppercase transition-colors duration-300 hover:border-[#B8BDC3] hover:text-[#F1F1EF]"
                >
                  <GithubIcon size={14} />
                  {t('hero.github')}
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href="https://linkedin.com/in/gazihanizci/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#25292D] bg-[#08090A]/80 px-4 py-3.5 font-mono text-xs tracking-[0.14em] text-[#B8BDC3] uppercase transition-colors duration-300 hover:border-[#B8BDC3] hover:text-[#F1F1EF]"
                >
                  <LinkedinIcon size={14} />
                  {t('hero.linkedin')}
                </a>
              </MagneticButton>
            </motion.div>
          </div>

          {/* Right Column: Engineering Disciplines Marker */}
          <motion.div
            {...reveal(0.65)}
            className="hidden lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:justify-end"
          >
            <div className="w-80 border-t border-[#363B43] bg-[#050505]/70 px-4 pt-4 pb-3 text-right font-mono text-[11px] leading-relaxed text-[#C6CBD1] backdrop-blur-sm">
              <div className="text-[#F1F1EF]">{t('hero.focusHeading')}</div>
              <div className="mt-1 text-[#FF641F]">{t('hero.focusSummary')}</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Exhibition Cue */}
      <div className="section-container relative z-10 flex w-full items-center justify-between border-t border-[#25292D] pt-4">
        <button
          onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
          className="group inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.22em] text-[#B8BDC3] uppercase transition-colors hover:text-[#F1F1EF]"
        >
          {t('hero.scrollDown')}
          <ArrowDownRight size={13} className="text-[#FF641F] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
        </button>
        <span className="font-mono text-[10px] tracking-[0.2em] text-[#777F89]">
          41.3767° N · 33.7765° E
        </span>
      </div>
    </section>
  );
}
