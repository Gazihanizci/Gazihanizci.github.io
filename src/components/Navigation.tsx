import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useActiveSection } from '../hooks/useActiveSection';
import { useTheme } from '../hooks/useTheme';

const navItems = [
  { id: 'hero', key: 'nav.home' },
  { id: 'about', key: 'nav.about' },
  { id: 'projects', key: 'nav.projects' },
  { id: 'skills', key: 'nav.skills' },
  { id: 'experience', key: 'nav.experience' },
  { id: 'research', key: 'nav.research' },
  { id: 'community', key: 'nav.community' },
  { id: 'contact', key: 'nav.contact' },
];

export default function Navigation() {
  const { t, i18n } = useTranslation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const active = useActiveSection();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'tr' : 'en');
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="fixed top-0 left-0 right-0 z-50 px-4 pt-3 transition-all duration-500 sm:px-6"
      >
        <div
          className={`mx-auto flex h-16 max-w-7xl items-center justify-between px-4 transition-all duration-500 sm:px-6 ${
            scrolled
              ? 'rounded-xl border border-electric-cyan/20 bg-deep-navy/85 shadow-[0_10px_40px_-10px_rgba(0,229,255,0.18)] backdrop-blur-xl'
              : 'rounded-xl border border-white/5 bg-void-black/40 backdrop-blur-md'
          }`}
        >
          {/* Logo */}
          <button onClick={() => scrollTo('hero')} className="group flex items-center gap-3">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-electric-cyan to-neon-violet p-[1px] transition-transform duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(0,229,255,0.4)]">
              <div className="flex h-full w-full items-center justify-center rounded-[7px] bg-void-black">
                <span className="font-heading text-xs font-bold text-gradient-cyan">Gİ</span>
              </div>
            </div>
            <div className="hidden flex-col text-left sm:flex">
              <span className="font-heading text-sm font-bold tracking-wider text-soft-white">
                GAZİHAN İZCİ
              </span>
              <span className="font-mono text-[9px] tracking-[0.2em] text-electric-cyan">
                {t('hero.badge')}
              </span>
            </div>
          </button>

          {/* Desktop links pill */}
          <div className="hidden items-center gap-1 rounded-lg border border-white/5 bg-white/[0.02] p-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`relative rounded-md px-3 py-1.5 font-mono text-xs tracking-wide transition-colors ${
                    isActive ? 'text-electric-cyan font-semibold' : 'text-muted-gray hover:text-soft-white'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-md border border-electric-cyan/30 bg-electric-cyan/10 shadow-[0_0_12px_rgba(0,229,255,0.15)]"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{t(item.key)}</span>
                </button>
              );
            })}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-muted-gray transition-all hover:border-electric-cyan/40 hover:bg-electric-cyan/10 hover:text-electric-cyan"
            >
              {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              onClick={toggleLang}
              className="flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 font-mono text-xs font-medium tracking-wider text-muted-gray transition-all hover:border-electric-cyan/40 hover:bg-electric-cyan/10 hover:text-electric-cyan"
            >
              <span className={i18n.language === 'en' ? 'text-electric-cyan font-bold' : ''}>EN</span>
              <span className="text-white/20">/</span>
              <span className={i18n.language === 'tr' ? 'text-electric-cyan font-bold' : ''}>TR</span>
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-muted-gray transition-colors hover:border-electric-cyan/40 hover:text-electric-cyan lg:hidden"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 bg-void-black/95 pt-24 backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col items-center gap-2 p-6">
              {navItems.map((item, i) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => scrollTo(item.id)}
                  className={`w-full max-w-xs rounded-lg py-3 text-center font-heading text-lg tracking-wide transition-all ${
                    active === item.id
                      ? 'border border-electric-cyan/30 bg-electric-cyan/10 text-electric-cyan'
                      : 'text-muted-gray hover:text-soft-white'
                  }`}
                >
                  {t(item.key)}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
