import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { X } from 'lucide-react';
import { useActiveSection, syncActiveSection } from '../hooks/useActiveSection';
import { scrollState } from './3d/scrollState';
import BrandMark from './ui/BrandMark';
import { lockBackgroundScroll, unlockBackgroundScroll } from '../hooks/scrollControl';

const navItems = [
  { id: 'hero', num: '01', key: 'nav.home' },
  { id: 'about', num: '02', key: 'nav.about' },
  { id: 'projects', num: '03', key: 'nav.projects' },
  { id: 'skills', num: '04', key: 'nav.skills' },
  { id: 'experience', num: '05', key: 'nav.experience' },
  { id: 'research', num: '06', key: 'nav.research' },
  { id: 'community', num: '07', key: 'nav.community' },
  { id: 'certificates', num: '08', key: 'nav.certificates' },
  { id: 'contact', num: '09', key: 'nav.contact' },
];

export default function Navigation() {
  const { t, i18n } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection();
  const { scrollYProgress } = useScroll();

  const activeIdx = Math.max(
    0,
    navItems.findIndex((item) => item.id === active)
  );
  const activeNum = navItems[activeIdx]?.num ?? '01';

  useEffect(() => {
    if (menuOpen) {
      lockBackgroundScroll();
    } else {
      unlockBackgroundScroll();
    }
    return () => unlockBackgroundScroll();
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    unlockBackgroundScroll();
    const targetIdx = navItems.findIndex((item) => item.id === id);
    if (targetIdx !== -1) {
      scrollState.activeRoom = targetIdx;
      scrollState.activeSectionId = id;
    }
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(syncActiveSection, 250);
    });
  };

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'tr' : 'en');
  };

  return (
    <>
      {/* Upper-Left Animated Brand Identity */}
      <div className="fixed left-4 top-4 z-50 sm:left-6 sm:top-6">
        <BrandMark onClick={() => scrollTo('hero')} />
      </div>

      {/* Upper-Right Language Switch & Custom Menu Control */}
      <div className="fixed right-4 top-4 z-50 flex items-center gap-2 sm:right-6 sm:top-6">
        {/* Mobile Active Room Counter */}
        <div className="flex h-10 items-center border border-[#25292D] bg-[#08090A]/85 px-2.5 font-mono text-[10px] tracking-[0.16em] text-[#B8BDC3] backdrop-blur-md lg:hidden">
          <span className="text-[#FF641F]">{activeNum}</span>
          <span className="mx-1 text-[#686D73]">/</span>
          <span>09</span>
        </div>

        <button
          onClick={toggleLang}
          aria-label="Switch language"
          className="flex h-10 items-center gap-1.5 border border-[#25292D] bg-[#08090A]/85 px-3 font-mono text-[11px] tracking-[0.18em] text-[#686D73] backdrop-blur-md transition-colors duration-300 hover:border-[#B8BDC3] hover:text-[#F1F1EF]"
        >
          <span className={i18n.language === 'en' ? 'text-[#F1F1EF] font-medium' : ''}>EN</span>
          <span className="text-[#25292D]">/</span>
          <span className={i18n.language === 'tr' ? 'text-[#F1F1EF] font-medium' : ''}>TR</span>
        </button>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="group flex h-10 items-center gap-2.5 border border-[#25292D] bg-[#08090A]/85 px-3.5 font-mono text-[11px] tracking-[0.2em] text-[#F1F1EF] backdrop-blur-md transition-colors duration-300 hover:border-[#FF641F]"
        >
          {menuOpen ? (
            <X size={15} className="text-[#FF641F]" />
          ) : (
            <span className="flex flex-col gap-1" aria-hidden="true">
              <span className="block h-px w-4 bg-[#F1F1EF] transition-transform group-hover:translate-x-0.5 group-hover:bg-[#FF641F]" />
              <span className="block h-px w-3 bg-[#B8BDC3] transition-transform group-hover:-translate-x-0.5" />
            </span>
          )}
          <span className="hidden sm:inline">{menuOpen ? 'CLOSE' : 'MENU'}</span>
        </button>
      </div>

      {/* Desktop Persistent Left Numbered Vertical Rail */}
      <aside
        aria-label="Section index"
        className="fixed left-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-start gap-3 lg:flex"
      >
        <div className="mb-1 font-mono text-[10px] tracking-[0.2em] text-[#686D73]">
          <span className="text-[#FF641F]">{activeNum}</span> / 09
        </div>

        <div className="relative flex flex-col gap-2.5 pl-4">
          {/* Vertical Progress Track */}
          <div className="absolute bottom-1 left-0 top-1 w-px bg-[#25292D]" />
          <motion.div
            style={{ scaleY: scrollYProgress }}
            className="absolute bottom-1 left-0 top-1 w-px origin-top bg-[#FF641F]"
          />

          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="group flex items-center gap-2.5 text-left focus:outline-none"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'scale-125 bg-[#FF641F] shadow-[0_0_10px_#FF641F]'
                      : 'bg-[#25292D] group-hover:bg-[#B8BDC3]'
                  }`}
                />
                <span
                  className={`font-mono text-[10px] tracking-[0.18em] transition-colors ${
                    isActive ? 'text-[#F1F1EF]' : 'text-[#686D73] group-hover:text-[#B8BDC3]'
                  }`}
                >
                  {item.num}
                </span>
                <span
                  className={`pointer-events-none font-mono text-[9px] tracking-[0.16em] uppercase transition-all duration-200 ${
                    isActive
                      ? 'translate-x-0 text-[#FF641F] opacity-100'
                      : '-translate-x-1 text-[#B8BDC3] opacity-0 group-hover:translate-x-0 group-hover:opacity-100'
                  }`}
                >
                  {t(item.key)}
                </span>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Full-Screen Experimental Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[#050505]/98 px-6 pb-8 pt-24 backdrop-blur-lg sm:px-12 lg:px-24"
          >
            {/* Animated Geometric Wireframe Backdrop */}
            <div className="computational-grid pointer-events-none absolute inset-0 opacity-60" />
            <motion.svg
              initial={{ rotate: -8, opacity: 0 }}
              animate={{ rotate: 0, opacity: 0.16 }}
              transition={{ duration: 0.7 }}
              viewBox="0 0 600 600"
              className="pointer-events-none absolute right-[-10%] top-1/2 h-[540px] w-[540px] -translate-y-1/2"
              aria-hidden="true"
            >
              <circle cx="300" cy="300" r="240" fill="none" stroke="#B8BDC3" strokeWidth="1" strokeDasharray="4 8" />
              <circle cx="300" cy="300" r="170" fill="none" stroke="#FF641F" strokeWidth="1" />
              <polygon points="300,60 510,420 90,420" fill="none" stroke="#686D73" strokeWidth="1" />
            </motion.svg>

            <div className="relative z-10 mx-auto my-auto w-full max-w-5xl">
              <div className="mb-6 font-mono text-[10px] tracking-[0.28em] text-[#686D73] uppercase">
                NEXUS // EXHIBITION INDEX (01–09)
              </div>

              <div className="grid gap-x-12 gap-y-1 sm:grid-cols-2">
                {navItems.map((item, i) => {
                  const isActive = active === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.035, duration: 0.4 }}
                      onClick={() => scrollTo(item.id)}
                      className="group flex items-baseline justify-between border-b border-[#25292D] py-3.5 text-left transition-colors hover:border-[#FF641F]/60 sm:py-4"
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-xs ${
                            isActive ? 'text-[#FF641F]' : 'text-[#686D73] group-hover:text-[#FF641F]'
                          }`}
                        >
                          {item.num}
                        </span>
                        <span
                          className={`font-display text-2xl font-semibold tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-3xl ${
                            isActive ? 'text-[#F1F1EF]' : 'text-[#B8BDC3] group-hover:text-[#F1F1EF]'
                          }`}
                        >
                          {t(item.key)}
                        </span>
                      </div>
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                          isActive ? 'bg-[#FF641F] opacity-100' : 'bg-[#FF641F] opacity-0 group-hover:opacity-100'
                        }`}
                      />
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="relative z-10 mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 border-t border-[#25292D] pt-4 font-mono text-[10px] tracking-[0.2em] text-[#686D73] uppercase">
              <span>GAZİHAN İZCİ · COMPUTATIONAL VISION</span>
              <span>gazihanizci@gmail.com</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
