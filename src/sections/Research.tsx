import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Shield, Cpu, Binary, Activity, Zap, BrainCircuit, FileCode } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import { useReducedMotion } from '../hooks/useReducedMotion';

const researchAreas = [
  { key: 'quantum', icon: Shield, accent: 'cyan' },
  { key: 'kyber', icon: Cpu, accent: 'violet' },
  { key: 'pqc', icon: Binary, accent: 'cyan' },
  { key: 'sca', icon: Activity, accent: 'violet' },
  { key: 'power', icon: Zap, accent: 'cyan' },
  { key: 'cnn', icon: BrainCircuit, accent: 'violet' },
  { key: 'python', icon: FileCode, accent: 'cyan' },
];

export default function Research() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();

  return (
    <section id="research" className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-electric-cyan/3 blur-[150px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-96 w-96 rounded-full bg-neon-violet/3 blur-[150px]" />

      <div className="section-container relative">
        <SectionHeading tag={t('research.sectionTag')} title={t('research.title')} />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {researchAreas.map((area, i) => {
            const Icon = area.icon;
            const isCyan = area.accent === 'cyan';

            return (
              <motion.div
                key={area.key}
                initial={reduced ? {} : { opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                whileHover={reduced ? {} : { scale: 1.03, y: -4 }}
                className={`group relative cursor-default border p-6 transition-all ${
                  isCyan
                    ? 'border-electric-cyan/10 hover:border-electric-cyan/30 hover:bg-electric-cyan/[0.03]'
                    : 'border-neon-violet/10 hover:border-neon-violet/30 hover:bg-neon-violet/[0.03]'
                }`}
              >
                <Icon
                  size={24}
                  className={`mb-4 transition-transform group-hover:scale-110 ${
                    isCyan ? 'text-electric-cyan' : 'text-neon-violet'
                  }`}
                />
                <h3 className="font-heading text-sm font-semibold text-soft-white">
                  {t(`research.areas.${area.key}`)}
                </h3>

                <div
                  className={`absolute right-0 top-0 h-6 w-6 border-r border-t transition-colors ${
                    isCyan
                      ? 'border-electric-cyan/0 group-hover:border-electric-cyan/30'
                      : 'border-neon-violet/0 group-hover:border-neon-violet/30'
                  }`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

