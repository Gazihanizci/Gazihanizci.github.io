import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Users, Award, Trophy } from 'lucide-react';
import SectionHeading from '../components/ui/SectionHeading';
import { useReducedMotion } from '../hooks/useReducedMotion';

const communityItems = [
  { key: 'gdg', icon: Users },
  { key: 'sibervatan', icon: Trophy },
  { key: 'cybersec', icon: Users },
  { key: 'zayotem', icon: Users },
];

const certificates = ['cisco', 'sibervatan', 'hackviser', 'hackviser_ccf'];

export default function Community() {
  const { t } = useTranslation();
  const reduced = useReducedMotion();

  return (
    <section id="community" className="relative py-16 sm:py-24 lg:py-32">
      <div className="section-container">
        <SectionHeading tag={t('community.sectionTag')} title={t('community.title')} />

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
                className="group border border-white/5 p-6 transition-all hover:border-electric-cyan/20 hover:bg-white/[0.02]"
              >
                <Icon size={20} className="mb-4 text-electric-cyan transition-transform group-hover:scale-110" />
                <h3 className="mb-2 font-heading text-sm font-semibold text-soft-white">
                  {t(`community.items.${item.key}.title`)}
                </h3>
                <p className="text-xs text-muted-gray">
                  {t(`community.items.${item.key}.role`)}
                </p>
              </motion.div>
            );
          })}
        </div>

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

