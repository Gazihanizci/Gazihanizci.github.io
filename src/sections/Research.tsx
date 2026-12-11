import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import {
  Shield,
  Cpu,
  Binary,
  Activity,
  Zap,
  BrainCircuit,
  FileCode,
  Database,
  GlobeLock,
  Bug,
  Radar,
  ShieldCheck,
} from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import TiltCard from '../components/ui/TiltCard';
import { useReducedMotion } from '../hooks/useReducedMotion';

const researchAreas = [
  { key: 'quantum', icon: Shield, accent: 'cyan' },
  { key: 'kyber', icon: Cpu, accent: 'violet' },
  { key: 'pqc', icon: Binary, accent: 'cyan' },
  { key: 'sca', icon: Activity, accent: 'violet' },
  { key: 'power', icon: Zap, accent: 'cyan' },
  { key: 'cnn', icon: BrainCircuit, accent: 'violet' },
  { key: 'python', icon: FileCode, accent: 'cyan' },
  { key: 'tubitak', icon: Database, accent: 'violet' },
];

const siberVatanTracks = [
  { key: 'pentest', icon: GlobeLock, accent: 'cyan' },
  { key: 'malware', icon: Bug, accent: 'violet' },
  { key: 'cti', icon: Radar, accent: 'cyan' },
  { key: 'blueteam', icon: ShieldCheck, accent: 'violet' },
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
              >
                <TiltCard
                  cursorMode="hover"
                  maxTilt={5}
                  className={`group relative h-full cursor-default rounded-lg border p-6 backdrop-blur-sm transition-colors ${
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
                  <h3 className="mb-1.5 font-heading text-sm font-semibold text-soft-white">
                    {t(`research.areas.${area.key}.title`)}
                  </h3>
                  <p className="text-xs leading-relaxed text-muted-gray">
                    {t(`research.areas.${area.key}.desc`)}
                  </p>

                  <div
                    className={`absolute right-0 top-0 h-6 w-6 border-r border-t transition-colors ${
                      isCyan
                        ? 'border-electric-cyan/0 group-hover:border-electric-cyan/30'
                        : 'border-neon-violet/0 group-hover:border-neon-violet/30'
                    }`}
                  />
                </TiltCard>
              </motion.div>
            );
          })}
        </div>

        {/* Siber Vatan 2025 Applied Security Tracks */}
        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16 border border-electric-cyan/15 bg-deep-navy/40 p-6 sm:p-8"
        >
          <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="font-mono text-[11px] tracking-widest text-electric-cyan uppercase">
                {t('research.sibervatan.tag')}
              </span>
              <h3 className="mt-1 font-heading text-xl font-bold text-soft-white sm:text-2xl">
                {t('research.sibervatan.title')}
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-muted-gray sm:text-right">
              {t('research.sibervatan.subtitle')}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {siberVatanTracks.map((track, i) => {
              const Icon = track.icon;
              const isCyan = track.accent === 'cyan';
              return (
                <motion.div
                  key={track.key}
                  initial={reduced ? {} : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className={`border p-5 transition-all ${
                    isCyan
                      ? 'border-electric-cyan/15 bg-electric-cyan/[0.02] hover:border-electric-cyan/35'
                      : 'border-neon-violet/15 bg-neon-violet/[0.02] hover:border-neon-violet/35'
                  }`}
                >
                  <Icon
                    size={20}
                    className={`mb-3 ${isCyan ? 'text-electric-cyan' : 'text-neon-violet'}`}
                  />
                  <h4 className="mb-1.5 font-heading text-sm font-semibold text-soft-white">
                    {t(`research.sibervatan.tracks.${track.key}.title`)}
                  </h4>
                  <p className="text-xs leading-relaxed text-muted-gray">
                    {t(`research.sibervatan.tracks.${track.key}.desc`)}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
