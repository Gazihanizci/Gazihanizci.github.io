import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Download, ChevronDown } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/ui/BrandIcons';
import GridBackground from '../components/ui/GridBackground';
import CharReveal from '../components/ui/CharReveal';
import MagneticButton from '../components/ui/MagneticButton';
import { useReducedMotion } from '../hooks/useReducedMotion';

export default function Hero() {
  const { t, i18n } = useTranslation();
  const reduced = useReducedMotion();
  const [terminalLines, setTerminalLines] = useState<string[]>([]);

  const cvPath = i18n.language === 'tr' ? '/cv/gazihan-izci-cv-tr.pdf' : '/cv/gazihan-izci-cv-en.pdf';

  useEffect(() => {
    const focusItemsRaw = t('hero.terminal.focusItems', { returnObjects: true });
    const focusItems = Array.isArray(focusItemsRaw) ? (focusItemsRaw as string[]) : [];
    const allLines = [
      t('hero.terminal.whoami'),
      t('hero.terminal.whoamiResult1'),
      t('hero.terminal.whoamiResult2'),
      '',
      t('hero.terminal.focus'),
      ...focusItems,
    ];

    if (reduced) {
      setTerminalLines(allLines);
      return;
    }

    setTerminalLines([]);
    let i = 0;
    const interval = setInterval(() => {
      if (i < allLines.length) {
        const nextLine = allLines[i];
        i++;
        setTerminalLines((prev) => [...prev, nextLine]);
      } else {
        clearInterval(interval);
      }
    }, 400);

    return () => clearInterval(interval);
  }, [t, reduced, i18n.language]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15, delayChildren: 0.5 },
    },
  };

  const itemVariants = {
    hidden: reduced ? {} : { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] as const } },
  };

  return (
    <section id="hero" className="relative flex min-h-[100dvh] items-center overflow-hidden">
      <GridBackground />

      <div className="pointer-events-none absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-electric-cyan/5 blur-[128px]" />
      <div className="pointer-events-none absolute bottom-1/4 -right-32 h-96 w-96 rounded-full bg-neon-violet/5 blur-[128px]" />

      <div className="section-container relative z-10 w-full pb-20 pt-28 sm:py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-20"
        >
          <div>
            <motion.div
              variants={itemVariants}
              className="mb-5 inline-flex items-center gap-2 border border-electric-cyan/30 bg-electric-cyan/10 px-4 py-1.5 font-mono text-xs font-semibold tracking-[0.25em] text-electric-cyan shadow-[0_0_20px_rgba(0,229,255,0.15)]"
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-electric-cyan" />
              {t('hero.badge')}
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-heading text-5xl font-bold leading-[0.94] tracking-tight text-soft-white sm:text-7xl md:text-8xl lg:text-9xl"
            >
              <CharReveal text={t('hero.firstName')} delay={0.3} className="block drop-shadow-[0_0_25px_rgba(255,255,255,0.08)]" />
              <CharReveal text={t('hero.lastName')} delay={0.6} className="block text-gradient-cyan drop-shadow-[0_0_30px_rgba(0,229,255,0.2)]" />
            </motion.h1>

            <motion.div variants={itemVariants} className="mt-5 flex items-center gap-3 sm:mt-6">
              <div className="h-0.5 w-8 shrink-0 bg-gradient-to-r from-electric-cyan to-neon-violet sm:w-10" />
              <p className="font-heading text-base font-semibold tracking-wide text-soft-white sm:text-lg md:text-2xl">
                {t('hero.title')} <span className="text-electric-cyan">·</span>{' '}
                <span className="text-muted-gray">{t('hero.subtitle')}</span>
              </p>
            </motion.div>

            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-xl text-sm font-medium leading-relaxed text-muted-gray sm:mt-6 sm:text-base md:text-lg"
            >
              {t('hero.description')}
            </motion.p>

            <motion.div variants={itemVariants} className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
              <MagneticButton>
                <a
                  href="https://github.com/Gazihanizci"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-2 border border-electric-cyan/30 bg-electric-cyan/5 px-5 py-3 font-mono text-sm text-electric-cyan backdrop-blur-sm transition-all hover:border-electric-cyan/60 hover:bg-electric-cyan/10 sm:px-6"
                >
                  <GithubIcon size={16} />
                  {t('hero.github')}
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href="https://linkedin.com/in/gazihanizci/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-center gap-2 border border-neon-violet/30 bg-neon-violet/5 px-5 py-3 font-mono text-sm text-neon-violet backdrop-blur-sm transition-all hover:border-neon-violet/60 hover:bg-neon-violet/10 sm:px-6"
                >
                  <LinkedinIcon size={16} />
                  {t('hero.linkedin')}
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href={cvPath}
                  download={i18n.language === 'tr' ? 'Gazihan_Izci_CV_TR.pdf' : 'Gazihan_Izci_CV_EN.pdf'}
                  className="group flex items-center justify-center gap-2 border border-white/10 px-5 py-3 font-mono text-sm text-muted-gray backdrop-blur-sm transition-all hover:border-white/20 hover:text-soft-white sm:px-6"
                >
                  <Download size={16} />
                  {t('hero.downloadCV')}
                </a>
              </MagneticButton>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="hidden w-80 border border-white/10 bg-void-black/80 backdrop-blur-md lg:block xl:w-96"
          >
            <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3">
              <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
              <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
              <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
              <span className="ml-2 font-mono text-[10px] text-muted-gray">gazihan@dev:~</span>
            </div>
            <div className="p-4 font-mono text-xs leading-relaxed">
              {terminalLines.map((line, i) => (
                <div
                  key={i}
                  className={`${
                    line?.startsWith('$') ? 'text-electric-cyan' : line === '' ? 'h-3' : 'text-muted-gray'
                  }`}
                >
                  {line}
                </div>
              ))}
              <span className="mt-1 inline-block h-3 w-1.5 animate-pulse bg-electric-cyan/60" />
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <button
            onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex flex-col items-center gap-2 text-muted-gray transition-colors hover:text-electric-cyan"
          >
            <span className="font-mono text-[10px] tracking-widest">{t('hero.scrollDown')}</span>
            <ChevronDown size={16} className="animate-bounce" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}

