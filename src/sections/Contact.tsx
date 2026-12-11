import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Mail, Download, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/ui/BrandIcons';
import GridBackground from '../components/ui/GridBackground';
import MagneticButton from '../components/ui/MagneticButton';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Contact() {
  const { t, i18n } = useTranslation();
  const reduced = useReducedMotion();
  const isTr = i18n.language === 'tr';
  const cvPath = isTr ? '/cv/gazihan-izci-cv-tr.pdf' : '/cv/gazihan-izci-cv-en.pdf';
  const cvDownloadName = isTr ? 'Gazihan_Izci_CV_TR.pdf' : 'Gazihan_Izci_CV_EN.pdf';

  const links = [
    {
      key: 'email',
      icon: Mail,
      label: t('contact.email'),
      value: 'gazihanizci@gmail.com',
      href: 'mailto:gazihanizci@gmail.com',
    },
    {
      key: 'github',
      icon: GithubIcon,
      label: t('contact.github'),
      value: 'Gazihanizci',
      href: 'https://github.com/Gazihanizci',
    },
    {
      key: 'linkedin',
      icon: LinkedinIcon,
      label: t('contact.linkedin'),
      value: 'gazihanizci',
      href: 'https://linkedin.com/in/gazihanizci/',
    },
  ];

  return (
    <section id="contact" className="relative overflow-hidden py-16 sm:py-24 lg:py-32">
      <GridBackground />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-electric-cyan/3 blur-[200px]" />

      <div className="section-container relative z-10">
        <motion.div
          initial={reduced ? {} : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="mb-4 text-center font-mono text-xs tracking-[0.3em] text-electric-cyan"
        >
          {t('contact.sectionTag')}
        </motion.div>

        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mb-6 text-center"
        >
          <h2 className="font-heading text-4xl font-bold leading-tight tracking-tight text-soft-white break-words sm:text-6xl md:text-7xl lg:text-8xl">
            <span className="block">{t('contact.title1')}</span>
            <span className="block text-gradient-cyan">{t('contact.title2')}</span>
            <span className="block">{t('contact.title3')}</span>
          </h2>
        </motion.div>

        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mb-16 text-center"
        >
          <p className="text-lg text-muted-gray">{t('contact.subtitle')}</p>
          <p className="text-lg text-soft-white">{t('contact.description')}</p>
        </motion.div>

        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mx-auto flex max-w-2xl flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-center"
        >
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <MagneticButton key={link.key}>
                <a
                  href={link.href}
                  target={link.key === 'email' ? undefined : '_blank'}
                  rel={link.key === 'email' ? undefined : 'noopener noreferrer'}
                  className="group flex items-center gap-3 border border-white/10 bg-white/[0.02] px-6 py-4 backdrop-blur-sm transition-all hover:border-electric-cyan/30 hover:bg-electric-cyan/5"
                >
                  <Icon size={18} className="text-electric-cyan" />
                  <div className="flex-1">
                    <div className="font-mono text-[10px] tracking-wider text-muted-gray">{link.label}</div>
                    <div className="text-sm text-soft-white">{link.value}</div>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="text-muted-gray transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-electric-cyan"
                  />
                </a>
              </MagneticButton>
            );
          })}

          <MagneticButton>
            <a
              href={cvPath}
              download={cvDownloadName}
              className="group flex items-center gap-3 border border-electric-cyan/20 bg-electric-cyan/5 px-6 py-4 backdrop-blur-sm transition-all hover:border-electric-cyan/40 hover:bg-electric-cyan/10"
            >
              <Download size={18} className="text-electric-cyan" />
              <div className="flex-1">
                <div className="font-mono text-[10px] tracking-wider text-muted-gray">{t('contact.downloadCV')}</div>
                <div className="text-sm font-semibold text-electric-cyan">
                  {t('contact.downloadCV')} (PDF)
                </div>
              </div>
            </a>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}

