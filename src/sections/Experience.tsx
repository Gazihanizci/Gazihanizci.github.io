import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { GraduationCap, Briefcase } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import { useReducedMotion } from '../hooks/useReducedMotion';

const timelineItems = [
  { key: 'university', type: 'education' },
  { key: 'sanko', type: 'work' },
  { key: 'sibervatan', type: 'work' },
  { key: 'zayotem', type: 'work' },
  { key: 'btk', type: 'work' },
];

export default function Experience() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();

  return (
    <section id="experience" className="relative py-16 sm:py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading tag={t('experience.sectionTag')} title={t('experience.title')} />

        <div className="relative mx-auto max-w-3xl">
          <div className="absolute bottom-0 left-3.5 top-0 w-px bg-gradient-to-b from-electric-cyan/20 via-neon-violet/20 to-transparent sm:left-6 md:left-1/2 md:-translate-x-px" />

          {timelineItems.map((item, i) => {
            const isEdu = item.type === 'education';
            const isLeft = i % 2 === 0;

            return (
              <motion.div
                key={item.key}
                initial={reduced ? {} : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className={`relative mb-8 pl-11 sm:mb-12 sm:pl-16 md:w-1/2 md:pl-0 ${
                  isLeft ? 'md:pr-12' : 'md:ml-auto md:pl-12'
                }`}
              >
                <div
                  className={`absolute left-1.5 top-2 flex h-5 w-5 items-center justify-center sm:left-4 md:left-auto ${
                    isLeft ? 'md:-right-2.5' : 'md:-left-2.5'
                  }`}
                >
                  <div
                    className={`h-3 w-3 border-2 ${
                      isEdu ? 'border-neon-violet bg-neon-violet/20' : 'border-electric-cyan bg-electric-cyan/20'
                    }`}
                  />
                </div>

                <div
                  className={`border p-6 transition-all hover:bg-white/[0.02] ${
                    isEdu
                      ? 'border-neon-violet/10 hover:border-neon-violet/25'
                      : 'border-electric-cyan/10 hover:border-electric-cyan/25'
                  }`}
                >
                  <div className="mb-3 flex items-center gap-2">
                    {isEdu ? (
                      <GraduationCap size={14} className="text-neon-violet" />
                    ) : (
                      <Briefcase size={14} className="text-electric-cyan" />
                    )}
                    <span
                      className={`font-mono text-[10px] tracking-wider ${
                        isEdu ? 'text-neon-violet' : 'text-electric-cyan'
                      }`}
                    >
                      {t(`experience.items.${item.key}.period`)}
                    </span>
                  </div>

                  <h3 className="mb-1 font-heading text-base font-semibold text-soft-white">
                    {t(`experience.items.${item.key}.title`)}
                  </h3>
                  <p className="mb-2 text-sm text-muted-gray">
                    {t(`experience.items.${item.key}.org`)}
                  </p>

                  {t(`experience.items.${item.key}.department`, '') && (
                    <p className="mb-2 text-xs text-muted-gray/70">
                      {t(`experience.items.${item.key}.department`)}
                    </p>
                  )}

                  {t(`experience.items.${item.key}.description`, '') && (
                    <p className="text-xs text-muted-gray/70">
                      {t(`experience.items.${item.key}.description`)}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

