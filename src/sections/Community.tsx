import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Users, Award, Trophy, Plane, Car, Shield } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import { useReducedMotion } from '../hooks/useReducedMotion';

const communityItems = [
  { key: 'gdg', icon: Users },
  { key: 'cybersec', icon: Shield },
  { key: 'sibervatan', icon: Trophy },
  { key: 'zayotem', icon: Users },
];

const engineeringTeams = [
  { key: 'andromeda', icon: Plane },
  { key: 'serifebaci', icon: Car },
];

const certificates = ['cisco', 'sibervatan', 'hackviser', 'hackviser_ccf'];

export default function Community() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();

  return (
    <section id="community" className="relative py-16 sm:py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading tag={t('community.sectionTag')} title={t('community.title')} />

        {/* Community & Leadership */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {communityItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.key}
                initial={reduced ? {} : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group border border-white/5 p-6 transition-all hover:border-electric-cyan/25 hover:bg-white/[0.02]"
              >
                <Icon size={20} className="mb-4 text-electric-cyan transition-transform group-hover:scale-110" />
                <h3 className="mb-2 font-heading text-sm font-semibold text-soft-white">
                  {t(`community.items.${item.key}.title`)}
                </h3>
                <p className="text-xs leading-relaxed text-muted-gray">
                  {t(`community.items.${item.key}.role`)}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Engineering Teams & UDham Award */}
        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-16"
        >
          <h3 className="mb-8 text-center font-heading text-xl font-bold tracking-wide text-soft-white sm:text-2xl">
            {t('community.teamsTitle')}
          </h3>

          <div className="grid gap-6 lg:grid-cols-3">
            {engineeringTeams.map((team, i) => {
              const Icon = team.icon;
              return (
                <motion.div
                  key={team.key}
                  initial={reduced ? {} : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="group border border-neon-violet/15 bg-neon-violet/[0.02] p-6 transition-all hover:border-neon-violet/35"
                >
                  <Icon size={22} className="mb-4 text-neon-violet transition-transform group-hover:scale-110" />
                  <h4 className="mb-2 font-heading text-base font-semibold text-soft-white">
                    {t(`community.teams.${team.key}.title`)}
                  </h4>
                  <p className="text-xs leading-relaxed text-muted-gray">
                    {t(`community.teams.${team.key}.desc`)}
                  </p>
                </motion.div>
              );
            })}

            {/* Highlighted UDham Competition Award Card */}
            <motion.div
              initial={reduced ? {} : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="relative overflow-hidden border border-electric-cyan/40 bg-gradient-to-br from-electric-cyan/10 via-deep-navy/70 to-neon-violet/10 p-6 shadow-[0_0_30px_rgba(0,229,255,0.12)]"
            >
              <div className="mb-3 flex items-center justify-between">
                <Trophy size={24} className="text-electric-cyan" />
                <span className="border border-electric-cyan/40 bg-electric-cyan/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-electric-cyan uppercase">
                  {t('community.udham.badge')}
                </span>
              </div>
              <h4 className="mb-2 font-heading text-base font-bold text-soft-white">
                {t('community.udham.title')}
              </h4>
              <p className="text-xs leading-relaxed text-muted-gray">
                {t('community.udham.desc')}
              </p>
            </motion.div>
          </div>
        </motion.div>

        {/* Certificates */}
        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-16"
        >
          <h3 className="mb-8 text-center font-heading text-lg font-semibold text-soft-white">
            <Award size={16} className="mr-2 inline text-neon-violet" />
            {t('community.certificates')}
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {certificates.map((cert, i) => (
              <motion.div
                key={cert}
                initial={reduced ? {} : { opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 + i * 0.1 }}
                className="flex items-center gap-3 border border-neon-violet/10 bg-neon-violet/[0.03] px-5 py-3 transition-all hover:border-neon-violet/25"
              >
                <Award size={14} className="text-neon-violet" />
                <span className="font-mono text-xs text-muted-gray">{t(`community.certs.${cert}`)}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
