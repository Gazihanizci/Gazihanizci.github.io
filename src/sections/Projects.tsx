import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { ArrowUpRight, ChevronRight, X } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import ProjectSchematic from '../components/ui/ProjectSchematic';
import TiltCard from '../components/ui/TiltCard';
import { projects, Project } from '../data/projects';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { lockBackgroundScroll, unlockBackgroundScroll } from '../hooks/scrollControl';

const ProjectDetailVisual = lazy(() => import('../components/3d/ProjectDetailVisual'));
const ProjectCardVisual = lazy(() =>
  import('../components/3d/ProjectDetailVisual').then((m) => ({ default: m.ProjectCardVisual }))
);

export default function Projects() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState<Project | null>(null);
  const modalScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!selected) return;
    lockBackgroundScroll();

    const focusTimer = window.setTimeout(() => {
      modalScrollRef.current?.focus({ preventScroll: true });
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelected(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      unlockBackgroundScroll();
    };
  }, [selected]);

  // Order flagship backend engineering systems first (Workflow Engine & FinTech), keeping all 6 projects
  const orderedProjects = [
    projects.find((p) => p.id === 'workflow')!,
    projects.find((p) => p.id === 'fintech')!,
    ...projects.filter((p) => p.id !== 'workflow' && p.id !== 'fintech'),
  ];

  const featured = orderedProjects.slice(0, 2);
  const secondary = orderedProjects.slice(2);

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-t border-[#25292D]/80 bg-transparent py-20 sm:py-28 lg:py-36"
    >
      <LayoutGroup id="projects-exhibition">
        <div className="section-container relative z-10">
          <SectionHeader
            number="03"
            tag={t('projects.sectionTag')}
            title={t('projects.title')}
            subtitle={t('projects.subtitle')}
          />

          {/* Flagship Projects: Asymmetric 3D Exhibition Stages */}
          <div className="space-y-10" style={{ perspective: '1600px' }}>
            {featured.map((project, idx) => {
              const isSelected = selected?.id === project.id;
              const isDimmed = selected !== null && !isSelected;

              return (
                <motion.div
                  key={project.id}
                  initial={
                    reduced
                      ? {}
                      : {
                          opacity: 0,
                          y: 36,
                          x: idx % 2 === 0 ? -36 : 36,
                          rotateY: idx % 2 === 0 ? -10 : 10,
                          rotateX: 8,
                        }
                  }
                  whileInView={{ opacity: 1, y: 0, x: 0, rotateY: 0, rotateX: 0 }}
                  animate={
                    isDimmed && !reduced
                      ? { scale: 0.94, opacity: 0.3, filter: 'blur(2px)' }
                      : { scale: 1, opacity: 1, filter: 'blur(0px)' }
                  }
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <TiltCard cursorMode="project" maxTilt={5} scrollDepth={false}>
                    <motion.div
                      layoutId={reduced ? undefined : `project-shell-${project.id}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelected(project)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelected(project);
                        }
                      }}
                      className="metal-panel metal-sweep group relative grid w-full cursor-pointer overflow-hidden transition-all duration-300 hover:border-[#FF641F]/70 hover:shadow-[0_24px_60px_-18px_rgba(255,100,31,0.22)] lg:grid-cols-12"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-0 top-0 z-20 h-[2px] w-0 bg-gradient-to-r from-[#FF641F] via-[#F1F1EF] to-[#FF641F] transition-all duration-500 group-hover:w-full"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 right-0 z-20 h-[2px] w-0 bg-gradient-to-l from-[#FF641F] via-[#C84412] to-transparent transition-all duration-500 group-hover:w-full"
                      />

                      <div
                        className={`relative h-64 border-b border-[#25292D] lg:col-span-6 lg:h-auto lg:min-h-[330px] lg:border-b-0 ${
                          idx % 2 === 1 ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                        }`}
                      >
                        <Suspense fallback={<ProjectSchematic projectId={project.id} />}>
                          <ProjectCardVisual projectId={project.id} paused={selected !== null} />
                        </Suspense>
                        <div className="pointer-events-none absolute left-4 top-4 border border-[#363B43] bg-[#050505]/95 px-2.5 py-1 font-mono text-[11px] tracking-[0.18em] text-[#FF641F]">
                          {t('projects.featuredLabel')}
                        </div>
                      </div>

                      <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
                        <div>
                          <div className="mb-3 font-mono text-[11px] tracking-[0.2em] text-[#C6CBD1] uppercase">
                            {t(project.categoryKey)}
                          </div>
                          <h3 className="font-display text-2xl font-bold tracking-tight text-[#F1F1EF] transition-colors group-hover:text-white sm:text-3xl">
                            {t(project.titleKey)}
                          </h3>
                          <p className="mt-4 max-w-[62ch] font-body text-sm leading-relaxed text-[#D4D9DF] sm:text-base">
                            {t(project.descriptionKey)}
                          </p>
                        </div>

                        <div className="mt-8">
                          <div className="mb-5 flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="border border-[#363B43] bg-[#08090A]/90 px-2.5 py-1 font-mono text-xs text-[#DDE2E7] transition-colors group-hover:border-[#FF641F]/40"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>

                          <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.16em] text-[#FF641F] uppercase">
                            {t('projects.viewDetails')}
                            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>

          {/* Secondary Projects: Multi-Axis 3D Entrance Stages */}
          <div className="mt-10 grid gap-8 md:grid-cols-2" style={{ perspective: '1600px' }}>
            {secondary.map((project, idx) => {
              const isSelected = selected?.id === project.id;
              const isDimmed = selected !== null && !isSelected;

              return (
                <motion.div
                  key={project.id}
                  initial={
                    reduced
                      ? {}
                      : {
                          opacity: 0,
                          y: 32,
                          x: idx % 2 === 0 ? -24 : 24,
                          rotateX: 12,
                          rotateY: idx % 2 === 0 ? -8 : 8,
                        }
                  }
                  whileInView={{ opacity: 1, y: 0, x: 0, rotateX: 0, rotateY: 0 }}
                  animate={
                    isDimmed && !reduced
                      ? { scale: 0.94, opacity: 0.3, filter: 'blur(2px)' }
                      : { scale: 1, opacity: 1, filter: 'blur(0px)' }
                  }
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.58, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <TiltCard cursorMode="project" maxTilt={6} scrollDepth={false}>
                    <motion.div
                      layoutId={reduced ? undefined : `project-shell-${project.id}`}
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelected(project)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelected(project);
                        }
                      }}
                      className="metal-panel metal-sweep group relative flex h-full w-full cursor-pointer flex-col overflow-hidden transition-all duration-300 hover:border-[#FF641F]/70 hover:shadow-[0_22px_52px_-16px_rgba(255,100,31,0.2)]"
                    >
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-0 top-0 z-20 h-[2px] w-0 bg-gradient-to-r from-[#FF641F] via-[#F1F1EF] to-[#FF641F] transition-all duration-500 group-hover:w-full"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-0 right-0 z-20 h-[2px] w-0 bg-gradient-to-l from-[#FF641F] via-[#C84412] to-transparent transition-all duration-500 group-hover:w-full"
                      />

                      <div className="relative h-56 border-b border-[#25292D]">
                        <Suspense fallback={<ProjectSchematic projectId={project.id} />}>
                          <ProjectCardVisual projectId={project.id} paused={selected !== null} />
                        </Suspense>
                        {project.noteKey && (
                          <div className="pointer-events-none absolute right-4 top-4 border border-[#FF641F]/60 bg-[#050505]/95 px-2.5 py-0.5 font-mono text-[11px] text-[#FF641F]">
                            {t(project.noteKey)}
                          </div>
                        )}
                      </div>

                      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                        <div>
                          <div className="mb-2 font-mono text-[11px] tracking-[0.18em] text-[#B8BDC3] uppercase">
                            {t(project.categoryKey)}
                          </div>
                          <h3 className="font-display text-xl font-bold text-[#F1F1EF]">
                            {t(project.titleKey)}
                          </h3>
                          <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#D4D9DF]">
                            {t(project.descriptionKey)}
                          </p>
                        </div>

                        <div className="mt-6">
                          <div className="mb-4 flex flex-wrap gap-1.5">
                            {project.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="border border-[#363B43] bg-[#08090A]/90 px-2.5 py-0.5 font-mono text-[11px] text-[#C6CBD1] transition-colors group-hover:border-[#FF641F]/40"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium tracking-[0.16em] text-[#FF641F] uppercase">
                            {t('projects.viewDetails')}
                            <ChevronRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 3D Dimensional Detail Exhibition Stage with Project-Specific 3D WebGL Visual & Independent Scroll */}
        <AnimatePresence>
          {selected && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{ perspective: '1800px' }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/92 p-3 backdrop-blur-md sm:p-6"
              onClick={() => setSelected(null)}
            >
              <motion.div
                layoutId={reduced ? undefined : `project-shell-${selected.id}`}
                initial={
                  reduced
                    ? { opacity: 0 }
                    : { opacity: 0, rotateX: 16, rotateY: -8, scale: 0.88 }
                }
                animate={{ opacity: 1, rotateX: 0, rotateY: 0, scale: 1 }}
                exit={
                  reduced
                    ? { opacity: 0 }
                    : { opacity: 0, rotateX: -12, rotateY: 8, scale: 0.88 }
                }
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                role="dialog"
                aria-modal="true"
                aria-labelledby="project-detail-title"
                className="relative flex max-h-[90dvh] w-full max-w-4xl flex-col overflow-hidden border border-[#FF641F]/60 bg-[#0D0F12] shadow-[0_32px_90px_-20px_rgba(255,100,31,0.3)]"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Fixed Top Architectural Header Bar inside Modal */}
                <div className="flex shrink-0 items-center justify-between border-b border-[#25292D] bg-[#08090A] px-5 py-3.5 sm:px-8">
                  <div className="flex items-center gap-3">
                    <span className="h-2 w-2 bg-[#FF641F]" aria-hidden="true" />
                    <span className="font-mono text-xs tracking-[0.2em] text-[#DDE2E7] uppercase">
                      {t(selected.categoryKey)}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label={t('projects.close')}
                    className="inline-flex items-center gap-1.5 border border-[#363B43] bg-[#141619] px-3 py-1.5 font-mono text-xs tracking-[0.16em] text-[#F1F1EF] uppercase transition-colors hover:border-[#FF641F]"
                  >
                    <span>ESC</span>
                    <X size={14} />
                  </button>
                </div>

                {/* Independent Scrollable Viewport (Isolated from Lenis) */}
                <div
                  ref={modalScrollRef}
                  tabIndex={-1}
                  data-lenis-prevent
                  className="flex-1 overflow-y-auto overscroll-contain p-5 outline-none touch-pan-y sm:p-9"
                >
                  {/* Large Project-Specific Real-Time 3D Architectural Stage */}
                  <div className="relative mb-7 h-72 w-full overflow-hidden border border-[#363B43] bg-[#050505] sm:h-96">
                    <Suspense fallback={<ProjectSchematic projectId={selected.id} />}>
                      <ProjectDetailVisual projectId={selected.id} />
                    </Suspense>
                    <div className="pointer-events-none absolute bottom-3 left-4 border border-[#363B43] bg-[#050505]/92 px-3 py-1 font-mono text-[11px] tracking-[0.16em] text-[#FF641F] uppercase">
                      {t('projects.detailVisualLabel')} · {t(selected.categoryKey)}
                    </div>
                  </div>

                  <h2
                    id="project-detail-title"
                    className="font-display text-2xl font-bold text-[#F1F1EF] sm:text-4xl"
                  >
                    {t(selected.titleKey)}
                  </h2>

                  {selected.noteKey && (
                    <div className="mt-3 inline-block border border-[#FF641F]/60 bg-[#08090A] px-3 py-1 font-mono text-xs text-[#FF641F]">
                      {t(selected.noteKey)}
                    </div>
                  )}

                  <div className="mt-7 border-t border-[#25292D] pt-6">
                    <h3 className="mb-2.5 font-mono text-xs font-medium tracking-[0.18em] text-[#FF641F] uppercase">
                      {t('projects.overview')}
                    </h3>
                    <p className="max-w-[68ch] font-body text-sm leading-relaxed text-[#E2E6EC] sm:text-base">
                      {t(selected.descriptionKey)}
                    </p>
                  </div>

                  <div className="mt-7 border-t border-[#25292D] pt-6">
                    <h3 className="mb-3.5 font-mono text-xs font-medium tracking-[0.18em] text-[#FF641F] uppercase">
                      {t('projects.features')}
                    </h3>
                    <ul className="grid gap-3 sm:grid-cols-2">
                      {(t(selected.featuresKey, { returnObjects: true }) as string[]).map((f, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 border border-[#25292D] bg-[#08090A]/85 p-3.5 text-sm leading-relaxed text-[#E2E6EC]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#FF641F]" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 border-t border-[#25292D] pt-6">
                    <h3 className="mb-3.5 font-mono text-xs font-medium tracking-[0.18em] text-[#FF641F] uppercase">
                      {t('projects.technologies')}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {selected.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-[#363B43] bg-[#08090A] px-3 py-1.5 font-mono text-xs text-[#F1F1EF]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </LayoutGroup>
    </section>
  );
}
