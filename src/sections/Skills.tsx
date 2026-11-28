import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SectionHeading from '../components/ui/SectionHeading';
import { skillCategories } from '../data/skills';
import { useReducedMotion } from '../hooks/useReducedMotion';

const categoryColors: Record<string, string> = {
  backend: 'electric-cyan',
  frontend: 'neon-violet',
  mobile: 'electric-cyan',
  languages: 'neon-violet',
  database: 'electric-cyan',
  tools: 'neon-violet',
  cybersecurity: 'electric-cyan',
  research: 'neon-violet',
};

export default function Skills() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();

  return (
    <section id="skills" className="relative py-16 sm:py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading tag={t('skills.sectionTag')} title={t('skills.title')} />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {skillCategories.map((cat, ci) => {
            const color = categoryColors[cat.key] || 'electric-cyan';
            const isCyan = color === 'electric-cyan';

            return (
              <motion.div
                key={cat.key}
                initial={reduced ? {} : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: ci * 0.08 }}
                className={`group border p-6 transition-all hover:bg-white/[0.02] ${
                  isCyan ? 'border-electric-cyan/10 hover:border-electric-cyan/25' : 'border-neon-violet/10 hover:border-neon-violet/25'
                }`}
              >
                <h3
                  className={`mb-5 font-heading text-sm font-semibold tracking-wide ${
                    isCyan ? 'text-electric-cyan' : 'text-neon-violet'
                  }`}
                >
                  {t(cat.titleKey)}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <motion.span
                      key={skill.name}
                      whileHover={reduced ? {} : { scale: 1.05, y: -2 }}
                      className={`cursor-default border px-3 py-1.5 font-mono text-xs transition-colors ${
                        isCyan
                          ? 'border-electric-cyan/10 text-muted-gray hover:border-electric-cyan/30 hover:bg-electric-cyan/5 hover:text-electric-cyan'
                          : 'border-neon-violet/10 text-muted-gray hover:border-neon-violet/30 hover:bg-neon-violet/5 hover:text-neon-violet'
                      }`}
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

