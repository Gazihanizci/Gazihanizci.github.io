import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Server, Globe, Smartphone, Shield, Brain, Award } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import WordReveal from '../components/ui/WordReveal';
import TiltCard from '../components/ui/TiltCard';
import { useReducedMotion } from '../hooks/useReducedMotion';

type HighlightKey = 'backend' | 'fullstack' | 'mobile' | 'security' | 'ml' | 'research';

const highlights: {
  key: HighlightKey;
  icon: typeof Server;
  enterRotateX: number;
  enterRotateY: number;
  enterX: number;
}[] = [
  { key: 'backend', icon: Server, enterRotateX: 14, enterRotateY: -12, enterX: -28 },
  { key: 'fullstack', icon: Globe, enterRotateX: -12, enterRotateY: 14, enterX: 28 },
  { key: 'mobile', icon: Smartphone, enterRotateX: 16, enterRotateY: 8, enterX: -20 },
  { key: 'security', icon: Shield, enterRotateX: -14, enterRotateY: -14, enterX: 24 },
  { key: 'ml', icon: Brain, enterRotateX: 12, enterRotateY: -16, enterX: -24 },
  { key: 'research', icon: Award, enterRotateX: -16, enterRotateY: 10, enterX: 22 },
];

function AnimatedHighlightIcon({
  kind,
  Icon,
  reduced,
}: {
  kind: HighlightKey;
  Icon: typeof Server;
  reduced: boolean;
}) {
  if (reduced) {
    return <Icon size={18} className="text-[#B8BDC3] transition-colors group-hover:text-[#FF641F]" />;
  }

  switch (kind) {
    case 'backend':
      return (
        <div className="relative flex items-center gap-2">
          <motion.div
            animate={{ y: [0, -2.5, 0] }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            className="text-[#B8BDC3] transition-colors group-hover:text-[#FF641F]"
          >
            <Icon size={18} />
          </motion.div>
          <span className="h-1.5 w-1.5 animate-pulse bg-[#FF641F]" aria-hidden="true" />
        </div>
      );
    case 'fullstack':
      return (
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          className="text-[#B8BDC3] transition-colors group-hover:text-[#FF641F]"
        >
          <Icon size={18} />
        </motion.div>
      );
    case 'mobile':
      return (
        <motion.div
          animate={{ rotateZ: [-5, 5, -5] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="text-[#B8BDC3] transition-colors group-hover:text-[#FF641F]"
        >
          <Icon size={18} />
        </motion.div>
      );
    case 'security':
      return (
        <div className="relative flex items-center justify-center">
          <motion.span
            animate={{ scale: [0.9, 1.45, 0.9], opacity: [0.45, 0, 0.45] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
            className="absolute h-6 w-6 rounded-full border border-[#FF641F]"
            aria-hidden="true"
          />
          <Icon size={18} className="relative text-[#B8BDC3] transition-colors group-hover:text-[#FF641F]" />
        </div>
      );
    case 'ml':
      return (
        <motion.div
          animate={{ scale: [1, 1.14, 1], filter: ['brightness(1)', 'brightness(1.3)', 'brightness(1)'] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          className="text-[#B8BDC3] transition-colors group-hover:text-[#FF641F]"
        >
          <Icon size={18} />
        </motion.div>
      );
    case 'research':
      return (
        <motion.div
          animate={{ rotateY: [0, 20, 0, -20, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformStyle: 'preserve-3d' }}
          className="text-[#B8BDC3] transition-colors group-hover:text-[#FF641F]"
        >
          <Icon size={18} />
        </motion.div>
      );
  }
}

export default function About() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [28, -28]);
  const imageRotateY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [6, -6]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative overflow-hidden border-t border-[#25292D]/80 bg-transparent py-20 sm:py-28 lg:py-36"
    >
      <div className="section-container relative z-10">
        <SectionHeader
          number="02"
          tag={t('about.sectionTag')}
          title={t('about.title')}
          subtitle={t('about.subtitle')}
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Spatial Portrait Frame & Editorial Statement */}
          <div className="lg:col-span-5" style={{ perspective: '1200px' }}>
            <motion.div
              style={{ y: imageY, rotateY: imageRotateY, transformStyle: 'preserve-3d' }}
              className="relative mx-auto max-w-md lg:mx-0"
            >
              {/* Architectural Registration Marks */}
              <div className="mb-2 flex items-center justify-between font-mono text-[11px] tracking-[0.16em] text-[#C6CBD1]">
                <span>{t('hero.badge')}</span>
                <span className="text-[#FF641F]">KASTAMONU</span>
              </div>

              <div className="group relative border border-[#25292D] bg-[#141619] p-2">
                <div className="relative aspect-[4/3] overflow-hidden bg-[#050505]">
                  <img
                    src="./images/profile.jpg"
                    alt="Gazihan İzci"
                    className="h-full w-full object-cover object-center grayscale-[18%] contrast-[1.06] transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050505]/85 via-transparent to-transparent" />
                  <div className="pointer-events-none absolute left-3 top-3 h-3 w-3 border-l border-t border-[#FF641F]" />
                  <div className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-[#B8BDC3]" />
                  <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between">
                    <span className="font-mono text-xs font-medium tracking-[0.18em] text-[#F1F1EF]">
                      GAZİHAN İZCİ
                    </span>
                    <span className="border border-[#25292D] bg-[#08090A]/90 px-2.5 py-0.5 font-mono text-[10px] text-[#FF641F]">
                      {t('about.roleBadge')}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="mt-8 border-l border-[#FF641F]/60 pl-5">
              <WordReveal
                text={t('about.p1')}
                className="font-editorial text-lg font-normal leading-relaxed text-[#F1F1EF] sm:text-xl"
              />
            </div>
          </div>

          {/* Right: Biography & Architectural Pillars with Per-Card 3D Character */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-7">
            <motion.div
              initial={reduced ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6 }}
              className="metal-panel max-w-[65ch] space-y-5 p-6 font-body text-base leading-relaxed text-[#D8DDE3]"
            >
              <p>{t('about.p2')}</p>
              <p>{t('about.p3')}</p>
            </motion.div>

            <div className="grid gap-4 sm:grid-cols-2" style={{ perspective: '1400px' }}>
              {highlights.map((h, i) => {
                const Icon = h.icon;
                return (
                  <motion.div
                    key={h.key}
                    initial={
                      reduced
                        ? {}
                        : {
                            opacity: 0,
                            x: h.enterX,
                            rotateX: h.enterRotateX,
                            rotateY: h.enterRotateY,
                            scale: 0.92,
                          }
                    }
                    whileInView={{ opacity: 1, x: 0, rotateX: 0, rotateY: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{
                      duration: 0.58,
                      delay: i * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{ transformStyle: 'preserve-3d' }}
                    className="flex"
                  >
                    <TiltCard cursorMode="hover" maxTilt={7} scrollDepth={false}>
                      <div className="metal-panel metal-sweep group flex h-full w-full flex-col justify-between p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#FF641F]/60 hover:shadow-[0_18px_40px_-14px_rgba(255,100,31,0.2)]">
                        <div>
                          <div className="mb-3 flex items-center justify-between">
                            <AnimatedHighlightIcon kind={h.key} Icon={Icon} reduced={reduced} />
                            <span className="font-mono text-[10px] text-[#686D73]">0{i + 1}</span>
                          </div>
                          <h3 className="font-editorial text-sm font-semibold text-[#F1F1EF]">
                            {t(`about.highlights.${h.key}`)}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-[#C6CBD1]">
                            {t(`about.highlights.${h.key}Desc`)}
                          </p>
                        </div>
                      </div>
                    </TiltCard>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
