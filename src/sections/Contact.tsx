import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Mail, Download, ArrowUpRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/ui/BrandIcons';
import MagneticButton from '../components/ui/MagneticButton';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Contact() {
  const { t, i18n } = useTranslation();
  const reduced = useReducedMotion();
  const isTr = i18n.language === 'tr';
  const cvPath = isTr ? './cv/gazihan-izci-cv-tr.pdf' : './cv/gazihan-izci-cv-en.pdf';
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
      value: 'github.com/Gazihanizci',
      href: 'https://github.com/Gazihanizci',
    },
    {
      key: 'linkedin',
      icon: LinkedinIcon,
      label: t('contact.linkedin'),
      value: 'linkedin.com/in/gazihanizci',
      href: 'https://linkedin.com/in/gazihanizci/',
    },
  ];

  return (
    <section
      id="contact"
      className="relative flex min-h-[88dvh] flex-col justify-between overflow-hidden border-t border-[#25292D]/80 bg-transparent pt-24 pb-10 sm:pt-32"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-full bg-gradient-to-r from-[#050505]/90 via-[#050505]/55 to-transparent lg:w-3/4"
        aria-hidden="true"
      />
      <div className="computational-grid pointer-events-none absolute inset-0 z-[1] opacity-30" aria-hidden="true" />

      <div className="section-container relative z-10 my-auto">
        <div className="mb-6 flex items-center gap-3">
          <span className="h-1.5 w-1.5 bg-[#FF641F]" />
          <span className="font-mono text-xs tracking-[0.22em] text-[#DDE2E7] uppercase">
            09 — {t('contact.sectionTag')}
          </span>
        </div>

        <motion.h2
          initial={reduced ? {} : { opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="font-display text-[clamp(2.6rem,7vw,6.25rem)] font-bold leading-[0.94] tracking-[-0.03em] text-[#F1F1EF]"
        >
          <span className="block">{t('contact.title1')}</span>
          <span className="block text-orange-energy">{t('contact.title2')}</span>
          <span className="block text-metallic">{t('contact.title3')}</span>
        </motion.h2>

        <div className="mt-8 max-w-2xl space-y-2.5 bg-[#050505]/65 p-4 backdrop-blur-sm">
          <p className="font-body text-base leading-relaxed text-[#E2E6EC] sm:text-lg">
            {t('contact.subtitle')}
          </p>
          <p className="font-body text-sm leading-relaxed text-[#C6CBD1] sm:text-base">
            {t('contact.description')}
          </p>
        </div>

        {/* Interactive Transmission Channels & CV Download */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((link) => {
            const Icon = link.icon;
            return (
              <MagneticButton key={link.key} className="w-full">
                <a
                  href={link.href}
                  target={link.key === 'email' ? undefined : '_blank'}
                  rel={link.key === 'email' ? undefined : 'noopener noreferrer'}
                  className="metal-sweep group flex w-full items-center gap-3.5 border border-[#25292D] bg-[#141619]/90 px-5 py-4 transition-colors duration-300 hover:border-[#FF641F]"
                >
                  <Icon size={17} className="shrink-0 text-[#B8BDC3] transition-colors group-hover:text-[#FF641F]" />
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-[9px] tracking-[0.2em] text-[#686D73] uppercase">
                      {link.label}
                    </div>
                    <div className="truncate font-mono text-xs text-[#F1F1EF]">{link.value}</div>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="shrink-0 text-[#686D73] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#FF641F]"
                  />
                </a>
              </MagneticButton>
            );
          })}

          <MagneticButton className="w-full">
            <a
              href={cvPath}
              download={cvDownloadName}
              className="metal-sweep group flex w-full items-center gap-3.5 border border-[#FF641F]/60 bg-[#FF641F]/10 px-5 py-4 transition-colors duration-300 hover:bg-[#FF641F] hover:text-[#050505]"
            >
              <Download size={17} className="shrink-0 text-[#FF641F] transition-colors group-hover:text-[#050505]" />
              <div className="min-w-0 flex-1">
                <div className="font-mono text-[9px] tracking-[0.2em] text-[#B8BDC3] uppercase group-hover:text-[#050505]/70">
                  {t('contact.downloadCV')}
                </div>
                <div className="truncate font-mono text-xs font-semibold text-[#F1F1EF] group-hover:text-[#050505]">
                  {isTr ? 'CV_TR.PDF' : 'CV_EN.PDF'}
                </div>
              </div>
            </a>
          </MagneticButton>
        </div>
      </div>

      {/* Integrated Colophon (No Conventional Footer) */}
      <div className="section-container relative z-10 mt-20 flex flex-col items-start justify-between gap-3 border-t border-[#25292D] pt-6 font-mono text-[10px] tracking-[0.18em] text-[#686D73] uppercase sm:flex-row sm:items-center">
        <span>{t('footer.nexus')}</span>
        <span>
          © {new Date().getFullYear()} {t('footer.designed')} · {t('footer.rights')}
        </span>
      </div>
    </section>
  );
}
