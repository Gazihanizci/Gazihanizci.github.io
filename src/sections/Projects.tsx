import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, X, ChevronRight, Tag } from 'lucide-react';
import { GithubIcon } from '../components/ui/BrandIcons';
import SectionHeading from '../components/ui/SectionHeading';
import { projects, Project } from '../data/projects';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Projects() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative py-16 sm:py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading tag={t('projects.sectionTag')} title={t('projects.title')} />

        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={reduced ? {} : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={reduced ? {} : { y: -6 }}
              className="group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-deep-navy/50 transition-all duration-300 hover:border-electric-cyan/40 hover:bg-deep-navy/80 hover:shadow-[0_12px_40px_-10px_rgba(0,229,255,0.22)]"
            >
              <div className="relative h-52 overflow-hidden border-b border-white/10 bg-[#080B14]">
                <img
                  src={project.image}
                  alt={t(project.titleKey)}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-110"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080B14]/90 via-transparent to-transparent" />
                <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5 rounded-md border border-electric-cyan/30 bg-[#080B14]/80 px-2.5 py-1 backdrop-blur-md">
                  <Tag size={10} className="text-electric-cyan" />
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-electric-cyan">
                    {t(project.categoryKey)}
                  </span>
                </div>
                <div className="pointer-events-none absolute right-3 top-3 h-3 w-3 border-r border-t border-electric-cyan/50 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              </div>

              <div className="flex flex-1 flex-col p-6">

                <h3 className="mb-3 font-heading text-lg font-semibold text-soft-white">
                  {t(project.titleKey)}
                </h3>

                <p className="mb-4 flex-1 text-sm leading-relaxed text-muted-gray">
                  {t(project.descriptionKey)}
                </p>

                {project.noteKey && (
                  <div className="mb-4 inline-flex self-start border border-neon-violet/20 bg-neon-violet/5 px-2 py-0.5 font-mono text-[10px] text-neon-violet">
                    {t(project.noteKey)}
                  </div>
                )}

                <div className="mb-5 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-white/5 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-muted-gray"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => setSelected(project)}
                    className="flex items-center gap-1 font-mono text-xs text-electric-cyan transition-colors hover:text-soft-white"
                  >
                    {t('projects.viewDetails')}
                    <ChevronRight size={12} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-void-black/90 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[85dvh] w-full max-w-2xl overflow-y-auto rounded-xl border border-white/10 bg-deep-navy p-5 sm:p-8"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute right-3 top-3 z-10 rounded-lg border border-white/10 bg-void-black/70 p-2 text-muted-gray backdrop-blur-sm transition-colors hover:text-soft-white sm:right-4 sm:top-4"
              >
                <X size={20} />
              </button>

              <div className="mb-5 aspect-video w-full overflow-hidden rounded-lg border border-white/10 sm:mb-6">
                <img
                  src={selected.image}
                  alt={t(selected.titleKey)}
                  className="h-full w-full object-cover object-center"
                />
              </div>

              <div className="mb-2 flex items-center gap-2">
                <Tag size={12} className="text-electric-cyan" />
                <span className="font-mono text-[10px] tracking-wider text-electric-cyan">
                  {t(selected.categoryKey)}
                </span>
              </div>

              <h2 className="mb-4 font-heading text-2xl font-bold text-soft-white sm:text-3xl">
                {t(selected.titleKey)}
              </h2>

              {selected.noteKey && (
                <div className="mb-4 inline-flex border border-neon-violet/20 bg-neon-violet/5 px-3 py-1 font-mono text-xs text-neon-violet">
                  {t(selected.noteKey)}
                </div>
              )}

              <div className="mb-6">
                <h3 className="mb-2 font-heading text-sm font-semibold text-electric-cyan">{t('projects.overview')}</h3>
                <p className="text-sm leading-relaxed text-muted-gray">{t(selected.descriptionKey)}</p>
              </div>

              <div className="mb-6">
                <h3 className="mb-3 font-heading text-sm font-semibold text-electric-cyan">{t('projects.features')}</h3>
                <ul className="space-y-2">
                  {(t(selected.featuresKey, { returnObjects: true }) as string[]).map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-muted-gray">
                      <ChevronRight size={14} className="mt-0.5 shrink-0 text-electric-cyan/50" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mb-6">
                <h3 className="mb-3 font-heading text-sm font-semibold text-electric-cyan">{t('projects.technologies')}</h3>
                <div className="flex flex-wrap gap-2">
                  {selected.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="border border-electric-cyan/10 bg-electric-cyan/5 px-3 py-1 font-mono text-xs text-electric-cyan"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-3 border-t border-white/5 pt-5 sm:flex-row sm:gap-4 sm:pt-6">
                <span className="flex items-center gap-2 font-mono text-xs text-muted-gray">
                  <GithubIcon size={14} />
                  {t('projects.githubRepo')}: {t('projects.comingSoon')}
                </span>
                <span className="flex items-center gap-2 font-mono text-xs text-muted-gray">
                  <ExternalLink size={14} />
                  {t('projects.liveDemo')}: {t('projects.comingSoon')}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

