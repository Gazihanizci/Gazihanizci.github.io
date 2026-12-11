import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Server, Globe, Smartphone, Shield, Brain, Lightbulb } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import TiltCard from '../components/ui/TiltCard';
import { useReducedMotion } from '../hooks/useReducedMotion';

const highlights = [
  { key: 'backend', icon: Server, color: 'electric-cyan' },
  { key: 'fullstack', icon: Globe, color: 'neon-violet' },
  { key: 'mobile', icon: Smartphone, color: 'electric-cyan' },
  { key: 'security', icon: Shield, color: 'neon-violet' },
  { key: 'ml', icon: Brain, color: 'electric-cyan' },
  { key: 'research', icon: Lightbulb, color: 'neon-violet' },
];

export default function About() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();

  return (
    <section id="about" className="relative py-16 sm:py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading tag={t('about.sectionTag')} title={t('about.title')} />

        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
          <motion.div
            initial={reduced ? {} : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="space-y-5 sm:space-y-6"
          >
            <div className="group relative mx-auto mb-8 w-full max-w-md lg:mx-0 lg:mb-10">
              {/* Outer ambient glow */}
              <div className="pointer-events-none absolute -inset-1 rounded-xl bg-gradient-to-r from-electric-cyan/40 via-neon-violet/40 to-electric-cyan/40 opacity-50 blur-md transition-opacity duration-500 group-hover:opacity-90" />

              {/* Gradient border frame */}
              <div className="relative rounded-xl bg-gradient-to-br from-electric-cyan/60 via-white/10 to-neon-violet/60 p-[1.5px]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[11px] bg-deep-navy">
                  <img
                    src="/images/profile.jpg"
                    alt="Gazihan İzci"
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Subtle gradient & HUD corners */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div className="pointer-events-none absolute left-3 top-3 h-4 w-4 border-l-2 border-t-2 border-electric-cyan" />
                  <div className="pointer-events-none absolute right-3 top-3 h-4 w-4 border-r-2 border-t-2 border-neon-violet" />

                  <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between">
                    <span className="font-mono text-xs font-bold tracking-widest text-white drop-shadow">
                      GAZİHAN İZCİ
                    </span>
                    <span className="rounded-md border border-electric-cyan/40 bg-void-black/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-electric-cyan backdrop-blur-md">
                      {t('about.roleBadge')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <p className="text-lg font-medium leading-relaxed text-soft-white/90">{t('about.p1')}</p>
            <p className="text-base leading-relaxed text-muted-gray md:text-lg">{t('about.p2')}</p>
            <p className="text-base leading-relaxed text-muted-gray md:text-lg">{t('about.p3')}</p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((h, i) => {
              const Icon = h.icon;
              const isCyan = h.color === 'electric-cyan';
              return (
                <motion.div
                  key={h.key}
                  initial={reduced ? {} : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <TiltCard
                    cursorMode="hover"
                    maxTilt={5}
                    className={`group h-full rounded-lg border p-5 backdrop-blur-sm transition-colors hover:bg-white/[0.02] ${
                      isCyan ? 'border-electric-cyan/10 hover:border-electric-cyan/25' : 'border-neon-violet/10 hover:border-neon-violet/25'
                    }`}
                  >
                    <Icon
                      size={20}
                      className={`mb-3 transition-transform group-hover:scale-110 ${
                        isCyan ? 'text-electric-cyan' : 'text-neon-violet'
                      }`}
                    />
                    <h3 className="mb-1 font-heading text-sm font-semibold text-soft-white">
                      {t(`about.highlights.${h.key}`)}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-gray">
                      {t(`about.highlights.${h.key}Desc`)}
                    </p>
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

