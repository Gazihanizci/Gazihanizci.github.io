import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import SectionHeader from '../components/ui/SectionHeader';
import TiltCard from '../components/ui/TiltCard';
import { useReducedMotion } from '../hooks/useReducedMotion';

const communityItems = ['gdg', 'cybersec', 'sibervatan', 'zayotem'];
const engineeringTeams = ['andromeda', 'serifebaci'];

export default function Community() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();

  return (
    <section
      id="community"
      className="relative overflow-hidden border-t border-[#25292D]/80 bg-transparent py-20 sm:py-28 lg:py-36"
    >
      <div className="section-container relative z-10">
        <SectionHeader
          number="07"
          tag={t('community.sectionTag')}
          title={t('community.title')}
          subtitle={t('community.subtitle')}
        />

        {/* Monumental Achievement Focal Wall: UDham Award + Engineering Teams */}
        <div className="mb-12 grid gap-6 lg:grid-cols-12" style={{ perspective: '1400px' }}>
          <motion.div
            initial={reduced ? {} : { opacity: 0, y: 24, rotateY: -8 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="flex lg:col-span-5"
          >
            <TiltCard cursorMode="hover" maxTilt={5} scrollDepth={false}>
              <div className="metal-sweep relative flex h-full w-full flex-col justify-between border border-[#FF641F]/60 bg-[#141619]/95 p-8">
                <div>
                  <div className="mb-6 flex items-center justify-between">
                    <span className="border border-[#FF641F] bg-[#FF641F]/10 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-[#FF641F] uppercase">
                      {t('community.udham.badge')}
                    </span>
                    <Trophy size={20} className="text-[#FF641F]" />
                  </div>
                  <h3 className="font-display text-3xl font-bold leading-tight text-[#F1F1EF] sm:text-4xl">
                    {t('community.udham.title')}
                  </h3>
                  <p className="mt-4 font-body text-sm leading-relaxed text-[#D8DDE3]">
                    {t('community.udham.desc')}
                  </p>
                </div>
                <div className="mt-8 border-t border-[#25292D] pt-4 font-mono text-xs tracking-[0.12em] text-[#C6CBD1]">
                  {t('community.awardFooter')}
                </div>
              </div>
            </TiltCard>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {engineeringTeams.map((team, idx) => (
              <motion.div
                key={team}
                initial={reduced ? {} : { opacity: 0, y: 24, rotateX: 8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="flex"
              >
                <TiltCard cursorMode="hover" maxTilt={5} scrollDepth={false}>
                  <div className="metal-panel metal-sweep flex h-full w-full flex-col justify-between p-7 transition-colors hover:border-[#B8BDC3]/50">
                    <div>
                      <div className="mb-4 font-mono text-[11px] tracking-[0.14em] text-[#C6CBD1]">
                        {t('community.teamBadge')}
                      </div>
                      <h3 className="font-display text-2xl font-semibold text-[#F1F1EF]">
                        {t(`community.teams.${team}.title`)}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#D4D9DF]">
                        {t(`community.teams.${team}.desc`)}
                      </p>
                    </div>
                    <div className="mt-6 h-px w-12 bg-[#FF641F]/60" />
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Spatial Editorial List of Community & Leadership Roles */}
        <div className="border-t border-[#25292D] bg-[#08090A]/80 px-5 backdrop-blur-md sm:px-8">
          {communityItems.map((key, idx) => (
            <motion.div
              key={key}
              initial={reduced ? {} : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group grid items-baseline gap-2 border-b border-[#25292D] py-5 transition-colors hover:border-[#FF641F]/50 sm:grid-cols-12 sm:gap-6 sm:py-6"
            >
              <span className="font-mono text-xs text-[#FF641F] sm:col-span-2">
                0{idx + 1}
              </span>
              <h3 className="font-display text-lg font-semibold text-[#F1F1EF] sm:col-span-5 sm:text-xl">
                {t(`community.items.${key}.title`)}
              </h3>
              <p className="font-body text-sm text-[#D8DDE3] sm:col-span-5 sm:text-right">
                {t(`community.items.${key}.role`)}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
